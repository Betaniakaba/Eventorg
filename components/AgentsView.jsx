"use client";

import { useState } from "react";
import { T, font, mono } from "@/lib/theme";
import { AGENTS } from "@/lib/agents";
import { runAgent, QuotaError } from "@/lib/api";
import { Card, Pill, SectionTitle, Btn, Spinner } from "./ui";
import UpgradeNotice from "./UpgradeNotice";

export default function AgentsView({ event, outputs, setOutputs, pushFeed, me }) {
  const [active, setActive] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [site, setSite] = useState(null);
  const [quotaMsg, setQuotaMsg] = useState("");

  const suggestions = {
    marketing: "Write an invitation email to woreda agriculture offices for this workshop",
    finance: "Here is the budget: travel $9,850 vs $9,000 planned, visibility $940 vs $700 planned, other lines under plan. Predict overspend risk and suggest reallocation.",
    operations: "Generate a 4-week countdown task plan for this workshop",
    support: "A participant asks: when is DSA paid and what do I need to bring?",
    analytics: "112 confirmed, 16 tentative, historical show-rate 82-88% for Oromia trainings in August. Forecast final attendance with a range.",
    website: "Create the landing page for this workshop",
    sponsor: "Suggest co-funder categories for a poultry value chain field day add-on and draft one outreach email",
  };

  const run = async (agent) => {
    const p = prompt.trim() || suggestions[agent.key];
    setLoading(true);
    setSite(null);
    setQuotaMsg("");
    try {
      const data = await runAgent(agent.key, p);
      if (agent.key === "website" && data.site) {
        setSite(data.site);
      } else {
        setOutputs((o) => ({ ...o, [agent.key]: data.text }));
      }
      pushFeed(agent.name, "Completed a task: " + p.slice(0, 70) + (p.length > 70 ? "…" : ""));
    } catch (e) {
      if (e instanceof QuotaError) {
        setQuotaMsg(e.message);
      } else {
        setOutputs((o) => ({ ...o, [agent.key]: e.message }));
      }
    }
    setLoading(false);
  };

  return (
    <div>
      <SectionTitle kicker="Your AI staff" title="Seven agents on shift" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px,1fr))", gap: 12, marginBottom: 20 }}>
        {AGENTS.map((a) => (
          <div key={a.key} onClick={() => { setActive(a); setPrompt(""); setSite(null); setQuotaMsg(""); }}
            style={{
              background: active?.key === a.key ? T.ink : T.card, cursor: "pointer",
              border: `1px solid ${active?.key === a.key ? T.ink : T.line}`, borderRadius: 12, padding: 16, transition: "all .15s ease",
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: a.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>{a.icon}</div>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, marginLeft: "auto" }} title="online" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, color: active?.key === a.key ? "#fff" : T.ink }}>{a.name}</div>
            <div style={{ fontSize: 12, color: active?.key === a.key ? "#B9D4D8" : T.mut, marginTop: 3 }}>{a.blurb}</div>
          </div>
        ))}
      </div>

      {active && (
        <Card>
          <div style={{ fontWeight: 700, color: T.ink, marginBottom: 10 }}>Brief the {active.name}</div>
          <textarea
            value={prompt} onChange={(e) => setPrompt(e.target.value)}
            placeholder={suggestions[active.key]}
            style={{ width: "100%", boxSizing: "border-box", minHeight: 70, borderRadius: 8, border: `1px solid ${T.line}`, padding: 12, fontFamily: font, fontSize: 13, color: T.text, resize: "vertical", outline: "none" }}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 10, alignItems: "center" }}>
            <Btn onClick={() => run(active)} disabled={loading}>{loading ? "Working…" : "Run agent"}</Btn>
            <span style={{ fontSize: 12, color: T.mut }}>Leave empty to use the suggested brief.</span>
            {loading && <Spinner />}
          </div>

          {quotaMsg && <UpgradeNotice message={quotaMsg} me={me} suggestedPlan={me?.plan === "basic" ? "pro" : "basic"} />}

          {site && (
            <div style={{ marginTop: 18, border: `1px solid ${T.line}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ background: T.ink, padding: "36px 30px" }}>
                <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: "#7FB8BF", textTransform: "uppercase" }}>{event.dates} · {event.location}</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#fff", margin: "8px 0", letterSpacing: -0.5 }}>{site.title}</div>
                <div style={{ fontSize: 15, color: "#B9D4D8" }}>{site.tagline}</div>
              </div>
              <div style={{ padding: 24, background: "#fff" }}>
                <p style={{ fontSize: 14, color: T.text, lineHeight: 1.6, marginTop: 0 }}>{site.about}</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "14px 0" }}>
                  {site.highlights?.map((h, i) => <Pill key={i} bg={T.tealSoft} fg={T.tealDark}>{h}</Pill>)}
                </div>
                <Btn kind="dark">{site.cta || "Register now"}</Btn>
              </div>
            </div>
          )}

          {!site && outputs[active.key] && (
            <div style={{ marginTop: 16, background: T.paper, border: `1px solid ${T.line}`, borderRadius: 10, padding: 16, whiteSpace: "pre-wrap", fontSize: 13, color: T.text, lineHeight: 1.65, maxHeight: 420, overflowY: "auto" }}>
              {outputs[active.key]}
            </div>
          )}
        </Card>
      )}
      {!active && <div style={{ color: T.mut, fontSize: 13, textAlign: "center", padding: 30 }}>Select an agent to brief it. Every agent already knows your event context.</div>}
    </div>
  );
}

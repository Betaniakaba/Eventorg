"use client";

import { useState, useRef, useEffect } from "react";
import { T, font } from "@/lib/theme";
import { runAgent, QuotaError } from "@/lib/api";
import { Card, SectionTitle, Btn, Spinner } from "./ui";
import UpgradeNotice from "./UpgradeNotice";

export default function SupportDesk({ pushFeed, me }) {
  const [msgs, setMsgs] = useState([
    { role: "assistant", text: "Hello! I'm the support assistant for the Poultry Value Chain Training Workshop. Ask me about the schedule, DSA, transport, or anything else about the event." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [quotaMsg, setQuotaMsg] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = async () => {
    const q = input.trim();
    if (!q || loading) return;
    setInput("");
    setQuotaMsg("");
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const history = msgs.map((m) => `${m.role}: ${m.text}`).join("\n");
      const data = await runAgent("support", `Conversation so far:\n${history}\n\nNew attendee question: ${q}`);
      setMsgs((m) => [...m, { role: "assistant", text: data.text }]);
      pushFeed("Support Agent", "Answered an attendee question.");
    } catch (e) {
      if (e instanceof QuotaError) setQuotaMsg(e.message);
      else setMsgs((m) => [...m, { role: "assistant", text: e.message }]);
    }
    setLoading(false);
  };

  return (
    <div>
      <SectionTitle kicker="Attendee experience" title="24/7 support desk" />
      <Card style={{ display: "flex", flexDirection: "column", height: 480, padding: 0, overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
              <div style={{
                maxWidth: "75%", padding: "10px 14px", borderRadius: 12, fontSize: 13, lineHeight: 1.55, whiteSpace: "pre-wrap",
                background: m.role === "user" ? T.ink : T.tealSoft, color: m.role === "user" ? "#fff" : T.ink2,
                borderBottomRightRadius: m.role === "user" ? 3 : 12, borderBottomLeftRadius: m.role === "user" ? 12 : 3,
              }}>{m.text}</div>
            </div>
          ))}
          {loading && <div style={{ padding: 8 }}><Spinner /></div>}
          <div ref={endRef} />
        </div>
        <div style={{ borderTop: `1px solid ${T.line}`, padding: 12, display: "flex", gap: 10 }}>
          <input
            value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="e.g. What time does registration open on day one?"
            style={{ flex: 1, border: `1px solid ${T.line}`, borderRadius: 8, padding: "10px 12px", fontFamily: font, fontSize: 13, outline: "none", color: T.text }}
          />
          <Btn onClick={send} disabled={loading}>Send</Btn>
        </div>
      </Card>
      {quotaMsg && <UpgradeNotice message={quotaMsg} me={me} suggestedPlan={me?.plan === "basic" ? "pro" : "basic"} />}
    </div>
  );
}

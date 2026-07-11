"use client";

import { useState } from "react";
import { T } from "@/lib/theme";
import { runAgent, QuotaError } from "@/lib/api";
import { planAllowsReports, checkoutUrl } from "@/lib/plans";
import { Card, SectionTitle, Btn, Spinner } from "./ui";
import UpgradeNotice from "./UpgradeNotice";

export default function ReportsView({ pushFeed, me }) {
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [quotaMsg, setQuotaMsg] = useState("");
  const locked = me && !planAllowsReports(me.plan);

  const generate = async (type) => {
    setLoading(true);
    setQuotaMsg("");
    const briefs = {
      donor: "Draft a concise donor report summary (SDG Fund) for this 3-day training workshop: 128 attendees (85% of target), 46% women, budget $27,270 spent of $27,800 planned, satisfaction survey mean 4.3/5 from 96 responses, top request was more hands-on feed formulation practice. Structure: results, participation, finance, lessons.",
      survey: "Summarise these feedback themes from 96 survey responses: content relevance high, venue acoustics poor in hall B, requests for Afaan Oromo materials, DSA process praised, day 3 felt rushed. Give 3 key findings and 3 recommendations for the next round.",
      roi: "Compute a simple value-for-money view: $27,270 spent, 128 trained, each expected to cascade training to ~15 producers. Give cost per direct participant, cost per indirect reach, and one caveat about attribution.",
    };
    try {
      const data = await runAgent("analytics", briefs[type], "reports");
      setOut(data.text);
      pushFeed("Analytics Agent", `Generated a ${type} report.`);
    } catch (e) {
      if (e instanceof QuotaError) setQuotaMsg(e.message);
      else setOut(e.message);
    }
    setLoading(false);
  };

  if (locked) {
    const url = checkoutUrl("pro", me?.user_id, me?.email);
    return (
      <div>
        <SectionTitle kicker="After the event" title="Reporting & learning" />
        <Card style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 34, marginBottom: 10 }}>🔒</div>
          <div style={{ fontWeight: 700, color: T.ink, fontSize: 16, marginBottom: 8 }}>Reports are a Pro feature</div>
          <div style={{ fontSize: 13, color: T.mut, maxWidth: 440, margin: "0 auto 18px", lineHeight: 1.6 }}>
            Donor report summaries, feedback survey analysis and value-for-money snapshots are unlocked on the Pro plan ($99/month, 500 agent runs).
          </div>
          {url ? (
            <a href={url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}><Btn kind="amber">Upgrade to Pro</Btn></a>
          ) : (
            <a href="/#pricing" style={{ textDecoration: "none" }}><Btn kind="amber">See plans & pricing</Btn></a>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle kicker="After the event" title="Reporting & learning" />
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <Btn onClick={() => generate("donor")} disabled={loading}>Donor report summary</Btn>
        <Btn kind="ghost" onClick={() => generate("survey")} disabled={loading}>Summarise feedback survey</Btn>
        <Btn kind="ghost" onClick={() => generate("roi")} disabled={loading}>Value-for-money snapshot</Btn>
        {loading && <span style={{ alignSelf: "center" }}><Spinner /></span>}
      </div>
      {quotaMsg && <UpgradeNotice message={quotaMsg} me={me} suggestedPlan="pro" />}
      {out ? (
        <Card style={{ borderLeft: `4px solid ${T.teal}` }}>
          <div style={{ whiteSpace: "pre-wrap", fontSize: 13, color: T.text, lineHeight: 1.7 }}>{out}</div>
        </Card>
      ) : (
        !quotaMsg && (
          <div style={{ color: T.mut, fontSize: 13, padding: 20, textAlign: "center" }}>
            Pick a report type. The Analytics Agent drafts it from event data in seconds; certificates, invoices and sponsor packs follow the same pattern.
          </div>
        )
      )}
    </div>
  );
}

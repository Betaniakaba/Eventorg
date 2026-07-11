"use client";

import { useState } from "react";
import { T, mono } from "@/lib/theme";
import { runAgent, QuotaError } from "@/lib/api";
import { Card, SectionTitle, Btn } from "./ui";
import UpgradeNotice from "./UpgradeNotice";

export default function BudgetView({ budget, pushFeed, me }) {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [quotaMsg, setQuotaMsg] = useState("");
  const planned = budget.reduce((s, b) => s + b.planned, 0);
  const actual = budget.reduce((s, b) => s + b.actual, 0);

  const analyse = async () => {
    setLoading(true);
    setQuotaMsg("");
    const lines = budget.map((b) => `${b.cat}: planned $${b.planned}, actual $${b.actual}`).join("; ");
    try {
      const data = await runAgent(
        "finance",
        `Analyse this event budget and flag risks: ${lines}. Total planned $${planned}, spent $${actual}, event in 42 days with catering and travel still partially uncommitted.`
      );
      setAnalysis(data.text);
      pushFeed("Finance Agent", "Completed budget risk analysis for the workshop.");
    } catch (e) {
      if (e instanceof QuotaError) setQuotaMsg(e.message);
      else setAnalysis(e.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <SectionTitle kicker="Finance" title="Budget tracker"
        right={<Btn onClick={analyse} disabled={loading}>{loading ? "Analysing…" : "Ask Finance Agent"}</Btn>} />
      <Card style={{ marginBottom: 14 }}>
        {budget.map((b) => {
          const pct = Math.min(100, Math.round((b.actual / b.planned) * 100));
          const over = b.actual > b.planned;
          return (
            <div key={b.cat} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span style={{ color: T.ink, fontWeight: 600 }}>{b.cat}</span>
                <span style={{ fontFamily: mono, fontSize: 12, color: over ? T.red : T.mut }}>
                  ${b.actual.toLocaleString()} / ${b.planned.toLocaleString()} {over && "▲"}
                </span>
              </div>
              <div style={{ height: 8, background: T.paper, borderRadius: 6, overflow: "hidden", border: `1px solid ${T.line}` }}>
                <div style={{ width: `${pct}%`, height: "100%", background: over ? T.red : T.teal, borderRadius: 6 }} />
              </div>
            </div>
          );
        })}
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, borderTop: `2px solid ${T.ink}`, fontWeight: 700, color: T.ink, fontSize: 14 }}>
          <span>Total</span>
          <span style={{ fontFamily: mono }}>${actual.toLocaleString()} / ${planned.toLocaleString()}</span>
        </div>
      </Card>
      {quotaMsg && <UpgradeNotice message={quotaMsg} me={me} suggestedPlan={me?.plan === "basic" ? "pro" : "basic"} />}
      {analysis && (
        <Card style={{ borderLeft: `4px solid ${T.amber}` }}>
          <div style={{ fontWeight: 700, color: T.ink, marginBottom: 8 }}>Finance Agent analysis</div>
          <div style={{ whiteSpace: "pre-wrap", fontSize: 13, color: T.text, lineHeight: 1.65 }}>{analysis}</div>
        </Card>
      )}
    </div>
  );
}

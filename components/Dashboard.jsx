"use client";

import { T, font, mono } from "@/lib/theme";
import { Card, SectionTitle } from "./ui";

export default function Dashboard({ event, participants, budget, tasks, feed }) {
  const planned = budget.reduce((s, b) => s + b.planned, 0);
  const actual = budget.reduce((s, b) => s + b.actual, 0);
  const open = tasks.filter((t) => t.status !== "done").length;
  const kpis = [
    { label: "Registered participants", val: `${participants.length * 16}`, sub: `of ${event.capacity} capacity`, accent: T.teal },
    { label: "Forecast attendance", val: "128", sub: "85% show-rate predicted", accent: "#5B7FA6" },
    { label: "Budget utilisation", val: `${Math.round((actual / planned) * 100)}%`, sub: `$${actual.toLocaleString()} of $${planned.toLocaleString()}`, accent: actual > planned ? T.red : T.amber },
    { label: "Open tasks", val: String(open), sub: "2 due this week", accent: T.tealDark },
  ];
  return (
    <div>
      <SectionTitle kicker="Command centre" title={`${event.daysToGo} days to go`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: 14, marginBottom: 22 }}>
        {kpis.map((k) => (
          <Card key={k.label} style={{ borderTop: `3px solid ${k.accent}` }}>
            <div style={{ fontSize: 30, fontWeight: 700, color: T.ink, fontFamily: font }}>{k.val}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginTop: 2 }}>{k.label}</div>
            <div style={{ fontSize: 12, color: T.mut, marginTop: 2 }}>{k.sub}</div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, color: T.ink, marginBottom: 12 }}>Agent activity feed</div>
          {feed.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < feed.length - 1 ? `1px solid ${T.line}` : "none" }}>
              <span style={{ fontFamily: mono, fontSize: 11, color: T.mut, minWidth: 64, paddingTop: 2 }}>{f.t}</span>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: T.teal }}>{f.who}</span>
                <div style={{ fontSize: 13, color: T.text, marginTop: 2 }}>{f.msg}</div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: T.ink, marginBottom: 12 }}>Event profile</div>
          {[["Event", event.name], ["Organiser", event.org], ["Location", event.location], ["Dates", event.dates], ["Donor", event.donor], ["Capacity", `${event.capacity} participants`]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: `1px solid ${T.line}`, fontSize: 13 }}>
              <span style={{ color: T.mut }}>{k}</span><span style={{ color: T.text, fontWeight: 600, textAlign: "right" }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 14, background: T.tealSoft, borderRadius: 8, padding: 12, fontSize: 12, color: T.tealDark, lineHeight: 1.5 }}>
            Compliance pack ready: attendance sheets, DSA forms and donor visibility checklist are auto-generated for this event type.
          </div>
        </Card>
      </div>
    </div>
  );
}

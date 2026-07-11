"use client";

import { T, mono } from "@/lib/theme";
import { checkoutUrl, PLANS } from "@/lib/plans";

/* Sidebar meter: runs used / limit, with an upgrade link when relevant. */
export default function UsageMeter({ me }) {
  if (!me) return null;
  const pct = Math.min(100, Math.round((me.runs_used / Math.max(1, me.runs_limit)) * 100));
  const nearLimit = pct >= 80;
  const planName = PLANS[me.plan]?.name || me.plan;
  const upgradeTo = me.plan === "free" ? "basic" : me.plan === "basic" ? "pro" : null;
  const url = upgradeTo ? checkoutUrl(upgradeTo, me.user_id, me.email) : null;

  return (
    <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: 12, marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#9FBEC2", marginBottom: 6 }}>
        <span>{planName} plan</span>
        <span style={{ fontFamily: mono }}>{me.runs_used}/{me.runs_limit} runs</span>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.12)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: nearLimit ? T.amber : T.teal, borderRadius: 4 }} />
      </div>
      {upgradeTo && (
        <a
          href={url || "/#pricing"}
          target={url ? "_blank" : undefined}
          rel="noreferrer"
          style={{ display: "block", marginTop: 8, fontSize: 11, fontWeight: 700, color: nearLimit ? "#F3C77E" : "#7FB8BF", textDecoration: "none" }}
        >
          {nearLimit ? "Running low — upgrade →" : "Upgrade plan →"}
        </a>
      )}
    </div>
  );
}

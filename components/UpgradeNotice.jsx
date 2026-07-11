"use client";

import { T } from "@/lib/theme";
import { Btn } from "./ui";
import { checkoutUrl } from "@/lib/plans";

/* Shown when the server returns 402 — the free allowance (or monthly quota)
   is spent, or the feature needs a higher plan. */
export default function UpgradeNotice({ message, me, suggestedPlan = "basic" }) {
  const url = checkoutUrl(suggestedPlan, me?.user_id, me?.email);
  return (
    <div style={{ marginTop: 16, background: T.amberSoft, border: `1px solid ${T.amber}`, borderRadius: 10, padding: 16 }}>
      <div style={{ fontWeight: 700, color: T.ink, marginBottom: 6 }}>Upgrade to continue</div>
      <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6, marginBottom: 12 }}>{message}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {url ? (
          <a href={url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <Btn kind="amber">{suggestedPlan === "pro" ? "Upgrade to Pro — $99/mo" : "Upgrade to Basic — $29/mo"}</Btn>
          </a>
        ) : (
          <a href="/#pricing" style={{ textDecoration: "none" }}>
            <Btn kind="amber">See plans & pricing</Btn>
          </a>
        )}
        <a href="/#pricing" style={{ textDecoration: "none" }}>
          <Btn kind="ghost">Compare plans</Btn>
        </a>
      </div>
    </div>
  );
}

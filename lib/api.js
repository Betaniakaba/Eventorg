"use client";

/* Client helper for the agent API. Throws QuotaError on 402 so views can
   show the upgrade prompt instead of a generic failure. */
export class QuotaError extends Error {
  constructor(message, info) {
    super(message);
    this.name = "QuotaError";
    this.info = info || {};
  }
}

export async function runAgent(agentKey, prompt, feature) {
  const res = await fetch("/api/agent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ agentKey, prompt, ...(feature ? { feature } : {}) }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 402) throw new QuotaError(data.error || "Upgrade to continue.", data);
  if (!res.ok) throw new Error(data.error || "The agent could not reach the AI service. Try again.");
  window.dispatchEvent(
    new CustomEvent("gathr:usage", { detail: { runs_used: data.runs_used, runs_limit: data.runs_limit } })
  );
  return data;
}

export async function fetchMe() {
  const res = await fetch("/api/me");
  if (!res.ok) return null;
  return res.json();
}

import { NextResponse } from "next/server";
import { createClient, createAdminClient, supabaseConfigured } from "@/lib/supabase/server";
import { AGENT_PROMPTS } from "@/lib/agent-prompts";
import { planAllowsReports } from "@/lib/plans";

export const runtime = "nodejs";

const RATE_LIMIT = 10; // requests per minute per user
const rateBuckets = new Map(); // best-effort per-instance limiter

function rateLimited(userId) {
  const now = Date.now();
  const bucket = rateBuckets.get(userId) || [];
  const recent = bucket.filter((t) => now - t < 60_000);
  if (recent.length >= RATE_LIMIT) {
    rateBuckets.set(userId, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(userId, recent);
  return false;
}

const DAYS_30 = 30 * 24 * 60 * 60 * 1000;

export async function POST(request) {
  if (!supabaseConfigured() || !process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "The service is not fully configured yet. Please try again later." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { agentKey, prompt, feature } = body || {};
  const system = AGENT_PROMPTS[agentKey];
  if (!system || typeof prompt !== "string" || !prompt.trim()) {
    return NextResponse.json({ error: "agentKey and prompt are required." }, { status: 400 });
  }
  if (prompt.length > 8000) {
    return NextResponse.json({ error: "Prompt is too long (8,000 character limit)." }, { status: 400 });
  }

  // 1. Who is calling? (server-side session check)
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in to use the agents." }, { status: 401 });
  }

  if (rateLimited(user.id)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  // 2. Quota check BEFORE any Anthropic call
  const admin = createAdminClient();
  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("plan, runs_used, runs_limit, current_period_start")
    .eq("id", user.id)
    .single();
  if (profileError || !profile) {
    return NextResponse.json({ error: "Account profile not found." }, { status: 500 });
  }

  let { plan, runs_used, runs_limit, current_period_start } = profile;

  // Monthly reset: paid plans roll their allowance every 30 days.
  const periodStart = current_period_start ? new Date(current_period_start).getTime() : 0;
  if (plan !== "free" && Date.now() - periodStart > DAYS_30) {
    runs_used = 0;
    await admin
      .from("profiles")
      .update({ runs_used: 0, current_period_start: new Date().toISOString() })
      .eq("id", user.id);
  }

  if (runs_used >= runs_limit) {
    // Paywall: no API call is made.
    return NextResponse.json(
      {
        error:
          plan === "free"
            ? "You have used all 10 free agent runs. Upgrade to keep your AI staff working."
            : "You have used this month's agent runs. Upgrade your plan to continue.",
        code: "quota_exceeded",
        plan,
        runs_used,
        runs_limit,
      },
      { status: 402 }
    );
  }

  // Reports are a Pro feature — enforced here, not just in the UI.
  if (feature === "reports" && !planAllowsReports(plan)) {
    return NextResponse.json(
      {
        error: "Reports are available on the Pro plan. Upgrade to unlock donor reports and survey summaries.",
        code: "plan_required",
        plan,
      },
      { status: 402 }
    );
  }

  // 3. Call Anthropic — key never leaves the server
  let text;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!res.ok) throw new Error(`Anthropic API returned ${res.status}`);
    const data = await res.json();
    text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");
  } catch {
    return NextResponse.json(
      { error: "The agent could not reach the AI service. Please try again." },
      { status: 502 }
    );
  }

  // 4. Account for the run only after success
  await admin
    .from("profiles")
    .update({ runs_used: runs_used + 1 })
    .eq("id", user.id);
  await admin.from("usage_log").insert({ user_id: user.id, agent_key: agentKey });

  // Website agent returns structured JSON for the page preview
  if (agentKey === "website") {
    const cleaned = text.replace(/```json|```/g, "").trim();
    try {
      return NextResponse.json({
        site: JSON.parse(cleaned),
        runs_used: runs_used + 1,
        runs_limit,
      });
    } catch {
      /* fall through to plain text */
    }
  }

  return NextResponse.json({ text, runs_used: runs_used + 1, runs_limit });
}

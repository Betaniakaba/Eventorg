import { NextResponse } from "next/server";
import { createClient, createAdminClient, supabaseConfigured } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  if (!supabaseConfigured()) {
    return NextResponse.json({ error: "Service not configured." }, { status: 503 });
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const admin = createAdminClient();
  let { data: profile } = await admin
    .from("profiles")
    .select("plan, runs_used, runs_limit")
    .eq("id", user.id)
    .single();

  // Self-heal: create the profile row if the signup trigger missed it.
  if (!profile) {
    const fresh = {
      id: user.id,
      email: user.email,
      plan: "free",
      runs_used: 0,
      runs_limit: 10,
      current_period_start: new Date().toISOString(),
    };
    await admin.from("profiles").upsert(fresh);
    profile = fresh;
  }

  return NextResponse.json({
    email: user.email,
    user_id: user.id,
    plan: profile.plan,
    runs_used: profile.runs_used,
    runs_limit: profile.runs_limit,
  });
}

import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { RUNS_LIMIT_BY_PLAN } from "@/lib/plans";

export const runtime = "nodejs";

function planFromVariant(variantId) {
  const v = String(variantId ?? "");
  if (v && v === String(process.env.LEMONSQUEEZY_VARIANT_PRO)) return "pro";
  if (v && v === String(process.env.LEMONSQUEEZY_VARIANT_BASIC)) return "basic";
  return null;
}

export async function POST(request) {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  // Signature is an HMAC-SHA256 of the raw body
  const rawBody = await request.text();
  const signature = request.headers.get("x-signature") || "";
  const digest = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const sigBuf = Buffer.from(signature, "utf8");
  const digBuf = Buffer.from(digest, "utf8");
  if (sigBuf.length !== digBuf.length || !crypto.timingSafeEqual(sigBuf, digBuf)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const eventName = payload?.meta?.event_name;
  const userId = payload?.meta?.custom_data?.user_id;
  const attributes = payload?.data?.attributes || {};

  if (!userId) {
    // Nothing to attribute — acknowledge so Lemon Squeezy stops retrying.
    return NextResponse.json({ ok: true, note: "No user_id in custom data." });
  }

  const admin = createAdminClient();

  if (eventName === "subscription_created" || eventName === "subscription_updated") {
    const status = attributes.status;
    if (status === "cancelled" || status === "expired" || status === "unpaid") {
      await admin
        .from("profiles")
        .update({ plan: "free", runs_limit: RUNS_LIMIT_BY_PLAN.free })
        .eq("id", userId);
      return NextResponse.json({ ok: true });
    }
    const plan = planFromVariant(attributes.variant_id);
    if (plan) {
      await admin
        .from("profiles")
        .update({
          plan,
          runs_limit: RUNS_LIMIT_BY_PLAN[plan],
          runs_used: 0,
          current_period_start: new Date().toISOString(),
          ls_customer_id: String(attributes.customer_id ?? ""),
        })
        .eq("id", userId);
    }
    return NextResponse.json({ ok: true });
  }

  if (eventName === "subscription_cancelled" || eventName === "subscription_expired") {
    await admin
      .from("profiles")
      .update({ plan: "free", runs_limit: RUNS_LIMIT_BY_PLAN.free })
      .eq("id", userId);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: true, note: `Ignored event ${eventName}.` });
}

import Link from "next/link";
import { T, font, mono } from "@/lib/theme";
import { PLANS } from "@/lib/plans";

export const metadata = {
  title: "Gathr — the AI staff for development-sector events",
  description:
    "Seven AI agents that plan, budget, promote and report on NGO and UN events. Start free with 10 agent runs — no card required.",
};

const AGENT_LIST = [
  { icon: "M", color: T.teal, name: "Marketing Agent", blurb: "Invitation letters, emails and social posts, ready to send." },
  { icon: "F", color: T.amber, name: "Finance Agent", blurb: "Tracks every budget line and flags overspend before it happens." },
  { icon: "O", color: T.tealDark, name: "Operations Agent", blurb: "Countdown task plans with owners, deadlines and reminders." },
  { icon: "S", color: T.green, name: "Support Agent", blurb: "Answers attendee questions about DSA, schedules and logistics, day and night." },
  { icon: "A", color: "#5B7FA6", name: "Analytics Agent", blurb: "Attendance forecasts, survey summaries and cost-per-participant." },
  { icon: "W", color: "#7A5FA0", name: "Website Agent", blurb: "A complete event page from a single prompt." },
  { icon: "$", color: "#A0642F", name: "Sponsor Agent", blurb: "Finds co-funder categories and drafts professional outreach." },
];

const STEPS = [
  ["1", "Create your event", "Sign up free and describe your workshop, training or conference. Your seven agents load the context immediately."],
  ["2", "Put the agents to work", "Brief any agent in plain language — an invitation email, a budget review, a task plan — and get field-appropriate output in seconds."],
  ["3", "Run the event, then report", "QR check-in, live budget tracking and a task board during the event; donor reports and survey summaries after it."],
];

const FAQS = [
  ["Is there really a free plan?", "Yes. Every account starts with 10 agent runs at no cost, with no card required. That is enough to draft invitations, review a budget and build a task plan for your first event."],
  ["What happens when I use my 10 free runs?", "The app keeps working — your dashboard, roster, budget and tasks stay available. The AI agents pause until you upgrade to Basic ($29/month, 100 runs) or Pro ($99/month, 500 runs)."],
  ["Who is Gathr for?", "Event and programme staff in NGOs, UN agencies, development projects and civil-society organisations — anyone who runs trainings, workshops or conferences with donor reporting obligations."],
  ["Where is my event data stored?", "Participant lists, budgets and tasks stay in your browser and can be exported to a file at any time. Our servers hold only your account, plan and usage count."],
  ["How do payments work?", "Subscriptions are handled by Lemon Squeezy, our merchant of record. They accept major cards and PayPal, and handle VAT and sales tax worldwide. You can cancel at any time."],
];

export default function LandingPage() {
  return (
    <div style={{ fontFamily: font, background: T.paper, color: T.text, minHeight: "100vh" }}>
      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 34px", borderBottom: `1px solid ${T.line}`, background: T.card }}>
        <div>
          <span style={{ color: T.ink, fontWeight: 800, fontSize: 20, letterSpacing: -0.3 }}>Gathr<span style={{ color: T.teal }}>.</span></span>
          <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: 2, color: T.mut, textTransform: "uppercase", marginLeft: 10 }}>Event OS</span>
        </div>
        <nav style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <a href="#agents" style={navLink}>Agents</a>
          <a href="#pricing" style={navLink}>Pricing</a>
          <a href="#faq" style={navLink}>FAQ</a>
          <Link href="/login" style={navLink}>Sign in</Link>
          <Link href="/signup" style={{ ...navLink, background: T.teal, color: "#fff", padding: "9px 16px", borderRadius: 8 }}>Start free</Link>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ background: T.ink, padding: "72px 34px", textAlign: "center" }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 3, color: "#7FB8BF", textTransform: "uppercase", marginBottom: 14 }}>
          The AI staff for development-sector events
        </div>
        <h1 style={{ color: "#fff", fontSize: 42, fontWeight: 800, letterSpacing: -1, margin: "0 auto 16px", maxWidth: 760, lineHeight: 1.15 }}>
          Run NGO and UN events with seven AI agents on shift
        </h1>
        <p style={{ color: "#B9D4D8", fontSize: 16, maxWidth: 620, margin: "0 auto 28px", lineHeight: 1.6 }}>
          Gathr plans your workshop, tracks the budget, answers attendee questions and drafts the donor report —
          so a two-person team can deliver like a secretariat.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/signup" style={{ background: T.teal, color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 14, padding: "13px 26px", borderRadius: 8 }}>
            Start free — 10 agent runs
          </Link>
          <a href="#pricing" style={{ background: "transparent", color: "#B9D4D8", textDecoration: "none", fontWeight: 600, fontSize: 14, padding: "13px 26px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.25)" }}>
            See pricing
          </a>
        </div>
        <div style={{ color: "#6E9297", fontSize: 12, marginTop: 16 }}>No card required · Cancel anytime</div>
      </section>

      {/* Agents */}
      <section id="agents" style={{ padding: "64px 34px", maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: T.teal, marginBottom: 4 }}>Your AI staff</div>
        <h2 style={{ margin: "0 0 24px", fontSize: 28, fontWeight: 700, color: T.ink, letterSpacing: -0.5 }}>Seven specialists, briefed on your event</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px,1fr))", gap: 14 }}>
          {AGENT_LIST.map((a) => (
            <div key={a.name} style={{ background: T.card, border: `1px solid ${T.line}`, borderRadius: 12, padding: 18 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: a.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, marginBottom: 10 }}>{a.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: T.ink }}>{a.name}</div>
              <div style={{ fontSize: 12.5, color: T.mut, marginTop: 4, lineHeight: 1.55 }}>{a.blurb}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: T.card, borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}`, padding: "64px 34px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: T.teal, marginBottom: 4 }}>How it works</div>
          <h2 style={{ margin: "0 0 24px", fontSize: 28, fontWeight: 700, color: T.ink, letterSpacing: -0.5 }}>From first invitation to final donor report</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 14 }}>
            {STEPS.map(([n, title, body]) => (
              <div key={n} style={{ background: T.paper, border: `1px solid ${T.line}`, borderRadius: 12, padding: 20 }}>
                <div style={{ fontFamily: mono, fontSize: 12, color: T.teal, marginBottom: 8 }}>Step {n}</div>
                <div style={{ fontWeight: 700, fontSize: 15, color: T.ink, marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: T.mut, lineHeight: 1.6 }}>{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "64px 34px", maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: T.teal, marginBottom: 4 }}>Pricing</div>
        <h2 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: T.ink, letterSpacing: -0.5 }}>Start free. Upgrade when the agents earn their keep.</h2>
        <p style={{ margin: "0 0 24px", fontSize: 14, color: T.mut }}>Every plan includes all seven agents and the full event toolkit. Prices in USD; VAT handled at checkout.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: 14 }}>
          {[PLANS.free, PLANS.basic, PLANS.pro, PLANS.org].map((p) => {
            const highlight = p.key === "pro";
            return (
              <div key={p.key} style={{
                background: highlight ? T.ink : T.card, border: `1px solid ${highlight ? T.ink : T.line}`,
                borderRadius: 12, padding: 22, position: "relative",
              }}>
                {highlight && (
                  <div style={{ position: "absolute", top: -10, right: 14, background: T.amber, color: "#fff", borderRadius: 20, padding: "3px 10px", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>
                    Most popular
                  </div>
                )}
                <div style={{ fontWeight: 700, fontSize: 15, color: highlight ? "#fff" : T.ink }}>{p.name}</div>
                <div style={{ margin: "10px 0 2px" }}>
                  <span style={{ fontSize: 32, fontWeight: 800, color: highlight ? "#fff" : T.ink }}>{p.price}</span>
                  <span style={{ fontSize: 12, color: highlight ? "#9FBEC2" : T.mut, marginLeft: 6 }}>{p.period}</span>
                </div>
                <div style={{ fontSize: 12, color: highlight ? "#B9D4D8" : T.mut, marginBottom: 14, lineHeight: 1.5 }}>{p.blurb}</div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px" }}>
                  {p.features.map((f) => (
                    <li key={f} style={{ fontSize: 12.5, color: highlight ? "#D9E8EA" : T.text, padding: "4px 0", lineHeight: 1.5 }}>
                      <span style={{ color: highlight ? T.teal : T.green, marginRight: 8 }}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.key === "org" ? "mailto:hello@gathr.events?subject=Organisation licence" : "/signup"}
                  style={{
                    display: "block", textAlign: "center", textDecoration: "none", fontWeight: 700, fontSize: 13,
                    padding: "11px 0", borderRadius: 8,
                    background: highlight ? T.teal : "transparent",
                    color: highlight ? "#fff" : T.tealDark,
                    border: highlight ? "none" : `1px solid ${T.line}`,
                  }}
                >
                  {p.key === "free" ? "Start free" : p.key === "org" ? "Talk to us" : "Start free, then upgrade"}
                </Link>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 18, background: T.tealSoft, borderRadius: 10, padding: 14, fontSize: 13, color: T.tealDark, lineHeight: 1.6 }}>
          <strong>How the free tier works:</strong> every new account gets 10 agent runs at no cost — enough to try each agent on a real event.
          When they are used, your data and dashboards remain fully accessible; the agents resume as soon as you upgrade.
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: T.card, borderTop: `1px solid ${T.line}`, padding: "64px 34px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: T.teal, marginBottom: 4 }}>Questions</div>
          <h2 style={{ margin: "0 0 24px", fontSize: 28, fontWeight: 700, color: T.ink, letterSpacing: -0.5 }}>Frequently asked</h2>
          {FAQS.map(([q, a]) => (
            <div key={q} style={{ borderBottom: `1px solid ${T.line}`, padding: "16px 0" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: T.ink, marginBottom: 6 }}>{q}</div>
              <div style={{ fontSize: 13, color: T.mut, lineHeight: 1.65 }}>{a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ background: T.ink, padding: "56px 34px", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: -0.5, margin: "0 0 10px" }}>
          Your next workshop deserves a full team.
        </h2>
        <p style={{ color: "#B9D4D8", fontSize: 14, margin: "0 0 22px" }}>Create a free account and put seven agents on shift in under a minute.</p>
        <Link href="/signup" style={{ background: T.teal, color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 14, padding: "13px 28px", borderRadius: 8 }}>
          Start free — no card required
        </Link>
      </section>

      <footer style={{ padding: "22px 34px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, fontSize: 12, color: T.mut }}>
        <span>© {new Date().getFullYear()} Gathr. Built for the people who make development events happen.</span>
        <span>
          <a href="#pricing" style={{ color: T.mut, marginRight: 14 }}>Pricing</a>
          <Link href="/login" style={{ color: T.mut }}>Sign in</Link>
        </span>
      </footer>
    </div>
  );
}

const navLink = { color: T.text, textDecoration: "none", fontWeight: 600, fontSize: 13 };

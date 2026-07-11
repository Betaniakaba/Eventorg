import { T } from "./theme";

/* Client-safe agent metadata. System prompts live server-side only
   (lib/agent-prompts.js) and are never shipped to the browser. */
export const AGENTS = [
  { key: "marketing", name: "Marketing Agent", icon: "M", blurb: "Invitations, emails, posters, social posts", color: T.teal },
  { key: "finance", name: "Finance Agent", icon: "F", blurb: "Expense tracking, overspend prediction, invoices", color: T.amber },
  { key: "operations", name: "Operations Agent", icon: "O", blurb: "Task plans, deadlines, logistics alerts", color: T.tealDark },
  { key: "support", name: "Support Agent", icon: "S", blurb: "Answers attendee questions around the clock", color: T.green },
  { key: "analytics", name: "Analytics Agent", icon: "A", blurb: "Forecasts, dashboards, survey summaries", color: "#5B7FA6" },
  { key: "website", name: "Website Agent", icon: "W", blurb: "Event page from a single prompt", color: "#7A5FA0" },
  { key: "sponsor", name: "Sponsor Agent", icon: "$", blurb: "Finds co-funders, drafts outreach", color: "#A0642F" },
];

"use client";

import { T, font, mono } from "@/lib/theme";

export const Card = ({ children, style }) => (
  <div style={{ background: T.card, border: `1px solid ${T.line}`, borderRadius: 12, padding: 20, ...style }}>{children}</div>
);

export const Pill = ({ children, bg, fg }) => (
  <span style={{ background: bg, color: fg, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
);

export const SectionTitle = ({ kicker, title, right }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 18 }}>
    <div>
      <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: T.teal, marginBottom: 4 }}>{kicker}</div>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: T.ink, letterSpacing: -0.5 }}>{title}</h2>
    </div>
    {right}
  </div>
);

export const Btn = ({ children, onClick, kind = "primary", disabled, small, type }) => {
  const base = {
    border: "none", borderRadius: 8, cursor: disabled ? "default" : "pointer",
    fontFamily: font, fontWeight: 600, fontSize: small ? 12 : 13,
    padding: small ? "6px 12px" : "10px 18px", opacity: disabled ? 0.5 : 1,
    transition: "transform .1s ease",
  };
  const kinds = {
    primary: { background: T.teal, color: "#fff" },
    ghost: { background: "transparent", color: T.tealDark, border: `1px solid ${T.line}` },
    dark: { background: T.ink, color: "#fff" },
    amber: { background: T.amber, color: "#fff" },
  };
  return <button type={type || "button"} onClick={disabled ? undefined : onClick} style={{ ...base, ...kinds[kind] }}>{children}</button>;
};

export const Spinner = () => (
  <span style={{ display: "inline-block", width: 14, height: 14, border: `2px solid ${T.line}`, borderTopColor: T.teal, borderRadius: "50%", animation: "spin 0.8s linear infinite", verticalAlign: "middle" }} />
);

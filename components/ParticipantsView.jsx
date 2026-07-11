"use client";

import { useState } from "react";
import { T, mono } from "@/lib/theme";
import { Card, Pill, SectionTitle, Btn } from "./ui";

export default function ParticipantsView({ participants, setParticipants }) {
  const [scanning, setScanning] = useState(false);
  const colors = {
    "checked-in": [T.greenSoft, T.green], registered: [T.tealSoft, T.tealDark], confirmed: [T.amberSoft, T.amber],
  };
  const checkIn = () => {
    setScanning(true);
    setTimeout(() => {
      setParticipants((ps) => {
        const next = ps.find((p) => p.status !== "checked-in");
        return next ? ps.map((p) => (p.id === next.id ? { ...p, status: "checked-in" } : p)) : ps;
      });
      setScanning(false);
    }, 900);
  };
  const checked = participants.filter((p) => p.status === "checked-in").length;
  return (
    <div>
      <SectionTitle kicker="Registration & verification" title="Participants"
        right={<Btn onClick={checkIn} disabled={scanning}>{scanning ? "Scanning QR…" : "Simulate QR check-in"}</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
        {[["Checked in", checked, T.green], ["Registered", participants.length, T.teal], ["Attendance rate", `${Math.round((checked / participants.length) * 100)}%`, T.amber]].map(([l, v, c]) => (
          <Card key={l} style={{ padding: 14 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 12, color: T.mut }}>{l} (sample of live roster)</div>
          </Card>
        ))}
      </div>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: T.paper, textAlign: "left" }}>
              {["ID", "Name", "Organisation", "Role", "Woreda", "Status"].map((h) => (
                <th key={h} style={{ padding: "10px 14px", fontFamily: mono, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: T.mut, borderBottom: `1px solid ${T.line}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => (
              <tr key={p.id} style={{ borderBottom: `1px solid ${T.line}` }}>
                <td style={{ padding: "10px 14px", fontFamily: mono, fontSize: 12, color: T.mut }}>{p.id}</td>
                <td style={{ padding: "10px 14px", fontWeight: 600, color: T.ink }}>{p.name}</td>
                <td style={{ padding: "10px 14px", color: T.text }}>{p.org}</td>
                <td style={{ padding: "10px 14px", color: T.text }}>{p.role}</td>
                <td style={{ padding: "10px 14px", color: T.text }}>{p.woreda}</td>
                <td style={{ padding: "10px 14px" }}><Pill bg={colors[p.status][0]} fg={colors[p.status][1]}>{p.status}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ marginTop: 12, fontSize: 12, color: T.mut }}>
        In production this syncs with KoBoToolbox registration forms, generates unique QR badges, and produces donor-compliant signed attendance records.
      </div>
    </div>
  );
}

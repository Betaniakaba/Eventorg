"use client";

import { T, mono } from "@/lib/theme";
import { Card, Pill, SectionTitle, Btn } from "./ui";

export default function TasksView({ tasks, setTasks }) {
  const cols = [["todo", "To do"], ["doing", "In progress"], ["done", "Done"]];
  const move = (id) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, status: t.status === "todo" ? "doing" : "done" } : t)));
  return (
    <div>
      <SectionTitle kicker="Operations" title="Task board" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {cols.map(([key, label]) => (
          <div key={key}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: T.mut, marginBottom: 10 }}>
              {label} · {tasks.filter((t) => t.status === key).length}
            </div>
            {tasks.filter((t) => t.status === key).map((t) => (
              <Card key={t.id} style={{ padding: 12, marginBottom: 10, opacity: key === "done" ? 0.6 : 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, textDecoration: key === "done" ? "line-through" : "none" }}>{t.title}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                  <Pill bg={T.tealSoft} fg={T.tealDark}>{t.owner}</Pill>
                  <span style={{ fontFamily: mono, fontSize: 11, color: T.mut }}>due {t.due}</span>
                </div>
                {key !== "done" && <div style={{ marginTop: 10 }}><Btn small kind="ghost" onClick={() => move(t.id)}>{key === "todo" ? "Start" : "Complete"}</Btn></div>}
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

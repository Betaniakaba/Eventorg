"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { T, font, mono } from "@/lib/theme";
import { loadEventData, saveEventData, exportEventData, importEventData, defaultEventData } from "@/lib/storage";
import { fetchMe } from "@/lib/api";
import { createClient } from "@/lib/supabase/client";
import { Pill } from "./ui";
import UsageMeter from "./UsageMeter";
import Dashboard from "./Dashboard";
import AgentsView from "./AgentsView";
import ParticipantsView from "./ParticipantsView";
import BudgetView from "./BudgetView";
import TasksView from "./TasksView";
import SupportDesk from "./SupportDesk";
import ReportsView from "./ReportsView";

const NAV = [
  ["dashboard", "Dashboard"],
  ["agents", "AI Agents"],
  ["participants", "Participants"],
  ["budget", "Budget"],
  ["tasks", "Tasks"],
  ["support", "Support Desk"],
  ["reports", "Reports"],
];

export default function EventOSApp() {
  const router = useRouter();
  const [view, setView] = useState("dashboard");
  const [data, setData] = useState(defaultEventData);
  const [hydrated, setHydrated] = useState(false);
  const [outputs, setOutputs] = useState({});
  const [me, setMe] = useState(null);
  const fileRef = useRef(null);

  // Event data lives in the browser (localStorage), per spec
  useEffect(() => {
    setData(loadEventData());
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) saveEventData(data);
  }, [data, hydrated]);

  // Plan + usage for the meter; refreshed after every agent run
  useEffect(() => {
    fetchMe().then(setMe);
    const onUsage = (e) => {
      setMe((m) => (m ? { ...m, runs_used: e.detail.runs_used, runs_limit: e.detail.runs_limit } : m));
    };
    window.addEventListener("gathr:usage", onUsage);
    return () => window.removeEventListener("gathr:usage", onUsage);
  }, []);

  const { event, participants, budget, tasks, feed } = data;
  const setParticipants = (fn) => setData((d) => ({ ...d, participants: typeof fn === "function" ? fn(d.participants) : fn }));
  const setTasks = (fn) => setData((d) => ({ ...d, tasks: typeof fn === "function" ? fn(d.tasks) : fn }));
  const pushFeed = (who, msg) => {
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setData((d) => ({ ...d, feed: [{ t, who, msg }, ...d.feed].slice(0, 8) }));
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const imported = await importEventData(file);
      setData(imported);
    } catch (err) {
      alert(err.message);
    }
  };

  const signOut = async () => {
    await createClient().auth.signOut();
    router.push("/login");
  };

  return (
    <div style={{ fontFamily: font, background: T.paper, minHeight: "100vh", color: T.text }}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* Sidebar */}
        <aside style={{ width: 230, background: T.ink, padding: "26px 16px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ marginBottom: 30, padding: "0 8px" }}>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 3, color: "#7FB8BF", textTransform: "uppercase" }}>Event OS</div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 19, letterSpacing: -0.3, marginTop: 4 }}>Gathr<span style={{ color: T.teal }}>.</span></div>
            <div style={{ fontSize: 11, color: "#6E9297", marginTop: 3 }}>The AI staff for development-sector events</div>
          </div>
          {NAV.map(([k, label]) => (
            <button key={k} onClick={() => setView(k)}
              style={{
                textAlign: "left", background: view === k ? "rgba(31,142,157,0.22)" : "transparent",
                color: view === k ? "#fff" : "#9FBEC2", border: "none", borderLeft: `3px solid ${view === k ? T.teal : "transparent"}`,
                padding: "10px 12px", borderRadius: 8, fontFamily: font, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 3,
              }}>
              {label}{k === "reports" && me && me.plan !== "pro" && me.plan !== "org" ? " 🔒" : ""}
            </button>
          ))}
          <div style={{ marginTop: "auto" }}>
            <UsageMeter me={me} />
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: 12, marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: "#9FBEC2", lineHeight: 1.5 }}>
                <span style={{ color: T.green }}>●</span> 7 agents online<br />
                Serving: <span style={{ color: "#fff" }}>{event.name.slice(0, 22)}…</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button onClick={() => exportEventData(data)} style={sideBtn}>Export data</button>
              <button onClick={() => fileRef.current?.click()} style={sideBtn}>Import</button>
              <button onClick={signOut} style={sideBtn}>Sign out</button>
              <input ref={fileRef} type="file" accept="application/json" onChange={onImport} style={{ display: "none" }} />
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "28px 34px", maxWidth: 1100 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${T.line}` }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: T.ink }}>{event.name}</div>
              <div style={{ fontSize: 12, color: T.mut }}>{event.org} · {event.location} · {event.dates}</div>
            </div>
            <Pill bg={T.greenSoft} fg={T.green}>Pre-event phase · T−{event.daysToGo} days</Pill>
          </div>

          {view === "dashboard" && <Dashboard event={event} participants={participants} budget={budget} tasks={tasks} feed={feed} />}
          {view === "agents" && <AgentsView event={event} outputs={outputs} setOutputs={setOutputs} pushFeed={pushFeed} me={me} />}
          {view === "participants" && <ParticipantsView participants={participants} setParticipants={setParticipants} />}
          {view === "budget" && <BudgetView budget={budget} pushFeed={pushFeed} me={me} />}
          {view === "tasks" && <TasksView tasks={tasks} setTasks={setTasks} />}
          {view === "support" && <SupportDesk pushFeed={pushFeed} me={me} />}
          {view === "reports" && <ReportsView pushFeed={pushFeed} me={me} />}
        </main>
      </div>
    </div>
  );
}

const sideBtn = {
  background: "rgba(255,255,255,0.08)",
  color: "#9FBEC2",
  border: "none",
  borderRadius: 6,
  padding: "6px 10px",
  fontFamily: font,
  fontSize: 11,
  fontWeight: 600,
  cursor: "pointer",
};

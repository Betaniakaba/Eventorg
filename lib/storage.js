"use client";

import { EVENT, seedParticipants, seedBudget, seedTasks, seedFeed } from "./seed";

/* Event data lives client-side only (localStorage), per spec. The server
   holds nothing but identity, plan and usage. */
const KEY = "gathr.eventData.v1";

export function defaultEventData() {
  return {
    version: 1,
    event: EVENT,
    participants: seedParticipants,
    budget: seedBudget,
    tasks: seedTasks,
    feed: seedFeed,
  };
}

export function loadEventData() {
  if (typeof window === "undefined") return defaultEventData();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaultEventData();
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) return defaultEventData();
    return { ...defaultEventData(), ...data };
  } catch {
    return defaultEventData();
  }
}

export function saveEventData(data) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full or unavailable — data stays in memory for the session */
  }
}

export function exportEventData(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `gathr-event-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function importEventData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== "object" || !Array.isArray(data.participants)) {
          reject(new Error("Not a valid Gathr export file."));
          return;
        }
        resolve({ ...defaultEventData(), ...data, version: 1 });
      } catch {
        reject(new Error("Could not read that file as JSON."));
      }
    };
    reader.onerror = () => reject(new Error("Could not read the file."));
    reader.readAsText(file);
  });
}

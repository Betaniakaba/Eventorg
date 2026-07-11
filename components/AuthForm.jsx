"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { T, font, mono } from "@/lib/theme";
import { createClient } from "@/lib/supabase/client";
import { Btn, Spinner } from "./ui";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const isSignup = mode === "signup";

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      const supabase = createClient();
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) {
          router.push(params.get("next") || "/app");
          return;
        }
        setNotice("Account created. Please check your inbox to confirm your email, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(params.get("next") || "/app");
        return;
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const input = {
    width: "100%", boxSizing: "border-box", border: `1px solid ${T.line}`, borderRadius: 8,
    padding: "11px 12px", fontFamily: font, fontSize: 13, color: T.text, outline: "none", marginBottom: 12,
  };

  return (
    <div style={{ fontFamily: font, background: T.paper, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: 380, maxWidth: "100%" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ textAlign: "center", marginBottom: 26 }}>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 3, color: T.teal, textTransform: "uppercase" }}>Event OS</div>
            <div style={{ color: T.ink, fontWeight: 800, fontSize: 26, letterSpacing: -0.5, marginTop: 4 }}>Gathr<span style={{ color: T.teal }}>.</span></div>
          </div>
        </Link>
        <form onSubmit={submit} style={{ background: T.card, border: `1px solid ${T.line}`, borderRadius: 12, padding: 26 }}>
          <div style={{ fontWeight: 700, fontSize: 17, color: T.ink, marginBottom: 4 }}>
            {isSignup ? "Create your account" : "Welcome back"}
          </div>
          <div style={{ fontSize: 12, color: T.mut, marginBottom: 18 }}>
            {isSignup ? "Start free with 10 agent runs. No card required." : "Sign in to your event command centre."}
          </div>
          <label style={{ fontSize: 12, fontWeight: 600, color: T.text, display: "block", marginBottom: 4 }}>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@organisation.org" style={input} />
          <label style={{ fontSize: 12, fontWeight: 600, color: T.text, display: "block", marginBottom: 4 }}>Password</label>
          <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" style={input} />
          {error && <div style={{ background: T.redSoft, color: T.red, borderRadius: 8, padding: "8px 12px", fontSize: 12, marginBottom: 12 }}>{error}</div>}
          {notice && <div style={{ background: T.greenSoft, color: T.green, borderRadius: 8, padding: "8px 12px", fontSize: 12, marginBottom: 12 }}>{notice}</div>}
          <button type="submit" disabled={loading} style={{
            width: "100%", background: T.teal, color: "#fff", border: "none", borderRadius: 8,
            padding: "11px 0", fontFamily: font, fontWeight: 700, fontSize: 14, cursor: loading ? "default" : "pointer", opacity: loading ? 0.6 : 1,
          }}>
            {loading ? <Spinner /> : isSignup ? "Create account" : "Sign in"}
          </button>
        </form>
        <div style={{ textAlign: "center", fontSize: 12, color: T.mut, marginTop: 14 }}>
          {isSignup ? (
            <>Already have an account? <Link href="/login" style={{ color: T.teal, fontWeight: 600 }}>Sign in</Link></>
          ) : (
            <>New to Gathr? <Link href="/signup" style={{ color: T.teal, fontWeight: 600 }}>Create a free account</Link></>
          )}
        </div>
      </div>
    </div>
  );
}

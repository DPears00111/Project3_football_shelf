"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const headings: Record<Mode, string> = { login: "Welcome back.", signup: "Join the shelf.", forgot: "A fresh start.", reset: "New password." };

export function AuthPanel({ mode, redirectTo = "/account" }: { mode: Mode; redirectTo?: string }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setSuccess(""); setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const supabase = createClient();
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.assign(redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/account"); return;
      }
      if (mode === "signup") {
        const fullName = String(form.get("name") ?? "").trim();
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`, data: { full_name: fullName } } });
        if (error) throw error;
        if (data.session) window.location.assign("/account");
        else setSuccess("Check your email for a confirmation link to finish creating your account.");
        return;
      }
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setSuccess("If an account uses that email, a password reset link is on its way."); return;
      }
      const confirm = String(form.get("confirmPassword") ?? "");
      if (password.length < 8) throw new Error("Choose a password with at least 8 characters.");
      if (password !== confirm) throw new Error("Those passwords don’t match.");
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setSuccess("Your password has been updated. You can sign in with it now.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return <section className="auth-shell"><div className="auth-card"><span className="eyebrow">The Football Shelf</span><h1>{headings[mode]}</h1><p>{mode === "login" ? "Sign in to pick up where you left off." : mode === "signup" ? "Make room for your favourite colours." : mode === "forgot" ? "We’ll email you a secure link to reset your password." : "Choose a new password for your account."}</p>
    <form onSubmit={submit} className="form-stack">
      {mode === "signup" && <label>Your name<input name="name" autoComplete="name" required /></label>}
      {(mode !== "reset") && <label>Email address<input name="email" type="email" autoComplete="email" required /></label>}
      {(mode === "login" || mode === "signup" || mode === "reset") && <label>{mode === "reset" ? "New password" : "Password"}<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /></label>}
      {mode === "reset" && <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required /></label>}
      <button className="button button-dark" disabled={busy}>{busy ? "One moment…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Update password"}</button>
      {error && <p className="form-error" role="alert">{error}</p>}{success && <p className="form-success" role="status">{success}</p>}
    </form>
    <p className="form-note">{mode === "login" && <>New to the shelf? <Link href="/signup">Create an account</Link><br /><Link href="/forgot-password">Forgot your password?</Link></>}{mode === "signup" && <>Already have an account? <Link href="/login">Sign in</Link></>}{(mode === "forgot" || mode === "reset") && <Link href="/login">Back to sign in</Link>}</p>
  </div></section>;
}

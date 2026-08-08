"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, User } from "@/lib/api";
import styles from "./Account.module.css";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api<{ user: User }>(`/api/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(mode === "login" ? { identifier, password } : { username, email, password }),
      });
      router.push(data.user.role === "admin" ? "/admin" : "/contact");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to continue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.authCard}>
      <div className="eyebrow">{mode === "login" ? "Welcome back" : "Join the garage"}</div>
      <h1>{mode === "login" ? "Sign in" : "Create your account"}</h1>
      <p className={styles.lead}>{mode === "login" ? "Access your requests and messages." : "Send requests and track every response in one place."}</p>
      <form onSubmit={submit} className={styles.form}>
        {mode === "register" && <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required /></label>}
        {mode === "register" && <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>}
        {mode === "login" && <label>Email or username<input value={identifier} onChange={(e) => setIdentifier(e.target.value)} autoComplete="username" required /></label>}
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></label>
        {error && <p className={styles.error}>{error}</p>}
        <button className="btn btn-primary btn-block" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button>
      </form>
      <p className={styles.switch}>{mode === "login" ? "New to GooDBy3?" : "Already have an account?"} <Link href={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Register" : "Sign in"}</Link></p>
    </div>
  );
}

"use client";
import css from "./SignInPage.module.css";
import { login } from "@/lib/api/clientApi";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);
  async function submit(data: FormData) {
    setPending(true);
    setError("");
    try {
      const user = await login({
        email: String(data.get("email")).trim(),
        password: String(data.get("password")),
      });
      setUser(user);
      router.replace("/profile");
      router.refresh();
    } catch {
      setError("Please check your credentials and try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <main className={css.mainContent}>
      <form action={submit} className={css.form}>
        <h1 className={css.formTitle}>Sign in</h1>
        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className={css.input}
            required
          />
        </div>
        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className={css.input}
            required
          />
        </div>
        <div className={css.actions}>
          <button disabled={pending} type="submit" className={css.submitButton}>
            Log in
          </button>
        </div>
        <p className={css.error}>{error}</p>
      </form>
    </main>
  );
}

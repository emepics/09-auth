"use client";
import css from "./AuthNavigation.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { useNoteStore } from "@/lib/store/noteStore";
import { logout } from "@/lib/api/clientApi";
export default function AuthNavigation() {
  const { isAuthenticated, user, clearIsAuthenticated } = useAuthStore();
  const [error, setError] = useState(false);
  const router = useRouter();
  const client = useQueryClient();
  async function signOut() {
    try {
      await logout();
      clearIsAuthenticated();
      client.clear();
      useNoteStore.getState().clearDraft();
      router.replace("/sign-in");
      router.refresh();
    } catch {
      setError(true);
    }
  }
  return isAuthenticated ? (
    <>
      <li className={css.navigationItem}>
        <Link href="/profile" prefetch={false} className={css.navigationLink}>
          Profile
        </Link>
      </li>
      <li className={css.navigationItem}>
        <p className={css.userEmail}>{user?.email}</p>
        <button className={css.logoutButton} onClick={signOut}>
          Logout
        </button>
        {error && <span role="alert">Logout failed.</span>}
      </li>
    </>
  ) : (
    <>
      <li className={css.navigationItem}>
        <Link href="/sign-in" prefetch={false} className={css.navigationLink}>
          Login
        </Link>
      </li>
      <li className={css.navigationItem}>
        <Link href="/sign-up" prefetch={false} className={css.navigationLink}>
          Register
        </Link>
      </li>
    </>
  );
}

"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { checkSession, getMe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
export default function AuthProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { setUser, clearIsAuthenticated } = useAuthStore();
  useEffect(() => {
    let active = true;
    async function sync() {
      try {
        const user = (await checkSession()) ? await getMe() : null;
        if (active) {
          if (user) setUser(user);
          else clearIsAuthenticated();
        }
      } catch {
        if (active) clearIsAuthenticated();
      }
    }
    sync();
    return () => {
      active = false;
    };
  }, [path, setUser, clearIsAuthenticated]);
  return children;
}

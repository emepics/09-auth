"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { updateMe } from "@/lib/api/clientApi";
import css from "./EditProfilePage.module.css";
export default function EditProfilePage() {
  const { user, setUser } = useAuthStore();
  const router = useRouter();
  const [error, setError] = useState(false);
  async function submit(data: FormData) {
    try {
      setUser(await updateMe(String(data.get("username")).trim()));
      router.replace("/profile");
      router.refresh();
    } catch {
      setError(true);
    }
  }
  if (!user) return <p>Loading, please wait...</p>;
  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>
        <Image
          src={user.avatar}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />
        <form action={submit} className={css.profileInfo}>
          <div className={css.usernameWrapper}>
            <label htmlFor="username">Username:</label>
            <input
              name="username"
              id="username"
              className={css.input}
              defaultValue={user.username}
              required
            />
          </div>
          <p>Email: {user.email}</p>
          {error && <p role="alert">Could not save changes.</p>}
          <div className={css.actions}>
            <button type="submit" className={css.saveButton}>
              Save
            </button>
            <button
              type="button"
              className={css.cancelButton}
              onClick={() => router.push("/profile")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

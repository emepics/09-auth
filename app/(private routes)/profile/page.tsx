import type { Metadata } from "next";

const profileUrl = new URL(
  "/profile",
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
).href;
export const metadata: Metadata = {
  title: "Profile | NoteHub",
  description: "View your NoteHub account and edit your username.",
  robots: { index: false, follow: false },
  alternates: { canonical: profileUrl },
  openGraph: {
    title: "Profile | NoteHub",
    description: "View your NoteHub account and edit your username.",
    url: profileUrl,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub workspace",
      },
    ],
  },
};
import { getMe } from "@/lib/api/serverApi";
import Image from "next/image";
import Link from "next/link";
import css from "./ProfilePage.module.css";
export default async function Profile() {
  const user = await getMe();
  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <div className={css.header}>
          <h1 className={css.formTitle}>Profile Page</h1>
          <Link href="/profile/edit" className={css.editProfileButton}>
            Edit Profile
          </Link>
        </div>
        <div className={css.avatarWrapper}>
          <Image
            src={user.avatar}
            alt="User Avatar"
            width={120}
            height={120}
            className={css.avatar}
          />
        </div>
        <div className={css.profileInfo}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      </div>
    </main>
  );
}

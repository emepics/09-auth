import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
export const metadata: Metadata = pageMeta(
  "404 - Page not found | NoteHub",
  "This NoteHub page does not exist.",
  "/404",
);
import css from "./Home.module.css";
export default function NotFound() {
  return (
    <main className={css.main}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </main>
  );
}

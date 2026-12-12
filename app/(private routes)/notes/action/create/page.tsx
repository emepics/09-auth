import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
export const metadata: Metadata = pageMeta(
  "Create note",
  "Write and save a new NoteHub note.",
  "/notes/action/create",
);
import css from "./CreateNote.module.css";
import NoteForm from "@/components/NoteForm/NoteForm";
export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}

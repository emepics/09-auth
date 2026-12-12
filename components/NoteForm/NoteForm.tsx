"use client";
import css from "./NoteForm.module.css";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNoteStore } from "@/lib/store/noteStore";
import type { NoteTag } from "@/types/note";
import { createNote } from "@/lib/api/clientApi";
export default function NoteForm() {
  const { draft, setDraft, clearDraft } = useNoteStore();
  const router = useRouter();
  const client = useQueryClient();
  const save = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      client.invalidateQueries({ queryKey: ["notes"] });
      router.push("/notes/filter/all");
    },
  });
  function formAction(data: FormData) {
    const title = String(data.get("title") ?? "").trim();
    if (title.length >= 3) save.mutate({ ...draft, title });
  }
  return (
    <form action={formAction} className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          required
          minLength={3}
          maxLength={50}
          value={draft.title}
          onChange={(e) => setDraft({ title: e.target.value })}
          className={css.input}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          maxLength={500}
          value={draft.content}
          onChange={(e) => setDraft({ content: e.target.value })}
          rows={8}
          className={css.textarea}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          required
          value={draft.tag}
          onChange={(e) => setDraft({ tag: e.target.value as NoteTag })}
          className={css.select}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>
      <div className={css.actions}>
        <button
          type="button"
          onClick={() => router.back()}
          className={css.cancelButton}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          disabled={save.isPending}
        >
          Create note
        </button>
      </div>
      {save.isError && <p role="alert">Could not save note.</p>}
    </form>
  );
}

"use client";
import css from "./NoteForm.module.css";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNoteStore } from "@/lib/store/noteStore";
import { useSyncExternalStore } from "react";
import type { NoteTag, NoteDraft } from "@/types/note";
import { createNote } from "@/lib/api/clientApi";
export default function NoteForm() {
  const { draft, setDraft, clearDraft } = useNoteStore();
  const hydrated = useSyncExternalStore(
    (notify) => useNoteStore.persist?.onFinishHydration(notify) ?? (() => {}),
    () => useNoteStore.persist?.hasHydrated() ?? true,
    () => false,
  );
  const router = useRouter();
  const client = useQueryClient();
  const save = useMutation({
    mutationFn: (note: NoteDraft) => createNote(note),
    onSuccess: () => {
      clearDraft();
      client.invalidateQueries({ queryKey: ["notes"] });
      router.push("/notes/filter/all");
    },
  });
  if (!hydrated) return <p>Loading, please wait...</p>;
  function formAction(data: FormData) {
    const title = String(data.get("title") ?? "").trim();
    if (title.length < 3) return;
    save.mutate({
      title,
      content: String(data.get("content") ?? ""),
      tag: data.get("tag") as NoteTag,
    });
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
          defaultValue={draft.title}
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
          defaultValue={draft.content}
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
          defaultValue={draft.tag}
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

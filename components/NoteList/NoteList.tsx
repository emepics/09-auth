"use client";
import css from "./NoteList.module.css";
import Link from "next/link";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { Note } from "@/types/note";
import { deleteNote } from "@/lib/api/clientApi";
interface NoteListProps {
  notes: Note[];
  onPageEmpty: () => void;
}
export default function NoteList({ notes, onPageEmpty }: NoteListProps) {
  const client = useQueryClient();
  const remove = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      if (notes.length === 1) onPageEmpty();
      return client.invalidateQueries({ queryKey: ["notes"] });
    },
  });
  return (
    <>
      {remove.isError && <p role="alert">Could not delete note.</p>}
      <ul className={css.list}>
        {notes.map((note) => (
          <li key={note.id} className={css.listItem}>
            <h2 className={css.title}>{note.title}</h2>
            <p className={css.content}>{note.content}</p>
            <div className={css.footer}>
              <span className={css.tag}>{note.tag}</span>
              <Link href={`/notes/${note.id}`}>View details</Link>
              <button
                className={css.button}
                disabled={remove.isPending}
                onClick={() => remove.mutate(note.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

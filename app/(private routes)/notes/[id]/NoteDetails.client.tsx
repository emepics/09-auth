"use client";
import css from "./NoteDetails.module.css";
import { fetchNoteById } from "@/lib/api/clientApi";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });
  const content = isLoading ? (
    <p>Loading, please wait...</p>
  ) : isError || !note ? (
    <p>Something went wrong.</p>
  ) : (
    <div className={css.container}>
      <div className={css.item}>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={css.tag}>{note.tag}</p>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>
          {new Date(note.createdAt).toLocaleDateString("en-GB")}
        </p>
      </div>
    </div>
  );
  return <main className={css.main}>{content}</main>;
}

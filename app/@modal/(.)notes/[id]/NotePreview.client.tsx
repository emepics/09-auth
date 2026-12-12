"use client";
import css from "./NotePreview.module.css";
import { fetchNoteById } from "@/lib/api/clientApi";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Modal from "@/components/Modal/Modal";
import { useRouter } from "next/navigation";
export default function NotePreviewClient() {
  const router = useRouter();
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
  return <Modal onClose={() => router.back()}>{content}</Modal>;
}

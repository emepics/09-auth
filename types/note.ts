export const tags = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
] as const;
export type NoteTag = (typeof tags)[number];
export interface Note {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
  createdAt: string;
  updatedAt: string;
}
export type NoteDraft = Pick<Note, "title" | "content" | "tag">;

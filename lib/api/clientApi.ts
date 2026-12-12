import { api } from "./api";
import type { User } from "@/types/user";
import type { Note, NoteDraft, NoteTag } from "@/types/note";
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface FetchNotesParams {
  page: number;
  search?: string;
  tag?: NoteTag;
}
export async function fetchNotes({
  page,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: { page, perPage: 12, search: search || undefined, tag },
  });
  return data;
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>("/notes/" + encodeURIComponent(id), {});
  return data;
}
export async function createNote(note: NoteDraft): Promise<Note> {
  return (await api.post<Note>("/notes", note)).data;
}
export async function deleteNote(id: string): Promise<Note> {
  return (await api.delete<Note>("/notes/" + encodeURIComponent(id))).data;
}

interface Credentials {
  email: string;
  password: string;
}
export async function register(values: Credentials) {
  return (await api.post<User>("/auth/register", values)).data;
}
export async function login(values: Credentials) {
  return (await api.post<User>("/auth/login", values)).data;
}
export async function logout() {
  await api.post("/auth/logout");
}
export async function checkSession() {
  return (await api.get<{ success: boolean }>("/auth/session")).data.success;
}
export async function getMe() {
  return (await api.get<User>("/users/me")).data;
}
export async function updateMe(username: string) {
  return (await api.patch<User>("/users/me", { username })).data;
}

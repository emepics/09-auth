import { api } from "./api";
import type { User } from "@/types/user";
import { cookies } from "next/headers";
import type { Note } from "@/types/note";
import type { FetchNotesParams, FetchNotesResponse } from "./clientApi";
async function headers() {
  return { Cookie: (await cookies()).toString() };
}
export async function checkSession() {
  return api.get<{ success: boolean }>("/auth/session", {
    headers: await headers(),
  });
}
export async function getMe() {
  return (await api.get<User>("/users/me", { headers: await headers() })).data;
}
export async function fetchNotes({
  page,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: { page, perPage: 12, search: search || undefined, tag },
    headers: await headers(),
  });
  return data;
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>("/notes/" + encodeURIComponent(id), {
    headers: await headers(),
  });
  return data;
}

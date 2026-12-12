import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NoteDetailsClient from "./NoteDetails.client";
import { fetchNoteById } from "@/lib/api/serverApi";
type Props = { params: Promise<{ id: string }> };
import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
export const metadata: Metadata = pageMeta(
  "Note details",
  "View your private note.",
  "/notes",
);
export default async function NoteDetails({ params }: Props) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

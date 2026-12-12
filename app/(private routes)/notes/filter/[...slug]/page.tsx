import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api/serverApi";
import { tags } from "@/types/note";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string[] }> };
import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMeta(
    "NoteHub | " + slug[0],
    "Browse notes by tag: " + slug[0],
    "/notes/filter/" + slug[0],
  );
}
export default async function Notes({ params }: Props) {
  const { slug } = await params;
  const tag = tags.find((t) => t === slug[0]);
  if (slug.length !== 1 || (!tag && slug[0] !== "all")) notFound();
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient key={tag ?? "all"} tag={tag} />
    </HydrationBoundary>
  );
}

import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NotePreviewClient from "./NotePreview.client";
import { fetchNoteById } from "@/lib/api/serverApi";
type Props = { params: Promise<{ id: string }> };
export default async function NotePreview({ params }: Props) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotePreviewClient />
    </HydrationBoundary>
  );
}

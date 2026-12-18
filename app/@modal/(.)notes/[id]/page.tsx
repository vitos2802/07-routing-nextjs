import { Suspense } from "react";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import { Note } from "@/types/note";
import NotePreviewClient from "./NotePreview.client";
import Modal from "@/components/Modal/Modal";

export default function NotePreview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NotePreviewData params={params} />
    </Suspense>
  );
}

async function NotePreviewData({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.query<Note>({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <Modal>
      <NotePreviewClient dehydratedState={dehydrate(queryClient)} />
    </Modal>
  );
}

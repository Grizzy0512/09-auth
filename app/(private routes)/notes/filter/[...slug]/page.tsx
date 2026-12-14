import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/serverApi";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";
import type { NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

const tags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];

interface NotesProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: NotesProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] === "all" ? "All notes" : slug[0];

  const title = `Notes: ${filter} | NoteHub`;
  const description =
    slug[0] === "all"
      ? "Browse all your notes in NoteHub."
      : `Browse notes filtered by the "${filter}" tag in NoteHub.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/notes/filter/${slug.join("/")}`,
      images: [OG_IMAGE],
    },
  };
}

export default async function Notes({ params }: NotesProps) {
  const { slug } = await params;
  const [slugTag] = slug;

  if (slugTag !== "all" && !tags.includes(slugTag as NoteTag)) {
    notFound();
  }

  const tag = slugTag === "all" ? undefined : (slugTag as NoteTag);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}

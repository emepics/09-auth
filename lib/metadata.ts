import type { Metadata } from "next";
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const base =
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000");
  return {
    title,
    description,
    alternates: { canonical: new URL(path, base) },
    openGraph: {
      title,
      description,
      url: new URL(path, base),
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub workspace",
        },
      ],
    },
  };
}

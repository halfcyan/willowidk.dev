import { dev } from "$app/env";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description?: string;
  draft?: boolean;
}

type Frontmatter = Omit<PostMeta, "slug">;

const metadataModules = import.meta.glob<Frontmatter | undefined>(
  "/src/posts/*.md",
  { eager: true, query: "?metadata", import: "default" },
);

export const postComponents = import.meta.glob("/src/posts/*.md");

export function slugFromPath(path: string) {
  return path.slice(path.lastIndexOf("/") + 1, -".md".length);
}

function toPost(path: string, metadata: Frontmatter | undefined): PostMeta {
  if (!metadata?.title || !metadata.date) {
    throw new Error(`${path} needs a title and a date in its frontmatter`);
  }
  return { ...metadata, slug: slugFromPath(path), date: String(metadata.date) };
}

const isPublished = (post: PostMeta) => dev || !post.draft;

export const posts: PostMeta[] = Object.entries(metadataModules)
  .map(([path, metadata]) => toPost(path, metadata))
  .filter(isPublished)
  .sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

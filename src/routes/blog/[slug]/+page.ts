import { error } from "@sveltejs/kit";
import type { Component } from "svelte";
import { postComponents, posts } from "#lib/posts.js";
import type { EntryGenerator, PageLoad } from "./$types";

export const entries: EntryGenerator = () =>
  posts.map((post) => ({ slug: post.slug }));

export const load: PageLoad = async ({ params }) => {
  const post = posts.find((post) => post.slug === params.slug);
  const loadComponent = postComponents[`/src/posts/${params.slug}.md`];
  if (!post || !loadComponent) error(404, "Post not found");

  const module = (await loadComponent()) as { default: Component };
  return { post, content: module.default };
};

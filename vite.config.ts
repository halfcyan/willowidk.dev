import { external_links } from "@mdsvex/plugin-external-links";
import { anchors } from "@mdsvex/plugin-anchors";
import { mdsvex } from "mdsvex";
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: [".md"],
      heading_ids: true,
      plugins: [anchors(), external_links()],
    }),
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      adapter: adapter(),
      prerender: {
        // the post route has nothing to prerender until a non-draft post exists
        handleUnseenRoutes: ({ routes }) => {
          const unexpected = routes.filter((route) => route !== "/blog/[slug]");
          if (unexpected.length > 0) {
            throw new Error(
              `unseen prerender routes: ${unexpected.join(", ")}`,
            );
          }
        },
      },
    }),
  ],
});

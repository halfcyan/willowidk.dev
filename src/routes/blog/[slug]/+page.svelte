<script lang="ts">
  import { formatDate } from "#lib/posts.js";
  import { site } from "#lib/site.js";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();

  const Content = $derived(data.content);
</script>

<svelte:head>
  <title>{data.post.title} · {site.title}</title>
  {#if data.post.description}
    <meta name="description" content={data.post.description} />
  {/if}
</svelte:head>

<article>
  <header>
    <h1>{data.post.title}</h1>
    <time class="muted" datetime={data.post.date}>
      {formatDate(data.post.date)}
    </time>
  </header>

  <Content />
</article>

<style>
  header {
    margin-bottom: 2em;
  }
</style>

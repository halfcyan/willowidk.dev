<script lang="ts">
  import { formatDate, posts } from "#lib/posts.js";
  import { site } from "#lib/site.js";
</script>

<svelte:head>
  <title>Blog · {site.title}</title>
  <meta name="description" content="Posts by {site.author}" />
</svelte:head>

<h1>Blog</h1>

{#if posts.length === 0}
  <p class="muted">Nothing here yet. Check back soon :)</p>
{:else}
  <ul class="posts">
    {#each posts as post (post.slug)}
      <li>
        <a href="/blog/{post.slug}"><h2>{post.title}</h2></a>
        <time class="muted" datetime={post.date}>{formatDate(post.date)}</time>
        {#if post.draft}<span class="muted">· draft</span>{/if}
        {#if post.description}<p>{post.description}</p>{/if}
      </li>
    {/each}
  </ul>
{/if}

<p><a href="/rss.xml">Subscribe via RSS →</a></p>

<style>
  .posts {
    list-style: none;
    padding: 0;
  }

  .posts li {
    margin-bottom: 2em;
  }

  .posts h2 {
    margin: 0;
    font-size: 1.3em;
    color: var(--accent);
  }

  .posts p {
    margin: 0.3em 0 0;
  }
</style>

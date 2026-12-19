<script lang="ts">
  import "../app.css";
  import ThemeToggle from "#lib/components/ThemeToggle.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<nav>
  <a href="/">home</a>
  <a href="/blog">blog</a>
  <a href="/rss.xml">rss</a>
</nav>

{@render children()}

<ThemeToggle />

<style>
  nav {
    display: flex;
    gap: 20px;
    margin-bottom: 2em;
  }
</style>

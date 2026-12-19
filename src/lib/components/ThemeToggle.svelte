<script lang="ts">
  function toggleTheme() {
    const root = document.documentElement;
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme &&
        matchMedia("(prefers-color-scheme: dark)").matches);
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
</script>

<button class="theme-toggle" onclick={toggleTheme} aria-label="Toggle theme">
  🌙 / ☀️
</button>

<style>
  .theme-toggle {
    position: fixed;
    bottom: 20px;
    right: 20px;
    border: 1px solid var(--card-border);
    border-radius: 0;
    background: var(--card-bg);
    color: var(--text);
    padding: 8px 14px;
    cursor: pointer;
    font-size: 0.9em;
    font-family: inherit;
  }
</style>

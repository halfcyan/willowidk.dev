/** @type {import("prettier").Config} */
const config = {
  tabWidth: 2,
  useTabs: false,
  plugins: ["prettier-plugin-svelte", "@mdsvex/prettier-plugin"],
  overrides: [{ files: "*.svelte", options: { parser: "svelte" } }],
};

export default config;

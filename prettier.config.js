/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  plugins: ["prettier-plugin-astro"],
  overrides: [
    {
      files: "*.yml",
      options: { parser: "json" },
    },
    {
      files: "*.astro",
      options: { parser: "astro" },
    },
  ],
};

export default config;

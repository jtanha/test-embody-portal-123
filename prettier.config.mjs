// prettier.config.js, .prettierrc.js, prettier.config.mjs, or .prettierrc.mjs

/**
 * @see https://prettier.io/docs/en/configuration.html
 * @type {import("prettier").Config}
 */
const config = {
  trailingComma: "es5",
  semi: false,
  plugins: ["prettier-plugin-organize-imports", "prettier-plugin-tailwindcss"],
  overrides: [
    {
      files: ["*.js", "*.ts", "*.jsx", "*.tsx"],
      options: {
        semi: true,
      },
    },
    {
      files: ["*.json", "*.yaml", "*.css"],
      options: {
        tabWidth: 2,
      },
    },
  ],
}

export default config

import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

// Team rule: plain, readable code. No arrow functions; callbacks are named functions.
const noArrows = {
  "no-restricted-syntax": [
    "error",
    { selector: "ArrowFunctionExpression", message: "Use a named function declaration instead of an arrow function (team code style)." },
  ],
  "func-names": ["error", "always"],
};

export default tseslint.config(
  { ignores: ["**/dist/**", "**/node_modules/**", "deliverables/**", "docs/brief/**", "**/dev-dist/**", "playwright-report/**", "test-results/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,mjs,js}"],
    plugins: { "react-hooks": reactHooks },
    languageOptions: { globals: { window: "readonly", document: "readonly", console: "readonly", process: "readonly", localStorage: "readonly", navigator: "readonly", fetch: "readonly", setTimeout: "readonly", clearTimeout: "readonly", setInterval: "readonly", clearInterval: "readonly", URL: "readonly" } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...noArrows,
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
);

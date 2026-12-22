import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import reactPkg from "react/package.json" with { type: "json" };

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // OpenNext / wrangler output. Linting it produces hundreds of errors.
    ".open-next/**",
    ".wrangler/**",
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
  ]),
  {
    // eslint-plugin-react's `version: "detect"` calls context.getFilename(),
    // which ESLint 10 removed. Pin the version from the installed package.
    settings: { react: { version: reactPkg.version } },
  },
  {
    // next/link fetches every linked page as soon as the link is on screen. IntentLink waits for
    // hover, touch or focus (src/components/intent-link.tsx).
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/intent-link.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        { name: "next/link", message: "Use IntentLink from @/components/intent-link." },
      ],
    },
  },
]);

export default eslintConfig;

import antfu from "@antfu/eslint-config";
import tailwindcss from "eslint-plugin-better-tailwindcss";

export default antfu({
  ignores: ["eslint.config.ts"],
  stylistic: {
    semi: true,
    quotes: "double",
  },
  rules: {
    "style/arrow-parens": ["error", "as-needed"],
    "ts/strict-boolean-expressions": "off",
    "pnpm/json-enforce-catalog": "off",
    "pnpm/json-prefer-workspace-settings": "off",
    "pnpm/json-valid-catalog": "off",
  },
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
  markdown: {
    overrides: {
      "import/consistent-type-specifier-style": "off",
    },
  },
  vue: {
    overrides: {
      "vue/html-self-closing": [
        "error",
        {
          html: {
            void: "any",
          },
        },
      ],
    },
  },
}, {
  extends: [
    tailwindcss.configs["recommended-warn"],
  ],
  rules: {
    "better-tailwindcss/enforce-consistent-line-wrapping": "off",
    // Typography uses not-prose as a selector, not a generated utility.
    "better-tailwindcss/no-unknown-classes": ["warn", { ignore: ["^not-prose$"] }],
  },
  settings: {
    "better-tailwindcss": {
      entryPoint: "app/style.css",
    },
  },
}, {
  files: ["app/**/*.{vue,js,ts,jsx,tsx}"],
  rules: {
    "better-tailwindcss/enforce-logical-properties": "error",
  },
}, {
  files: ["app/**/*.vue"],
  rules: {
    "vue/no-undef-components": "error",
  },
}, {
  files: ["pnpm-workspace.yaml"],
  rules: {
    "pnpm/yaml-enforce-settings": [
      "error",
      {
        settings: {
          shellEmulator: true,
          trustPolicy: "no-downgrade",
        },
      },
    ],
  },
});

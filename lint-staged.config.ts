import type { Configuration } from "lint-staged";

export default {
  "*.{js,ts,vue}": "eslint --fix",
} satisfies Configuration;

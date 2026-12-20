import type { Configuration } from "lint-staged";

export default {
  "*.{js,mts,ts,vue}": "eslint --fix",
} satisfies Configuration;

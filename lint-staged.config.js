export default {
  "*.{js,ts,vue}": ["oxlint --fix --deny-warnings", "eslint --fix --no-warn-ignored --max-warnings 0"],
};

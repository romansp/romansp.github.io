---
name: pr-visual-proof
description: Capture and attach matched before-and-after screenshots for pull requests that change rendered UI. Use for PRs with visible layout, styling, content, or interaction changes, or when visual evidence is requested.
---

# PR visual proof

Show what actually changed in the pull request. Use real browser captures of rendered builds, not mockups or screenshots of the already-deployed site.

1. **Pin both revisions.** Read the PR's base and head commit SHAs and check out each separately without modifying the user's working tree. On a stacked PR, the base is its immediate parent branch, not necessarily `main`. If the branches have diverged and comparison should isolate only the PR's changes, compare the exact base with a verified merge preview, explicitly labeling the preview and its SHA. Recheck the pair immediately before posting; recapture affected images if either revision moved.
2. **Build and serve both.** Use each revision's lockfile and the project's production build path. For this blog, follow the Pages workflow: `pnpm install --frozen-lockfile`, then `pnpm nuxt build --preset github_pages`, and serve each `.output/public/` on a separate local port. Do not use production as the baseline unless you verified that it serves the intended revision.
3. **Match the capture conditions.** Use the same browser, viewport, device scale, theme, route, scroll position, and interaction state. Wait for the relevant UI and fonts, and disable animations when possible. Use desktop and mobile for responsive changes. Capture enough surrounding UI to establish context; crop both sides identically. Check for broken assets, errors, clipping, or overflow before attaching.
4. **Put the evidence in the PR.** Add a “Visual proof” section with a two-column Before/After table, labeled by route and viewport. Include both short commit IDs and a sentence identifying the visible change. Embed durable images the intended reviewers can open. Use repository-owned attachments or an evidence-only branch with commit-pinned image URLs; keep screenshots out of the application diff. Preserve unrelated PR text. If attachments aren't available, link a reviewable artifact and state the limitation.
5. **Report gaps honestly.** If a baseline cannot build or a browser is unavailable, say which side could not be verified. Do not substitute unrelated screenshots. This skill provides evidence; it does not authorize merging, deploying, or sharing images with a new audience.

## Run the blog capture helper

From the repository root, with Git, Node 24, pnpm, npm and Python 3 available:

```bash
# Optional: fetch the current PR refs and get both SHAs with authenticated gh.
pr=123
git fetch origin
git fetch origin "refs/pull/$pr/head"
gh api "repos/romansp/romansp.github.io/pulls/$pr" --jq '[.base.sha, .head.sha] | @tsv'

# Pass the returned full SHAs in bottom-to-top order.
bash .agents/skills/pr-visual-proof/scripts/capture.sh BASE_SHA HEAD_SHA / /blog/
```

The [helper](scripts/capture.sh) builds two temporary worktrees, starts loopback-only static servers, and captures paired 1280×800 and 390×800 Chromium screenshots. It prints the output directory, which contains the PNGs and a JSON manifest recording both SHAs and the capture settings. It does not push, edit a PR, or change the current checkout. Playwright is pinned and installed only in a temporary directory. If Chromium download is unavailable, set `PROOF_CHROMIUM=/absolute/path/to/chromium` to use an installed binary. Set `PROOF_READY_SELECTOR` if the affected route needs a readiness selector other than `h1`. Check the images before attaching them; for interactive states use the same pair of built revisions and apply the same interaction on both sides.

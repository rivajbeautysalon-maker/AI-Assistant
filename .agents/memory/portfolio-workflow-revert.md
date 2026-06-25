---
name: Portfolio workflow revert fix
description: Why the Next.js portfolio workflow keeps reverting to Vite after Replit checkpoints, and the permanent fix.
---

After every Replit checkpoint, the platform re-applies the `react-vite` integrated skill template (declared in artifact.toml as `integratedSkills`), which resets the portfolio `package.json` `dev` script back to `vite --config vite.config.ts --host 0.0.0.0`. This causes the workflow to crash with `vite: not found`.

**Why:** The `integratedSkills = [{name = "react-vite"}]` field cannot be removed (platform-protected). The platform uses it to re-apply the skill's template on checkpoint restore.

**Fix (permanent):** In `artifact.toml`, set the development run command to call `next` directly via `exec`, bypassing `pnpm run dev` entirely:

```toml
[services.development]
run = "pnpm --filter @workspace/portfolio exec next dev -p 5000 -H 0.0.0.0"
```

**How to apply:** Any time this artifact.toml is reset or the workflow crashes with the Vite error, update artifact.toml (using the temp-file + `verifyAndReplaceArtifactToml` flow) and reconfigure the workflow to the same `exec next dev` command. Do NOT use `pnpm run dev` as the workflow command for this artifact.

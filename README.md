# Regional Indian Food: Losing on Discovery, Not Taste — Artifact Submission

A submission portal for six interactive research artifacts on how young diners (aged 18–25) discover regional Indian food, or miss it. The site is plain static HTML hosted free on GitHub Pages, so it does not depend on Claude, a login or any server.

**Live portal:** https://USERNAME.github.io/academic-artifact-submission/

| # | Artifact | Live URL | Source |
|---|----------|----------|--------|
| 01 | Empathy Map in Motion | `/artifacts/artifact-01/` | `artifacts/artifact-01/index.html` |
| 02 | Regional Food Pop-up Stories | `/artifacts/artifact-02/` | `artifacts/artifact-02/index.html` (three.js r128) |
| 03 | Empathy Map: She Never Sees It | `/artifacts/artifact-03/` | `artifacts/artifact-03/empathy-map.jpg` |
| 04 | The Post-it Wall | `/artifacts/artifact-04/` | `artifacts/artifact-04/index.html` and `notes.js` |
| 05 | The Discovery Landscape | `/artifacts/artifact-05/` | `artifacts/artifact-05/index.html` and `emoji.js` |
| 06 | Data Film | `/artifacts/artifact-06/` | placeholder until the film is added |

Add each path to the live portal address to get that artifact's own shareable link.

## Structure

```
index.html                  submission portal
artifacts/artifact-0N/      each artifact, self-contained
assets/portal-link.js       the small "← All artifacts" link added to each artifact
assets/thumbs/              portal preview images (screenshots of the artifacts)
tools/thumb-02.mjs          captures artifact 02's WebGL thumbnail during deployment
.github/workflows/deploy.yml  builds and deploys on every push to main
```

## What changed from the Claude originals

The artifact code is the original code. The only changes are:
- a standard `<!DOCTYPE html>`, `<head>` and `<body>` wrapper where the original relied on Claude's renderer to add one
- one `<script src="../../assets/portal-link.js">` tag per artifact, for the discreet back link (delete it to restore the exact original)
- artifacts 04 and 05: two large data constants (`NOTES`, `EMO`) moved into `notes.js` and `emoji.js`, with their content unchanged
- artifact 02: three.js loads from a local copy, which the workflow downloads into `vendor/`, and falls back to the original cdnjs link

## External dependencies

- Google Fonts (Fraunces, Inter, Fredoka, Nunito, Caveat, DM Sans). If they are blocked, the artifacts fall back to system fonts and still work.
- three.js r128: bundled at deploy time, with cdnjs as the fallback.
- None of the artifacts uses an API, a backend, a login or any credentials.

## Local development

```bash
cd academic-artifact-submission
python3 -m http.server 8000
# open http://localhost:8000
```
For artifact 02 to work offline, place `three.min.js` (r128) in `artifacts/artifact-02/vendor/`.

## Updating an artifact

1. Replace `artifacts/artifact-0N/index.html` (and any assets in that folder) with the new version.
2. Keep the `<script src="../../assets/portal-link.js"></script>` line just before `</body>`.
3. If the look changed, replace `assets/thumbs/artifact-0N.jpg` (a 960×600 screenshot).
4. Commit and push to `main`. The site redeploys automatically in about a minute.

### Adding the data film (artifact 06)
Put the video at `artifacts/artifact-06/film.mp4` (keep it under 100 MB; GitHub rejects larger files), replace `artifacts/artifact-06/index.html` with a page that plays it, and remove `soon` and `aria-disabled` from card 06 in `index.html`.

## Deployment and recovery

- Deployment: **Settings → Pages → Source: GitHub Actions**. Every push to `main` runs `.github/workflows/deploy.yml`.
- Redeploy without changes: **Actions → Deploy to GitHub Pages → Run workflow**.
- Recovery: the repository *is* the backup. To restore elsewhere, download the ZIP backup (or `git clone`), push it to a new repository and turn on Pages the same way. Any static host (Netlify, Cloudflare Pages) also works, because the files need no build step.

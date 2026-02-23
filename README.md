
# Personal Task Manager Desktop App

This project now supports:

- Web development with Vite
- macOS desktop packaging with Electron (`.dmg`)
- Auto-updates from GitHub Releases

## Setup

Install dependencies:

`npm install`

## Development

Run web + Electron together:

`npm run dev`

This starts:

- Vite dev server on `http://localhost:5173`
- Electron app pointed to the Vite URL

## Build a macOS installer

Create local release artifacts without publishing:

`npm run dist`

Artifacts are generated in the `release/` folder.

## GitHub release publishing (auto-update source)

1. Update the `build.publish` section in `package.json`:
   - `owner`: your GitHub username or org
   - `repo`: the public repository name
2. Commit and push your changes.
3. Create and push a version tag:
   - `git tag v0.0.2`
   - `git push origin v0.0.2`
4. GitHub Actions workflow `.github/workflows/release.yml` builds and uploads release assets.

The release assets are what your app uses for update checks.

## Sharing installer by email

Send your friend the URL to the GitHub Release page (or directly the `.dmg` asset URL).

## First-run warning on unsigned app (no Apple signing)

Because this project is unsigned and not notarized, macOS may block first launch.

Your friend can open it by:

1. Right-click the app and choose **Open**
2. Click **Open** in the security prompt

Or via **System Settings -> Privacy & Security** and allow the blocked app.

## Auto-update behavior

- On app start, packaged builds check GitHub Releases for updates.
- If an update is found, it downloads in the background.
- The app prompts to restart and install when download completes.
  
# STREAM X 2.0 — Aurora Edition

A lightweight, static two-page entertainment app directory created by ABID.

## Preview locally

1. Extract the ZIP file.
2. Open the `stream-x-2` folder.
3. For a quick visual preview, double-click `index.html`.
4. To preview the live JSON catalogue and your edits, run a local web server in this folder (for example, VS Code Live Server) and open its local address. Browsers block JSON `fetch()` from `file://` pages, so direct-file preview uses the built-in fallback catalogue.

## Publish with GitHub Pages

1. Create a **Public** repository on GitHub (for example, `stream-x-website`).
2. Upload the **contents** of this folder to the repository root. `index.html`, `apps.html`, `APP-UPDATE`, `APP-MANAGER`, `css`, `js`, and `assets` should be at the top level.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The expected address is `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Two simple management folders

### 1. `APP-UPDATE` — quick changes to existing apps

Edit `APP-UPDATE/updates.json` to change version numbers, APK download links, official links, descriptions, features, or other details for existing apps. Add entries for as many existing apps as needed in one edit. The website overlays only the fields you change; all other information stays intact.

Guide: `APP-UPDATE/HOW-TO-UPDATE.md`.

### 2. `APP-MANAGER` — full app information and adding apps

- `APP-MANAGER/apps.json` contains the complete information for every listed app, including rank, version, logo, description, features and links.
- `APP-MANAGER/NEW-APP-TEMPLATE.json` is a ready-to-copy preset for a new app.
- `APP-MANAGER/README.md` explains how to edit an app or add as many new app entries as you want.

Upload each new app's logo into `assets`, then add a copy of the template object to the `apps` array in `APP-MANAGER/apps.json`. Give each new app a unique ID and rank.

## How the website loads app data

The app library loads `APP-MANAGER/apps.json` as its main catalogue, then applies any matching overrides from `APP-UPDATE/updates.json`. GitHub Pages serves both files, so committing edits updates the website after deployment. No README parsing or manual JavaScript editing is needed.

## Social links

Instagram and Facebook links are intentionally placeholders until the owner supplies the profile URLs. The GitHub follow link currently points to `https://github.com/MR-ABID07`.

## Important

STREAM X is a directory, not the publisher of the listed third-party apps. App descriptions are based on owner-provided experience and/or linked project pages and may change. Verify publishers, permissions, licensing, and current release information before installing or distributing any app. DEXTA MOVIE's previously supplied direct APK URL was temporary and is not included; use its official site for current download information.

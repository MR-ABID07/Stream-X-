# APP MANAGER — Full app catalogue

This folder controls the complete app list shown on STREAM X. The website reads `apps.json` automatically on GitHub Pages.

## See or edit any app

1. Open `apps.json`.
2. Each app is one object inside the `apps` array.
3. Find the app by its `id` or `name`.
4. Edit its information and save/commit the file.

You can edit **all** app information here: name, rank, version, tagline, categories, logo path, description, features, notes, APK download URL, official website and information source.

## Add a new app (no fixed app limit)

1. Upload the new app's square logo into the website's `assets` folder. Example: `assets/my-new-app.png`.
2. Open `NEW-APP-TEMPLATE.json` in this folder.
3. Copy the entire JSON object (from the first `{` to the matching `}`).
4. Open `apps.json` and find the end of the `apps` list, just before its closing `]`.
5. Add a comma after the previous app object, paste the copied object, and fill in its details.
6. Give it a unique `id` using lowercase letters/numbers/hyphens (example: `my-new-app`).
7. Choose a `rank`. Lower numbers appear first. Use 10, 11, 12, etc. for apps added after the current nine.
8. Commit the changes. The app appears in the website after GitHub Pages deploys.

Repeat these steps to add as many apps as you want. There is no preset maximum in the website code.

## Important fields

- `id`: unique internal name; do not reuse another app's ID.
- `rank`: display order; 1 is first.
- `logo`: exact path to the uploaded image. Use `null` if there is no logo.
- `categories`: use existing labels such as `Movies`, `Anime`, `Music`, `Live TV` so the category filters work.
- `download`: direct APK URL, or `null` if there is no reliable direct download.
- `website`: official app/project page.
- `features`: list each feature as a separate quoted line.

Keep valid JSON: use double quotes around text, commas between fields, and no comma after the final field/object. Do not paste Markdown fences into `apps.json`.

## Which folder should I edit?

- Existing app's version/download link or other small changes: `APP-UPDATE/updates.json`.
- Full app information, changing its rank/logo/features, or adding a new app: `APP-MANAGER/apps.json`.

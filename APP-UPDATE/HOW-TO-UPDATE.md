# APP UPDATE — Existing apps

Use this folder for quick changes to apps already listed on STREAM X, such as a new version number, a new APK URL, or corrected app information.

## Update one or several existing apps

Open `updates.json`. Add the app IDs you want to change under `updates`. You can update one app, two apps, or all nine (and any apps added later) in the same edit.

Example — updating two existing apps:

```json
{
  "updates": {
    "cineflix": {
      "version": "2.1.0",
      "download": "https://example.com/new-cineflix.apk"
    },
    "shiopa": {
      "version": "1.2.0",
      "download": "https://example.com/new-shiopa.apk"
    }
  }
}
```

Replace the example versions and URLs with the real release details. Keep the exact IDs. You can also change `website`, `tagline`, `description`, `features`, `notes`, `categories`, and `source` inside an app's update object.

## Steps on GitHub

1. Open your GitHub repository.
2. Open `APP-UPDATE` → `updates.json`.
3. Click the pencil/edit icon.
4. Add or change the app entries. Keep valid JSON syntax.
5. Click **Commit changes**.
6. Wait for GitHub Pages to finish deploying, then refresh the website.

The website combines these changes with the full information in `APP-MANAGER/apps.json`. Only fields you include here are overridden; all other app details remain as they are.

## Adding a new app?

Do not add a new app in this folder. Use `APP-MANAGER/README.md` and copy `APP-MANAGER/NEW-APP-TEMPLATE.json` into `APP-MANAGER/apps.json` instead.

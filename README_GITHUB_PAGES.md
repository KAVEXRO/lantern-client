# Publish the Lantern website with GitHub Pages

The website is in the `docs/` folder. It is a static site and needs no build command, package manager, or external theme.

## Publish it

1. Push this project to a GitHub repository (or upload the project files to your existing Lantern repository).
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to `main` and the folder to `/docs`, then click **Save**.
5. Wait for the Pages deployment to finish. GitHub will show the published address on the Pages settings screen.

The address normally has this format:

`https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

Use the actual published address in the Minecraft App ID Review form's website field. Do not use the example URL above literally.

## Optional project links

Edit `docs/site-config.js` after the GitHub repository exists:

```js
window.LANTERN_SITE = {
  repository: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY",
  releases: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY/releases",
  issues: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY/issues"
};
```

Replace each value with your real public repository URL. The site hides the GitHub link when `repository` is blank.

## Website files

- `docs/index.html` — landing page
- `docs/privacy.html` — privacy and security summary for Lantern 0.1.0
- `docs/styles.css` — responsive styling
- `docs/script.js` — small menu and optional repository-link behaviour
- `docs/assets/` — SVG logo and social preview artwork
- `docs/downloads/lantern.jar` — the current 0.1.0 launcher JAR

The JAR is included so the website's Download buttons work after publication. Replace it when you publish a newer tested launcher build, and update the version text on the site.

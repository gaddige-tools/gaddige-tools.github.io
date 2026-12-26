# Gaddige Tools Website

Static company website for **Gaddige Tools** (Precision Engineering & Custom Tooling Solutions, Bengaluru), built with plain HTML, CSS, and JavaScript for zero-cost hosting on GitHub Pages.

## Project structure

```text
gaddige-tools/
  index.html               Main single-page site
  404.html                 Custom not-found page for GitHub Pages
  css/
    tokens.css             Brand colours, typography, spacing, shadows
    base.css               Reset, typography, focus and reduced-motion rules
    components.css         Buttons, cards, header, navigation, enquiry form
    sections.css           Section layouts and responsive breakpoints
  js/
    main.js                Mobile menu, active section tracking, scroll reveals
    contact.js             Form validation and pre-filled mailto enquiry draft
  assets/
    logo.svg               Recreated brand wordmark and emblem
    favicon.svg            Browser tab icon
    hero-blueprint.svg     Technical-drawing hero graphic
    og-preview.svg         Social share preview graphic
```

## Local preview

Open `index.html` directly in a browser, or serve locally with Node:

```powershell
npx --yes serve .
```

## Updating content or design

- **Colours, fonts, spacing**: edit CSS custom properties in `css/tokens.css`.
- **Copy or contact details**: edit `index.html` (including the JSON-LD block in `<head>`).
- **Logo or photos**: replace `assets/logo.svg` or `assets/hero-blueprint.svg` with your own files.
- **Adding pages later**: create new `.html` files using the same `css/` stylesheets, or migrate to a static generator like Eleventy when shared headers grow across multiple pages.

## Deploying free on GitHub Pages

Free GitHub Pages hosting requires a **public** repository on `github.com`.

1. Create a new public repository named `gaddige-tools` on [github.com](https://github.com/new) (leave it empty—no README or license).
2. Connect this folder and push `main`:

   ```powershell
   git remote add origin https://github.com/<your-username>/gaddige-tools.git
   git push -u origin main
   ```

3. In the repository on GitHub, open **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)` → **Save**
4. After 1–2 minutes, the site will be live over HTTPS at:
   `https://<your-username>.github.io/gaddige-tools/`

Every subsequent `git push` to `main` automatically updates the live site.

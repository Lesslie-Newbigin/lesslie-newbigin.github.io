# Lesslie Newbigin — Cybersecurity Portfolio

A responsive portfolio built with semantic HTML, CSS and vanilla JavaScript. Its floating, rounded page dock switches between focused views without anchor-scrolling. No build step, backend, third-party runtime, or package installation is required.

## GitHub Pages deployment

1. Keep this repository named `lesslie-newbigin.github.io`.
2. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
3. GitHub Pages serves `index.html` from the repository root at `https://lesslie-newbigin.github.io/`.

The site uses root-relative page assets and query-based views, so it works from the user-site root without a project subpath. Each dock item navigates to a focused view; previous About, Expertise, Certificates and Contact URLs redirect to their matching view.

## Content and assets

- `index.html` contains the portfolio views and search/social metadata.
- `portfolio.css` and `portfolio.js` provide the responsive palette, floating navigation, theme switch and project filters.
- `Lesslie_Newbigin_Resume.pdf` remains available to download.
- `favicon.svg` is the lightweight monogram icon; `404.html` is the Pages not-found view.
- CheCore links to its public repository. Other projects are presented as concepts described in the existing resume and portfolio; no repository or demo URLs are implied.

The site has no dependency installation or build command. Validate the static files locally with a static file server and deploy from the root as described above.

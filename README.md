# Mahelet Kassa — Personal Portfolio

A static personal site built with React 18 and Vite. The browser downloads HTML, CSS, JavaScript, and images. There is no application server, database, or contact API. The contact links open the visitor's email client.

The design, the decisions, and the operating steps are in [docs/architecture.md](docs/architecture.md), [docs/case-study.md](docs/case-study.md), and [docs/operations.md](docs/operations.md).

## Production

The live site is [https://mahelet-kassa-github-io.vercel.app/](https://mahelet-kassa-github-io.vercel.app/).

Vercel builds this repository and serves the Vite output. Response headers for that host are in `vercel.json`, so the header policy is reviewed with the code. GitHub Actions (`.github/workflows/ci.yml`) runs lint, `npm run build`, `npm run verify`, and `npm audit --omit=dev` on every push and pull request. CI uses `package-lock.json`. The production audit covers the packages that ship in the site. Dependabot opens weekly pull requests for the remaining development tools.

`.github/workflows/uptime.yml` requests the live URL every six hours. It fails when the response is not HTTP 200, when the HTML is missing the compiled script, or when the page is the uncompiled source.

GitHub Pages on this repository publishes the branch root. That copy loads `/src/main.jsx`, which browsers do not compile, so it is not a second production site. Disable it in the repository under **Settings → Pages**.

`maheletkassa.com` has no DNS records. Use it as a canonical URL only after a hosted zone exists.

A change reaches the current host when it is pushed to the branch Vercel is watching. The Actions log is the record that the same commit linted and built.

`infra/` describes a private S3 bucket and a CloudFront preview. That preview is not the public URL. Apply it only after an AWS account is configured, and keep sending people to the Vercel hostname until the two copies match.

## Local development

Requirements: Node.js 20 and npm.

```bash
git clone https://github.com/mahelet-kassa/mahelet-kassa.github.io.git
cd mahelet-kassa.github.io
npm ci
npm run dev
```

The dev server prints a local URL, usually `http://localhost:5173`.

```bash
npm run lint
npm run build
npm run verify
npm run preview
```

`npm run build` writes the deployable site to `dist/`.

## Project layout

```
src/                  React components, styles, and portfolio data
public/               Images, favicon, and resume PDFs copied as-is
css/                  Original stylesheets imported by the app
vercel.json           Production response headers
.github/workflows/    Lint and build
```

## Author

**Mahelet Kassa**

- Site: [mahelet-kassa-github-io.vercel.app](https://mahelet-kassa-github-io.vercel.app/)
- GitHub: [@mahelet-kassa](https://github.com/mahelet-kassa)
- LinkedIn: [mahelet-kassa](https://www.linkedin.com/in/mahelet-kassa/)
- Email: maheletkassa1@gmail.com

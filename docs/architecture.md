# Portfolio architecture

The public application is a static React site. Visitors download HTML, CSS, JavaScript, images, and a resume PDF. There is no account system, database, or application API.

The working copy of this design is the `portfolio-production-pipeline` branch. Production on Vercel updates when that branch is merged once, at the end of the project.

## Requirements

The site must:

- Show the portfolio, resume, and contact links.
- Stay inexpensive at personal-site traffic.
- Be reproducible from git: the same commit builds the same files.
- Serve one public URL over HTTPS.
- Keep credentials out of the browser and out of the repository.
- Degrade when a dependency is down instead of inventing a second copy of the application.

`maheletkassa.com` is the intended public name. It is not registered, so the canonical URL is `https://mahelet-kassa-github-io.vercel.app/` until a registrar and DNS exist.

## Functional behavior

- One page with in-page navigation. There is no client router.
- Project cards link to other people's deployed demos. Those demos are separate systems.
- Contact is a `mailto:` link. The visitor's mail client sends the message.
- Icons and skill marks are compiled into the Vite build.

## Non-functional behavior

| Quality | Target for this site |
| --- | --- |
| Availability | The static host and its CDN. A second broken copy is not a fallback. |
| Performance | One HTML document, one JS bundle, one CSS bundle, long-lived hashed assets. Each photo is requested once, and the file is sized for the space it fills. |
| Security | HTTPS, a content security policy that allows only this origin, no secrets in the bundle. |
| Cost | Cents at this traffic. No NAT gateway, load balancer, or database. |
| Change safety | CI must fail when the built HTML is not the compiled app. |

## Current runtime

```mermaid
flowchart LR
  visitor[Visitor]
  vercel[Vercel CDN]
  files[Vite build]
  mail[Visitor mail client]
  visitor --> vercel --> files
  visitor --> mail
```

GitHub Pages on this repository publishes the branch root, including `/src/main.jsx`. Browsers do not compile that file. It is not part of the runtime. Turn it off under repository Settings, Pages.

## Target runtime

```mermaid
flowchart LR
  dev[Local edit]
  git[GitHub]
  actions[Actions build]
  role[IAM role via OIDC]
  bucket[Private S3]
  cdn[CloudFront]
  visitor[Visitor]
  dev --> git --> actions --> role --> bucket
  cdn --> bucket
  visitor --> cdn
```

Terraform for that path is in `infra/`. It has been validated and not applied. Vercel remains the host visitors use until the CloudFront URL serves the same build.

## Components

| Piece | Responsibility |
| --- | --- |
| `src/` | The React application. |
| Vite | Compiles `dist/`. `dist/` is gitignored. |
| `vercel.json` | Response headers for the current host. |
| `.github/workflows/ci.yml` | Lint, build, verify the artifact, audit production dependencies. Runs on every push. |
| `.github/workflows/uptime.yml` | Requests the live URL every six hours after this branch is on the default branch. |
| `.github/workflows/deploy-aws.yml` | Manual upload of `dist/` to the private bucket. Starts only after Terraform apply and three GitHub secrets. |
| `infra/` | Private bucket, CloudFront, origin access control, and the deploy role. |
| Icon packages | Font Awesome and Devicon, bundled by Vite. |

## Data flow

There is no server-side data flow. Content lives in `src/data/portfolioData.js` and the React components. A change is a commit. The browser does not call this repository's API.

Outbound links leave the site. Their availability is not this site's availability.

## API boundary

This application has no API. A future feature that calls a model or sends a form gets its own small API. The browser calls that API. The provider key stays in a secret store. The React bundle is public, so anything placed in it is public.

## Security

- HTTPS on Vercel, with HSTS from the platform. CloudFront will send HSTS without the preload flag, because the preview name is a `cloudfront.net` hostname.
- `Content-Security-Policy` allows scripts, styles, fonts, and images from this origin only. The same policy string is in `vercel.json` and `infra/cloudfront.tf`.
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, a referrer policy, and a permissions policy that disables camera, microphone, and geolocation.
- `.gitignore` ignores local env files and Terraform state. The app reads no environment variables.
- The AWS deploy role, once created, can write one bucket and invalidate one distribution. GitHub assumes it with OIDC. The workflow does not store an access key.
- CI audits production dependencies. Development-tool advisories that require a new Vite or ESLint major stay out of that gate and are visible to Dependabot.

## Scalability

The workload is files. A CDN scales it for personal traffic without an application cluster. The constraint is the size of the build, not concurrent users.

## Reliability

- Hashed files in `assets/` can be cached for a year. `index.html` is revalidated.
- S3 versioning, after apply, keeps replaced objects for 30 days.
- Rollback on Vercel is a redeploy of the previous commit. Rollback on AWS is a re-run of the deploy workflow on the previous commit.
- Icon fonts used to load from cdnjs, Google Fonts, and jsDelivr. Those requests now fail closed inside the build: if the packages are present at build time, the visitor does not need those networks. `npm run verify` fails when the compiled files still name those hosts, or when a font file is larger than 500 KB. The skill marks are a 20-glyph Devicon subset, and the interface icons are a Font Awesome subset. Text faces ship one file each.
- The jQuery scripts, `extras.html`, and the notes that recommended loading libraries from a CDN are not part of this application. The contact path is the `mailto:` link in the React page.
- GitHub Pages is not a standby for Vercel. It serves uncompiled source.

## Cost

Vercel is the current bill, on the free tier. The AWS preview, after apply, is S3 storage and CloudFront traffic. At this size that is cents. A hosted zone is about $0.50 per month and is omitted until a domain exists. A domain registration is a separate yearly fee.

## Deployment

See [operations.md](operations.md). The short version: a push runs CI. CI proves the artifact. Merging to the branch Vercel watches publishes the site. The AWS workflow publishes a second URL only after an account exists.

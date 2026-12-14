# Case study

This portfolio was already a React and Vite site on Vercel. The engineering work was to make that hosting explainable, and to add only the cloud pieces the site actually needs.

## What we found

The repository and the live site disagreed.

- Vercel served the compiled app.
- GitHub Pages served `index.html` pointing at `/src/main.jsx`, which browsers do not run.
- The README named `maheletkassa.com`. DNS has no such name, and the `.com` registry has no registration for it.
- A PHP mailer from the original template was still in git and addressed someone else's inbox. The React app never called it.
- Security rules were written as HTML meta tags. Browsers do not enforce frame and content-type rules from those tags.
- Nothing in git built, linted, or checked the production files. A Vercel rebuild could happen without a workflow log in the repository.

## Decisions

**Keep the application static.** A server, a database, a container cluster, or an API gateway would bill and operate processes this page does not call. The fitting services are object storage and a CDN.

**Leave Vercel as the public host until AWS serves the same bytes.** Terraform describes a private S3 bucket and CloudFront. Applying it needs an AWS account, which this machine does not have. The preview hostname is for comparison. It is not the canonical URL.

**Skip Route 53 and a custom certificate for now.** A hosted zone costs money every month, and a certificate needs a domain you can prove you control. CloudFront's default hostname already has a certificate. `maheletkassa.com` becomes the canonical name after it is registered and DNS points at the host.

**Put the deploy identity in OIDC, not in an access key.** When the AWS path is applied, GitHub Actions assumes one role that can write one bucket and invalidate one distribution. The trust policy names this repository and `master` only.

**Gate CI on the artifact, not only on a successful compiler exit.** `scripts/verify-build.mjs` fails the job if the built HTML still loads source JSX or is missing the canonical URL. A production-dependency audit fails the job on high findings in the packages visitors receive. Vite's remaining advisory needs Vite 8, which is a separate upgrade.

**Ship one copy of each photo.** The old stylesheet and the React stylesheet both pointed at the hero and skills images, and the skills image was a 6000-pixel file drawn at 5% opacity. The legacy rules no longer request those files. The copies in `public/images/` are resized for the layout. Screenshots the page does not render are not in that folder.

**Name the employers already printed on the resume.** The experience section used to say "Professional Experience" and "Present." The PDF linked from the page names Blue Cross Blue Shield of Massachusetts through December 2025, plus the earlier Messiah College and HOPE International roles, Messiah University, and a Scrum Master certification. The page now says that, and nothing beyond it. Project cards show the stack and the links. The details popup is gone.

**Replace the 2016 theme.** The page no longer loads the Kards stylesheet. The layout is a dark, single-column engineer portfolio: Lora for titles, Poppins for text, and a mint accent. The facts are unchanged. The hero describes a full-stack engineer studying applied AI, which is what the About section already said. The loading splash is gone.

**Let the React sections own their backgrounds.** The old rules for `#about` and `#portfolio` set a white background. The React titles in those sections are white, so the text disappeared into the page. Those id rules, and the padding overrides on skills, resume, and contact, are removed. Each section uses the background in `src/index.css`.

**Let the React header own the navigation.** The 2016 stylesheet set `.menu-toggle` to `display: block` and floated it, so the menu button sat on top of the hero on every screen width. Those header rules are removed. The old `#intro` rule also forced `display: table`, and the hero had no space under the fixed bar, so the greeting started behind the navigation. The hero is a flex layout again, with room below the bar. The Owl Carousel and Magnific Popup stylesheet is removed too. The page does not use either library.

**Delete the unused template.** `js/main.js` posted to `inc/sendEmail.php` after that file was already gone. The React page never imported `js/`, `extras.html`, or the Grunt config. Those files, and the notes that told a reader to add jQuery from a CDN, are removed so the repository matches the site that actually ships.

**Bundle icons.** Font Awesome and Devicon are dependencies of the build. The content security policy can then allow only this origin. The page no longer waits on three public CDNs to draw its icons. Devicon's package is a full icon font, about 1.2 MB, plus a 5.5 MB SVG. The site uses twenty of those marks, so `scripts/subset-devicon.py` keeps only those glyphs. The AWS mark is `amazonwebservices-plain`. That package has a color for `amazonwebservices-original` and no glyph for it. Font Awesome is the same shape: twelve icons, not the full solid and brands sets (`scripts/subset-fontawesome.py`). Text faces ship one file each. Poppins is woff2. Lora has no woff2 in this set, so it stays woff. The layout uses Lora regular and Poppins regular only, so the bold, medium, semibold, and italic files are gone. The Kards stylesheets, the splash component, and the unused hero and skills photos are gone with them.

**Publish one resume file.** The page links `public/MAHELET KASSA.pdf`. A second, unlinked resume and the duplicate resume and favicon at the repository root are removed, so the deploy matches those links. The portrait file is 165 by 181 pixels. There is no larger source in the repository, so that photo stays as it is.

**Lead with the record that holds.** The homepage calls her a software engineer in Boston. The line is the system around the problem: Blue Cross from 2020 to 2025, shipped applications, Zoma handed to her parents, and applied AI with the unfinished work named. It does not open on “engineering intelligent systems,” which asks for a finished model the repositories do not yet contain.

**Turn the single page into a record of the work.** The site now has routes for selected studies, writing, about, and contact. CareerOS is described from its repository: a Spring Boot and Next.js foundation, Auth.js wired, product screens still empty. AgentForge is described from its status file: Phase 1, before an OpenEMR audit and before an agent. Zoma is the business that was handed to her parents, plus a separate flavor-wheel app. Tillred is a practice with no cited clients. Hebesha is a writing page, and the sample posts in the Habesha app are fixtures. Vercel rewrites deep links to `index.html`. The CloudFront preview, when applied, does the same for 403 and 404.

**Do not merge on every slice.** The branch `portfolio-production-pipeline` collects the work. CI runs on every push to that branch. Production changes when the branch is merged at the end.

## What is intentionally absent

- A contact API, rate limiting, and a database. There is no form submission.
- A model API, MCP server, or workflow tool. Nothing in the product calls one. When that feature exists, the browser will call an API we control, and the model key will stay server-side.
- Kubernetes, a VPC, and a load balancer. They do not match a file workload.
- A second production cloud beside Vercel. Azure Static Web Apps or Google Cloud Storage plus Cloud CDN teach the same shape and are comparisons, not extra production stacks.

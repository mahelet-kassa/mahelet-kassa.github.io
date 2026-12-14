# Operations

## Make a change

1. Edit the app and run `npm run dev`.
2. Run `npm run lint`, `npm run build`, and `npm run verify`.
3. Push the branch. GitHub Actions runs the same three commands plus `npm audit --omit=dev --audit-level=high`.
4. Read the Actions log for that commit. A green log means the artifact matches the production contract. It does not, by itself, mean Vercel is serving that commit.
5. Merge to the branch Vercel watches when the project is ready to publish. That merge is the production deploy.

## Investigate a failed CI run

| Failed step | What it means |
| --- | --- |
| Install | `package-lock.json` and `package.json` disagree, or the registry was unreachable. |
| Lint | The React source broke an ESLint rule. The site may still build. |
| Build | Vite could not compile. Nothing should be published from that commit. |
| Verify | The compiler succeeded and the output is wrong: missing canonical URL, missing bundle, still loading `/src/main.jsx`, still naming a public icon CDN, a photo larger than 400 KB, or a font file larger than 500 KB. |
| Audit | A high advisory is in a production dependency. Development-tool advisories do not fail this step. |

## Investigate the live site

`.github/workflows/uptime.yml` requests `https://mahelet-kassa-github-io.vercel.app/` every six hours once that workflow file is on the default branch. It fails when the status is not 200, the compiled script is missing, or the HTML is the source page.

Until the branch is merged, run the same request locally:

```bash
curl -fsS -D - -o /tmp/portfolio.html https://mahelet-kassa-github-io.vercel.app/
grep -n "canonical\|/assets/index-\|/src/main.jsx" /tmp/portfolio.html
```

The live response headers will include the `vercel.json` policy only after the commit that contains that file is what Vercel built.

## Apply the AWS preview later

This does not change the public URL.

1. Install Terraform and the AWS CLI. Configure credentials that can create S3, CloudFront, and IAM. Keep them on your machine.
2. From `infra/`, run `terraform init`, `terraform plan`, and `terraform apply`.
3. Store the three outputs as GitHub secrets with the commands Terraform prints: `AWS_DEPLOY_ROLE_ARN`, `PORTFOLIO_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`.
4. Run the **Deploy AWS preview** workflow by hand.
5. Compare `https://<distribution>.cloudfront.net/` with the Vercel URL. Confirm the bucket URL denies `index.html` and that the bucket has no website configuration. The commands are in `infra/README.md`.

State is the local file `infra/terraform.tfstate`, which is gitignored. Keep that file. Losing it means Terraform can no longer update those resources safely. A remote state bucket is the follow-up after the first successful apply.

## Roll back

On Vercel, redeploy the previous green commit. On AWS, after the preview exists, run the deploy workflow from that same commit. Versioning keeps the replaced S3 objects for 30 days.

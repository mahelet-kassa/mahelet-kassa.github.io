# Portfolio preview on AWS

This directory is the preview environment. It does not replace the public site.

The public URL remains [https://mahelet-kassa-github-io.vercel.app/](https://mahelet-kassa-github-io.vercel.app/). CloudFront receives its own `*.cloudfront.net` hostname. Share that hostname only to compare the AWS copy with Vercel. Move the canonical URL after both copies serve the same build and a domain you control has DNS.

## What a visitor hits

```text
GitHub Actions
  assumes an IAM role through GitHub's OIDC token
  builds dist/
  uploads it to a private S3 bucket
        |
        v
CloudFront  ----origin access control---->  S3 (no public website)
        |
        v
https://<distribution>.cloudfront.net
```

The bucket has no static-website configuration. A direct request to the bucket URL is denied. CloudFront is the only reader, and only this distribution's identity is named in the bucket policy.

## Why these resources

| Resource | Job |
| --- | --- |
| S3 bucket | Stores the Vite build. Versioning keeps the previous objects for 30 days, then expires the old versions. |
| Public access block | Refuses a bucket policy or ACL that would make the bucket a second public website. |
| Origin access control | CloudFront signs requests to S3. The bucket stays private. |
| CloudFront | HTTPS, caching, and the security headers. `PriceClass_100` uses North America and Europe edges. |
| Response headers policy | Sends the same content security policy, frame rule, referrer policy, and permissions policy as `vercel.json`. |
| GitHub OIDC provider | Lets GitHub prove a workflow's identity to AWS. |
| `portfolio-github-deploy` role | The only identity Actions uses. It can write this bucket and invalidate this distribution. |

The CloudFront certificate is the default `*.cloudfront.net` certificate. ACM is not created here because a certificate for a name you own needs DNS proof, and `maheletkassa.com` has no DNS records yet.

Route 53 is not created here. A hosted zone costs about $0.50 per month and there is no domain to attach.

## Deploy role

The role trusts `repo:mahelet-kassa/mahelet-kassa.github.io:ref:refs/heads/master` and no other branch. Authentication is `sts:AssumeRoleWithWebIdentity`. Terraform does not create an access key.

The role can:

- list this bucket and read its region
- read, write, and delete objects in this bucket, including multipart uploads
- create a cache invalidation on this distribution

It cannot read other buckets, change IAM, or change the distribution configuration.

## What a deploy does

`.github/workflows/deploy-aws.yml` runs when you start it by hand. It is not attached to every push, so `master` stays green before the AWS account and the GitHub secrets exist.

1. Install from `package-lock.json`, lint, and build `dist/`.
2. Assume `portfolio-github-deploy`.
3. Upload HTML with `max-age=0` so browsers revalidate the page.
4. Upload hashed files in `assets/` with a one-year cache. Those filenames change when the content changes.
5. Upload images and the resume with a one-hour cache. Those paths are not hashed.
6. Invalidate `/*` on CloudFront. One wildcard path counts as one invalidation. The first 1,000 invalidation paths each month are free.

Rollback is a re-run of this workflow on the previous commit. Versioning keeps the replaced objects for 30 days if an upload stops halfway.

## Cost at this size

The build is a few megabytes. Storage and requests on S3 are cents. CloudFront at portfolio traffic stays inside the free tier on a new account for the first year, then cents. There is no NAT gateway, load balancer, or database.

## Apply

Install Terraform 1.5 or newer and the AWS CLI. Configure credentials with a user or role that can create S3, CloudFront, and IAM resources. Those credentials are for you, on your machine. They do not go in git or in GitHub.

```bash
cd infra
terraform init
terraform plan
terraform apply
```

State is local and is gitignored. Lose the `terraform.tfstate` file and Terraform can no longer update these resources safely. After the first successful apply, the follow-up is a remote state bucket. That bucket is separate from the website bucket.

If apply stops because the GitHub OIDC provider already exists, run again with:

```bash
terraform apply \
  -var create_github_oidc_provider=false \
  -var github_oidc_provider_arn=arn:aws:iam::<account-id>:oidc-provider/token.actions.githubusercontent.com
```

Copy the `github_secret_commands` output into a terminal where `gh` is logged in. Then run the **Deploy AWS preview** workflow from the Actions tab.

## Check the preview

Replace the hostname and bucket with the Terraform outputs.

```bash
curl -I "https://<distribution>.cloudfront.net/"
curl -I "https://<bucket>.s3.us-east-1.amazonaws.com/index.html"
aws s3api get-bucket-website --bucket "<bucket>"
```

The CloudFront response is HTTPS 200 and includes the security headers. The bucket object request is denied. `get-bucket-website` reports that the bucket has no website configuration.

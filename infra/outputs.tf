output "bucket_name" {
  description = "Private bucket that stores the Vite build."
  value       = aws_s3_bucket.portfolio.bucket
}

output "distribution_id" {
  description = "CloudFront distribution that serves the preview."
  value       = aws_cloudfront_distribution.portfolio.id
}

output "preview_url" {
  description = "HTTPS hostname CloudFront assigns. This is not the public portfolio URL."
  value       = "https://${aws_cloudfront_distribution.portfolio.domain_name}"
}

output "deploy_role_arn" {
  description = "Role GitHub Actions assumes. No long-lived access key is created."
  value       = aws_iam_role.github_deploy.arn
}

output "github_secret_commands" {
  description = "Commands that store the apply results as GitHub Actions secrets."
  value       = <<-EOT
    gh secret set AWS_DEPLOY_ROLE_ARN --repo ${var.github_repository} --body "${aws_iam_role.github_deploy.arn}"
    gh secret set PORTFOLIO_BUCKET --repo ${var.github_repository} --body "${aws_s3_bucket.portfolio.bucket}"
    gh secret set CLOUDFRONT_DISTRIBUTION_ID --repo ${var.github_repository} --body "${aws_cloudfront_distribution.portfolio.id}"
  EOT
}

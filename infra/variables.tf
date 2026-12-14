variable "aws_region" {
  description = "Region for the private bucket. CloudFront stays global and reads this bucket through an origin access control."
  type        = string
  default     = "us-east-1"
}

variable "github_repository" {
  description = "GitHub repository allowed to assume the deploy role, in owner/name form."
  type        = string
  default     = "mahelet-kassa/mahelet-kassa.github.io"
}

variable "github_branch" {
  description = "Branch allowed to deploy. Other branches cannot assume the role."
  type        = string
  default     = "master"
}

variable "create_github_oidc_provider" {
  description = "Create the account-wide GitHub OIDC provider. Set this false when the account already has one for token.actions.githubusercontent.com."
  type        = bool
  default     = true
}

variable "github_oidc_provider_arn" {
  description = "Existing GitHub OIDC provider ARN. Required only when create_github_oidc_provider is false."
  type        = string
  default     = ""
}

check "existing_oidc_provider" {
  assert {
    condition     = var.create_github_oidc_provider || length(var.github_oidc_provider_arn) > 0
    error_message = "Set github_oidc_provider_arn when create_github_oidc_provider is false."
  }
}

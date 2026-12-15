## Cloud building blocks

The big three cloud providers (AWS, Google Cloud, Azure) offer hundreds of services, but most applications use a handful of the same building blocks:

| Need                    | Typical service                                             |
| ----------------------- | ----------------------------------------------------------- |
| Run containers          | AWS ECS/Fargate, Google Cloud Run, Azure Container Apps     |
| Run functions on demand | AWS Lambda, Cloud Functions, Azure Functions                |
| Managed PostgreSQL      | AWS RDS, Cloud SQL, Azure Database, Neon, Supabase          |
| Store files             | Amazon S3, Google Cloud Storage, Azure Blob Storage         |
| Static sites and CDNs   | CloudFront, Cloudflare, Vercel, Netlify                     |
| Secrets                 | AWS Secrets Manager, Google Secret Manager, Azure Key Vault |

Platform-as-a-service providers (Render, Fly.io, Railway, Vercel) wrap these into a simpler experience and are excellent for portfolio projects and many startups.

## Choosing where to deploy

- **Static frontend** (like this React app): a static host with a CDN. Build with `npm run build` and upload `dist/`.
- **Stateless API in a container**: a managed container service that scales to zero when idle.
- **Database**: always a managed service with automatic backups, unless you have a strong reason otherwise.
- **Background workers**: a second container service running the worker command.

## Configuration: the twelve-factor way

- Configuration lives in **environment variables**, not code. The same image runs everywhere, configured per environment.
- Secrets come from the platform's secret manager.
- Processes are **stateless**: store uploads in object storage and sessions in the database or Redis, not on the container's disk, which disappears on redeploy.
- Logs go to standard output; the platform collects them.

## Environments

Use at least **staging** (a production-like copy for final checks) and **production**. Never test against production data you could corrupt.

## Releasing safely

- **Health checks**: expose `/health` so the platform only sends traffic to working instances.
- **Rolling or blue-green deploys**: start new instances before stopping old ones, for zero downtime.
- **Database migrations first**, and backward compatible: the old version of the app must work with the new schema during rollout.
- **Rollback plan**: know how to redeploy the previous image in one command.
- **Feature flags**: ship code turned off, then enable it gradually.

## Infrastructure as code

Clicking through cloud consoles is not repeatable. Define infrastructure in code (Terraform/OpenTofu, Pulumi, AWS CDK) and review it in pull requests like any other code.

```hcl
resource "google_cloud_run_v2_service" "api" {
  name     = "course-api"
  location = "us-central1"
  template {
    containers {
      image = "ghcr.io/you/course-api:1.4.2"
    }
  }
}
```

## Cost awareness

Cloud bills surprise people. Set budget alerts on day one, use scale-to-zero where possible, delete unused resources, and watch data egress and paid API usage (LLM API calls can be your largest cost).

## Exercises

1. Deploy your React course catalog to a static host and your API container to a managed container platform, with the database on a managed PostgreSQL service.
2. Configure staging and production with different environment variables and secrets.
3. Deploy a broken version deliberately and practice rolling back.

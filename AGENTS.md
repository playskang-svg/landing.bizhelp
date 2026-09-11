# landing.bizhelp

- Site source: `web/`; public build: `dist/` only.
- GitHub: `playskang-svg/landing.bizhelp`; production: `https://landing.bizhelp.kr`.
- Firebase Hosting project/site: `landing-bizhelp`. Preserve custom domain `landing.bizhelp.kr`.
- Check the working tree before editing; pull `origin main` before work.
- Validate with `npm run check` and `npm run build`.
- Use a branch and PR, validate, then merge to `main`. GitHub Actions deploys merged `main`; PRs only validate.
- Use Firebase Hosting only. Do not deploy this site with Wrangler or restore a Cloudflare Worker binding for the custom domain.
- `npm run deploy` dispatches the remote `main` workflow, not local files. Check its run conclusion before claiming deployment success.
- CI uses GitHub OIDC and `github-hosting@landing-bizhelp.iam.gserviceaccount.com` without a service-account key. Never copy local OAuth/refresh tokens into CI or source files.
- One-time identity setup is reviewed in `scripts/setup-github-oidc.mjs`; it prints the exact plan unless `--apply` is supplied. Do not bypass approval for IAM setup. Set repository variable `FIREBASE_OIDC_READY=true` only after the identity setup succeeds.
- Domain migration uses the `autopub_f` skill and DNS-only records. DNS credentials are needed only for domain setup, not routine Hosting deployments.
- `VERIFY_CUSTOM_DOMAIN=true` enables the workflow's custom-domain check after Firebase DNS/certificate setup. Keep it enabled after migration.
- A successful deployment requires the workflow's live commit/file verification to pass.

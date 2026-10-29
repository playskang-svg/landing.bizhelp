# landing.bizhelp

- Site source: `web/`; public build: `dist/` only.
- GitHub: `playskang-svg/landing.bizhelp`; production: `https://landing.bizhelp.kr`.
- Production is the Cloudflare Worker `adbles-landing-studio` on `landing.bizhelp.kr` (restored in commit `75bd737`). Preserve this route and deploy only `dist/` assets. The older Firebase site `landing-bizhelp.web.app` is not the production domain.
- Check the working tree before editing; pull `origin main` before work.
- Validate with `npm run check` and `npm run build`.
- Use a branch and PR, validate, then merge to `main`. GitHub Actions normally deploys merged `main`; PRs only validate.
- `npm run deploy` dispatches the remote `main` workflow, not local files. Check its run conclusion before claiming deployment success. If GitHub Actions is unavailable, use the existing Wrangler configuration from a locally authenticated session after merging, then run `npm run verify:live` against `landing.bizhelp.kr`.
- Never copy local OAuth or refresh tokens into CI or source files. Confirm the Cloudflare account and Worker route before manual deployment.
- A successful deployment requires the live commit/file verification to pass. Do not describe a push or workflow dispatch alone as a published site.

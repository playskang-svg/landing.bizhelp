# landing.bizhelp

- Site source: `web/`; public build: `dist/` only.
- GitHub: `playskang-svg/landing.bizhelp`; production: `https://landing.bizhelp.kr`.
- Preserve Worker `adbles-landing-studio` and its custom domain.
- Check the working tree before editing; pull `origin main` before work.
- Validate with `npm run check` and `npm run build`.
- Commit and push reviewed changes. GitHub Actions deploys pushes to `main`; PRs only validate.
- Do not run local `wrangler deploy`: it would bypass CI and duplicate deployment.
- `npm run deploy` dispatches the remote `main` workflow, not local files. Check its run conclusion before claiming deployment success.
- Store CI credentials only in GitHub Actions Secrets. Never copy local OAuth/refresh tokens into CI or source files.
- A successful deployment requires the workflow's live commit/file verification to pass.

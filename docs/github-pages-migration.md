# Moving the portfolio from Azure Static Web Apps to GitHub Pages

Prepared on branch `ci/github-pages`. Nothing here has been published.

## What is ready in this branch

- `.github/workflows/github-pages.yml`: tests, lint, build, then deploy `out/` to GitHub Pages on every push to `main`.
- `public/CNAME` (`kamranashraf.is-a.dev`) and `public/.nojekyll`, copied into `out/` by the build.
- The Azure workflow (`azure-static-web-apps.yml`) is removed.
- `staticwebapp.config.json` is kept only because the export check still verifies it. GitHub Pages ignores it.

## Today's DNS

`domains/kamranashraf.json` in `is-a-dev/register`:

```json
{
  "owner": { "username": "Kamran5H", "email": "chkamran32b@gmail.com" },
  "records": { "CNAME": "zealous-wave-0fa444a00.5.azurestaticapps.net" }
}
```

## Prepared is-a.dev record (do not open the PR until step 4)

```json
{
  "owner": { "username": "Kamran5H", "email": "chkamran32b@gmail.com" },
  "records": { "CNAME": "kamran5h.github.io" }
}
```

## Switch-over order (the site stays up the whole time)

1. Review and merge this branch to `main`. The workflow runs; its deploy job fails until Pages is switched on (step 2). Azure keeps serving the site because DNS has not moved.
2. Repo Settings > Pages > Source: GitHub Actions. Re-run the workflow. Check https://kamran5h.github.io/Portfolio/ or the run's page URL; do not enter the custom domain yet.
3. Settings > Pages > Custom domain: `kamranashraf.is-a.dev` (the CNAME file already matches). Pages will report the DNS check as failing until step 4; that is expected.
4. Open the is-a.dev PR with the record above. Wait for it to merge and DNS to update (`nslookup kamranashraf.is-a.dev` shows `kamran5h.github.io`).
5. Settings > Pages: wait for the DNS check to pass, then tick Enforce HTTPS (the certificate can take up to an hour).
6. Check the site, the CV download and the 404 page on https://kamranashraf.is-a.dev.
7. After a few days of stable service: delete the Azure Static Web App for the portfolio and the repo secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. Leave the qau-kalam Azure app alone.

## Things to know

- GitHub Pages cannot send custom headers, so the CSP, HSTS and X-Frame-Options from `staticwebapp.config.json` are lost. Pages adds HTTPS but not those headers.
- Rollback: point the is-a.dev record back at `zealous-wave-0fa444a00.5.azurestaticapps.net` while the Azure app still exists.
- `Kamran5H/Kamran5H.github.io` already exists with Pages on (an older page). It does not conflict, but the old `kamran5h.github.io/Portfolio/` links in the profile README will stop working once the custom domain is set.

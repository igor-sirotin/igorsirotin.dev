# Chrome Web Store publishing

Igor's browser extensions are published to the Chrome Web Store (CWS) from each
extension's own repo by a `release.yml` workflow. This directory holds the shared,
one-time setup. Listing and privacy pages live on the site under `/extensions/`
(`src/content/extensions/<slug>.md`).

## Accounts

- CWS developer account: publisher **Igor Sirotin**, non-trader.
  Public contact email: **support@igorsirotin.dev**.
- New publishers get 2 extension slots by default (CWS policy, Aug 2026).
  More can be requested in the Developer Dashboard.
- One service account per publisher (CWS limit). Ours is `cws-publisher@igorsirotin-cws.iam.gserviceaccount.com`.

## Auth: keyless

No secrets are stored anywhere. A release job running in the GitHub environment
`chrome-web-store` gets a GitHub OIDC token, exchanges it through Workload Identity
Federation for a short-lived access token of the service account
(scope `https://www.googleapis.com/auth/chromewebstore`), and calls the CWS API v2.

The WIF provider only accepts tokens where `repository_owner_id` is Igor's and
`environment` is `chrome-web-store`. The service account only trusts repos listed in
`setup-gcp.sh`. The environment has Igor as a required reviewer, so nothing is
uploaded without his approval.

Setup (once, on a machine with Igor's gcloud login):

```sh
./infra/chrome-web-store/setup-gcp.sh
```

Then follow the steps it prints. Adding an extension: append the repo to `REPOS`,
re-run, and set the same four Actions variables in the new repo.

## Adding an extension

1. First version only: upload the zip in the Developer Dashboard by hand (API v2
   cannot create items), fill the Store listing and Privacy tabs from the repo's
   `store/listing.md`, set the privacy policy URL to
   `https://igorsirotin.dev/extensions/<slug>/privacy/`, submit.
2. Add `src/content/extensions/<slug>.md` here. Set `chromeId` once the item is live.
3. Bind the repo in `setup-gcp.sh` and set its Actions variables and environment.

## Releasing

In the extension repo: bump `version` in `manifest.json` (and `package.json`),
add a CHANGELOG entry, merge, then publish a GitHub Release `vX.Y.Z`. The workflow
tests, checks the tag against the manifest, attaches the zip to the release, waits
for approval in the `chrome-web-store` environment, uploads and submits for review.

Review usually takes a few days for updates, longer for new items. Check status in
the job summary or the Developer Dashboard.

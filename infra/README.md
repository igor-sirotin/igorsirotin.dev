# Infrastructure

## Hosting: GitHub Pages

- Built and deployed by `.github/workflows/ci.yml` on every push to `main` (build job uploads `dist/`, deploy job publishes it).
- Repo settings (one-time, manual): Settings → Pages → Source: **GitHub Actions**; Custom domain: **igorsirotin.dev**; **Enforce HTTPS** on once the certificate is issued.
- With an Actions-based Pages deploy, a `CNAME` file is not used; the custom domain lives in the repo's Pages settings.
- Recommended: verify the domain for the GitHub account (Settings → Pages → Add a domain) so no other account can claim it. That adds a `_github-pages-challenge-igor-sirotin` TXT record.

## DNS (Cloudflare)

Records for the site. Keep them **DNS only (grey cloud)** so GitHub can issue and renew the Let's Encrypt certificate.

| Type  | Name | Value                    |
| ----- | ---- | ------------------------ |
| A     | @    | 185.199.108.153          |
| A     | @    | 185.199.109.153          |
| A     | @    | 185.199.110.153          |
| A     | @    | 185.199.111.153          |
| AAAA  | @    | 2606:50c0:8000::153      |
| AAAA  | @    | 2606:50c0:8001::153      |
| AAAA  | @    | 2606:50c0:8002::153      |
| AAAA  | @    | 2606:50c0:8003::153      |
| CNAME | www  | igor-sirotin.github.io   |

GitHub redirects `www.igorsirotin.dev` to the apex automatically.

Web apps with their own repo and GitHub Pages site (custom domain set in that repo's Settings → Pages; the branch-deployed apps also keep it in a `CNAME` file):

| Type  | Name              | Content                  | Repo |
| ----- | ----------------- | ------------------------ | ---- |
| CNAME | rent-or-buy       | igor-sirotin.github.io   | igor-sirotin/rent-or-buy-uk |
| CNAME | revolut-breakeven | igor-sirotin.github.io   | igor-sirotin/revolut-breakeven-plan |
| CNAME | offsite-locator   | igor-sirotin.github.io   | igor-sirotin/offsite-locator |
| CNAME | messaging-comparison | igor-sirotin.github.io | igor-sirotin/messaging-comparison |

All DNS only (grey cloud), like the records above.
Email records (iCloud+ MX/SPF/DKIM/DMARC) live alongside these; don't touch them when changing site records.

DNS is applied by hand for now. Moving it to code (e.g. DNSControl with a Cloudflare API token in Actions secrets) is a follow-up.

---
title: Offsite locator
description: Ranks cities for a team offsite by who needs a visa, how long everyone travels, prices and safety.
group: Web apps
url: https://offsite-locator.igorsirotin.dev/
icon: ../../assets/projects/offsite-locator/icon.svg
privacyUpdated: 2026-12-30
---

Offsite locator does not send your team list to me or to anyone else. It has no analytics, no ads, no accounts and no cookies.

## What it keeps

- **Your team list**: names, citizenships, countries of residence and airports, in the page address. It comes after the `#`, a part that browsers don't send to servers. **Anyone you give the link to can read it**, and it stays in your browser history and in bookmarks you make.

It stores nothing else in your browser. A CSV file that you import is read in your browser and not uploaded.

If you add other people, tell them, and share the link only with those who need it.

## What it sends, and where

Your browser loads the flight routes from GitHub (`raw.githubusercontent.com`), which sees your IP address when it does. The request does not contain your team list.

The old address, offsite-locator.vercel.app, redirects to the current one. Vercel handles those requests. Some older links have the team list after `?t=`, which browsers do send to servers. They still open, and the app then rewrites the address to the new form.

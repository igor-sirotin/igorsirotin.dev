---
title: GitHub PR Diffstat Filter
description: Shows pull request line counts on GitHub without lockfiles and other paths you choose to ignore.
repo: https://github.com/igor-sirotin/github-pr-diffstat-filter
chromeId: dkhggeakpkdjmlhkgnemoboibpggcckg
features:
  - Replaces the +/− line counts in a pull request header with counts that leave out files matching your patterns, such as lockfiles. The original counts stay next to them.
  - Once you mark files as viewed, shows how many lines are left to review.
  - Patterns use gitignore syntax and default to common lockfiles.
permissions:
  - name: storage
    reason: Keeps your path patterns and optional GitHub tokens.
  - name: github.com
    reason: Reads the diffstat on pull request pages and replaces it with the filtered counts.
icon: ../../assets/extensions/github-pr-diffstat-filter/icon.png
screenshots:
  - src: ../../assets/extensions/github-pr-diffstat-filter/screenshot-1.png
    alt: Pull request diffstats with lockfiles left out and a count of files left to review, in light and dark themes.
  - src: ../../assets/extensions/github-pr-diffstat-filter/screenshot-2.png
    alt: The options page with file patterns and read-only tokens per organization.
worksWith: [GitHub]
privacyUpdated: 2026-12-06
order: 0
---

GitHub PR Diffstat Filter does not collect, sell or share any data with me or with anyone else. It has no analytics, no tracking and no server of its own.

## What it stores

- **Path patterns and the "left to review" setting**, in `storage.sync`. If you are signed in to Chrome with sync on, Chrome syncs them across your browsers through your Google account.
- **GitHub tokens** you choose to add, in `storage.local`. They stay on this device and are never synced.

Removing the extension deletes both.

## What it sends, and where

On a pull request page on github.com, the extension calls the GitHub API at `api.github.com` to get the pull request's file list and line counts, and, if you added a token, which files you marked as viewed. The request names the repository and pull request you are looking at and, if you added one, carries your token for that repository's owner. Nothing is sent anywhere else. GitHub handles these requests under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Limited use

The use of information received from Chrome APIs complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. Data is used only to show the filtered line counts, is not transferred to anyone other than GitHub as described above, and is not used for advertising, credit or any other purpose.

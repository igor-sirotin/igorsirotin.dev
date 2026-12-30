---
title: GitHub Permalink Snippets
description: Renders GitHub permalinks in the VS Code Markdown preview as code snippets, the way GitHub shows them in comments.
repo: https://github.com/igor-sirotin/github-permalink-snippets
platform: vscode
marketplaceId: igor-sirotin.github-permalink-snippets
features:
  - Expands a bare GitHub permalink to a single line, a line range or a whole file into a snippet card with line numbers.
  - Expands only links pinned to a commit SHA, so a snippet never changes under you. Branch and tag links stay plain links.
  - Signs in through VS Code's built-in GitHub account, or uses a token you set.
permissions:
  - name: GitHub sign-in
    reason: Asks VS Code for a GitHub session with the repo scope, so it can read files from private repositories you have access to.
  - name: api.github.com
    reason: Fetches the file at the linked commit to render the snippet.
  - name: Markdown preview
    reason: Adds a markdown-it plugin and one stylesheet to the built-in preview.
icon: ../../assets/extensions/github-permalink-snippets/icon.png
screenshots:
  - src: ../../assets/extensions/github-permalink-snippets/screenshot-1.png
    alt: The Markdown preview in VS Code with GitHub permalinks rendered as code snippets.
worksWith: [GitHub, Microsoft]
privacyUpdated: 2026-12-07
order: 1
---

GitHub Permalink Snippets does not collect, sell or share any data with me or with anyone else. It has no analytics, no telemetry of its own and no server.

## What it stores

- **Fetched file contents**, in memory, so the preview doesn't fetch the same snippet twice. The cache is cleared when VS Code closes or when you run **Clear Snippet Cache**.
- **A GitHub token**, only if you put one in the `githubPermalinkSnippets.githubToken` setting. VS Code stores it with your other settings. The default is VS Code's own GitHub sign-in, which VS Code keeps; the extension doesn't store that token.

## What it sends, and where

When the preview shows a permalink, the extension calls the GitHub API at `api.github.com` for the file at that commit. The request names the repository, path and commit in the link and carries your GitHub token, if one is available. Nothing is sent anywhere else. GitHub handles these requests under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

---
title: TLDR for GitHub
description: Summarizes GitHub comments, READMEs and Markdown files in three bullets, with your own OpenAI API key.
repo: https://github.com/igor-sirotin/github-tldr
features:
  - Adds a TLDR entry under Quote reply in each comment's menu. It summarizes the comment in at most three bullets, and says so when the comment asks something of you or blocks progress.
  - Adds a TLDR button next to Outline on a repository's README and on any Markdown file you open, which says what the project is for and what matters before you use it.
  - Uses your own OpenAI API key, or any OpenAI-compatible endpoint over https.
  - Keeps summaries in your browser, so opening the page again costs nothing. An edited comment is summarized afresh.
permissions:
  - name: storage
    reason: Keeps your API key, model and API base URL, and the summaries already made.
  - name: api.openai.com
    reason: Sends the text you chose to summarize to the OpenAI API, with your key.
  - name: Other API endpoints (optional)
    reason: Asked for only when you save a different OpenAI-compatible API base URL, and only for that one site.
  - name: github.com
    reason: Adds the TLDR menu entry and button, and shows each summary above its comment or file.
icon: ../../assets/extensions/github-tldr/icon.png
screenshots:
  - src: ../../assets/extensions/github-tldr/screenshot-1.png
    alt: The options page with the API key, model, base URL and summary cache.
worksWith: [GitHub, OpenAI]
privacyUpdated: 2026-12-30
order: 3
---

TLDR for GitHub does not collect, sell or share any data with me. It has no analytics, no tracking and no server of its own. To summarize, it sends text to OpenAI, or to the OpenAI-compatible API you configure, with your own API key, and only when you ask it to.

## What it stores

All of it in `storage.local`, on this device only; none of it is synced.

- **Your OpenAI API key**, and the model and API base URL if you change them.
- **Summaries it has made**, up to 200, keyed by a hash of the model and the summarized text. Clear them at any time from the extension's options.

Removing the extension deletes all of it.

## What it sends, and where

Nothing is sent until you choose TLDR on a comment or a Markdown file. Then the extension's service worker sends the text of that one comment or file, cut to its first 12,000 characters, to the OpenAI API at `api.openai.com`, with your API key, and shows the summary that comes back. If you set another API base URL in the options, the text and your key go there instead, once you allow the extension to reach that site; it has to use https, or plain http on `localhost`. Nothing else is sent: no page addresses, no account details, nothing about your other comments. OpenAI handles these requests under your agreement with OpenAI and the [OpenAI Privacy Policy](https://openai.com/policies/privacy-policy/).

To find summaries it already has, the extension reads the comments and files on the GitHub pages you open, locally. That text is not stored or sent anywhere unless you choose TLDR.

## Limited use

The use of information received from Chrome APIs complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. Data is used only to summarize what you ask for, is not transferred to anyone other than the API you configured as described above, and is not used for advertising, credit or any other purpose.

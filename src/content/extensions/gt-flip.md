---
title: GT Flip
description: Flips the Google Translate target between your two languages, so typing in one translates to the other.
repo: https://github.com/igor-sirotin/gt-flip
features:
  - Type in one of your two languages on Google Translate and the target switches to the other one.
  - Follows Google Translate's own language detection, and for a word or two also checks the alphabet, where Google often guesses wrong.
  - A target you pick by hand stays until you type in the other language.
  - Any two of Google Translate's languages, picked from the toolbar icon, where you can also turn it off.
permissions:
  - name: storage
    reason: Keeps your two languages and whether flipping is on.
  - name: translate.google.com
    reason: Reads which language Google Translate detected and selects the target language on the page.
icon: ../../assets/extensions/gt-flip/icon.png
screenshots:
  - src: ../../assets/extensions/gt-flip/screenshot-1.png
    alt: Google Translate with English typed in and the target switched to Russian.
  - src: ../../assets/extensions/gt-flip/screenshot-2.png
    alt: The toolbar popup where the two languages are picked.
worksWith: [Google]
privacyUpdated: 2026-12-10
order: 2
---

GT Flip does not collect, sell or share any data with me or with anyone else. It has no analytics, no tracking and no server of its own, and it makes no network requests.

## What it stores

- **Your two languages and the on/off setting**, in `storage.sync`. If you are signed in to Chrome with sync on, Chrome syncs them across your browsers through your Google account.

Removing the extension deletes them.

## What it reads

On translate.google.com, the extension reads the page locally: which language Google Translate detected, which target languages are offered and, for a short input, the letters of the text you typed, to tell which of your two languages it is written in. None of this is stored or sent anywhere. The extension changes the target language by selecting it on the page, as you would. Your text is sent to Google by Google Translate itself, as it is without the extension, under the [Google Privacy Policy](https://policies.google.com/privacy).

## Limited use

The use of information received from Chrome APIs complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. Data is used only to switch the target language and is not transferred to anyone or used for any other purpose.

---
title: Best Value for Tesco
description: Shows what each product on tesco.com really costs per kg, litre, tablet or sheet, offers included, and marks the best value.
repo: https://github.com/igor-sirotin/tesco-best-value
features:
  - Puts a unit price on every product in a Tesco listing, worked out from the offer you would actually take, and says how many you have to buy.
  - Counts Clubcard prices and multibuys, or only shelf prices if you turn that off.
  - Compares in the unit that fits the page, such as tablets, washes or sheets, or the one you pick.
  - Marks the best value, shows how much more the others cost, and can sort the page by it.
  - Stays out of the basket, orders and checkout.
permissions:
  - name: storage
    reason: Keeps your settings.
  - name: www.tesco.com
    reason: On the shop and groceries pages, reads product names, prices and offers and adds the badges and the panel. On the homepage it only waits for a search, which opens there without a page load.
icon: ../../assets/extensions/tesco-best-value/icon.png
screenshots:
  - src: ../../assets/extensions/tesco-best-value/screenshot-1.png
    alt: A dishwasher tablet listing with a price per tablet on every product and the cheapest one marked best value.
  - src: ../../assets/extensions/tesco-best-value/screenshot-2.png
    alt: The toolbar popup with the comparison, offer and sorting settings.
worksWith: [Tesco]
privacyUpdated: 2026-12-30
order: 4
---

Best Value for Tesco does not collect, sell or share any data with me or with anyone else. It has no analytics, no tracking and no server of its own, and it makes no network requests. It is an independent project, not affiliated with or endorsed by Tesco.

## What it stores

- **Your settings**: on or off, the unit to compare by, whether offers count, sorting, how many products to highlight, whether the panel is collapsed and whether details are logged to the console. They are kept in `storage.sync`. If you are signed in to Chrome with sync on, Chrome syncs them across your browsers through your Google account.

Removing the extension deletes them.

## What it reads

On tesco.com pages under `/shop/` and `/groceries/`, the extension reads product names, prices, unit prices and offers locally, to work out the comparison. None of this is stored or sent anywhere. It also loads on the homepage, where it only waits, because a search from there opens the results without loading a new page. If you turn on logging, the same details are printed to your browser's console. It does not load on the sign-in, account and checkout pages, and does nothing on the basket and orders pages. It skips the basket shown next to a listing.

## Limited use

The use of information received from Chrome APIs complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. Data is used only to show and compare unit prices and is not transferred to anyone or used for any other purpose.

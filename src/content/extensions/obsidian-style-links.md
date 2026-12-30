---
title: Obsidian Style Links
description: Follows Obsidian-style links in Markdown with Cmd/Ctrl+click, resolved the way Obsidian resolves them.
repo: https://github.com/igor-sirotin/vscode-obsidian-links
platform: vscode
marketplaceId: igor-sirotin.obsidian-style-links
features:
  - Opens [[wikilinks]], embeds and short [text](note) links whose target lives in another folder of the vault.
  - Uses Obsidian's resolution order. Relative to the note, then the vault root, then the shortest unique path. The closest match wins.
  - Jumps to headings and block references, such as [[note#Heading]] and [[note#^block-id]].
  - Offers to create a missing note, in the folder set in .obsidian/app.json.
  - Works in multi-root and remote (SSH, WSL, Dev Containers) workspaces.
permissions:
  - name: Workspace files
    reason: Keeps an in-memory index of file names in the open workspace to resolve links. Reads .obsidian/app.json for the new-note folder.
  - name: New notes
    reason: Creates an empty note only when you follow a link to a missing one and confirm.
icon: ../../assets/extensions/obsidian-style-links/icon.png
worksWith: [Obsidian, Microsoft]
privacyUpdated: 2026-12-07
order: 0
---

Obsidian Style Links runs only inside VS Code, on the files in your workspace. It does not collect, store, sell or share any data, has no analytics or telemetry of its own, and makes no network requests.

## What it reads and writes

- **File names in the workspace**, kept in memory to resolve links. The index is rebuilt each time VS Code starts and is never written to disk.
- **`.obsidian/app.json`**, if present, to find the folder for new notes.
- **New notes**: when you follow a link to a note that doesn't exist and confirm, it creates an empty file. It changes no other files.

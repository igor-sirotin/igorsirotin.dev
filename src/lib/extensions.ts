import { getCollection, type CollectionEntry } from "astro:content";

export type Extension = CollectionEntry<"extensions">;

export async function getExtensions(): Promise<Extension[]> {
  return (await getCollection("extensions")).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

export const chromeStoreUrl = (id: string) => `https://chromewebstore.google.com/detail/${id}`;

export const marketplaceUrl = (id: string) =>
  `https://marketplace.visualstudio.com/items?itemName=${id}`;

// /projects group heading per platform, in display order.
export const PLATFORM_GROUPS = {
  chrome: "Browser extensions",
  vscode: "VS Code extensions",
} as const;

// Short store label for the /projects row meta.
export function storeLabel(ext: Extension): string {
  const d = ext.data;
  if (d.platform === "vscode") return d.marketplaceId ? "VS Code Marketplace" : "VS Code";
  return d.chromeId ? "Chrome Web Store" : "Chrome";
}

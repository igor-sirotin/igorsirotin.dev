import { getCollection, type CollectionEntry } from "astro:content";

export type Extension = CollectionEntry<"extensions">;

export async function getExtensions(): Promise<Extension[]> {
  return (await getCollection("extensions")).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

export const chromeStoreUrl = (id: string) => `https://chromewebstore.google.com/detail/${id}`;

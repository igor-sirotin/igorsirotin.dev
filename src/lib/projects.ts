import { getCollection, type CollectionEntry } from "astro:content";

export type WebApp = CollectionEntry<"projects"> & { data: { privacyUpdated: Date } };

// Web apps that have a privacy policy: a Markdown body and `privacyUpdated`.
export async function getAppsWithPolicy(): Promise<WebApp[]> {
  const projects = await getCollection("projects");
  for (const p of projects) {
    if (Boolean(p.body?.trim()) !== Boolean(p.data.privacyUpdated)) {
      throw new Error(`${p.id}: a policy text and privacyUpdated go together`);
    }
  }
  return projects
    .filter((p): p is WebApp => p.data.privacyUpdated !== undefined)
    .sort((a, b) => a.data.title.localeCompare(b.data.title));
}

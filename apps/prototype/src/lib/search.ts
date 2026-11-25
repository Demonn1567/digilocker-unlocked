import Fuse from "fuse.js";
import type { Bundle, CatalogueEntry, Doc } from "@/data/types";
import { bundles, catalogue, lockerSynonyms } from "@/data/catalogue";

export interface SearchResults {
  docs: Doc[];
  gettable: CatalogueEntry[];
  packs: Bundle[];
}

const packSynonyms: Record<string, string[]> = {
  placement: ["placement", "bgv", "background", "recruiter", "job", "offer", "hr", "प्लेसमेंट", "नौकरी"],
  admission: ["admission", "college", "verification", "प्रवेश", "दाखिला"],
  rental: ["rent", "rental", "pg", "landlord", "flat", "किराया"],
};

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\p{M}+\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function synonymHit(query: string, synonyms: string[]): boolean {
  for (const raw of synonyms) {
    const word = normalize(raw);
    if (word.length === 0) continue;
    if (query === word) return true;
    // "10th marksheet" contains "10th"; "lic" is a prefix of "licence".
    if (word.length >= 2 && (` ${query} `.includes(` ${word} `) || query.startsWith(`${word} `))) return true;
    if (query.length >= 3 && word.startsWith(query)) return true;
  }
  return false;
}

function docTerms(doc: Doc): string[] {
  return [doc.title.en, doc.title.hi, doc.shortTitle.en, doc.shortTitle.hi, doc.issuer, doc.issuerShort];
}

function synonymsForDoc(doc: Doc): string[] {
  return lockerSynonyms[doc.typeId] ?? [];
}

export function searchAll(rawQuery: string, docs: Doc[]): SearchResults {
  const query = normalize(rawQuery);
  if (query.length === 0) return { docs: [], gettable: [], packs: [] };

  const docHits = new Map<string, number>();
  for (const doc of docs) {
    if (synonymHit(query, synonymsForDoc(doc))) docHits.set(doc.id, 0);
  }
  const fuse = new Fuse(docs, {
    includeScore: true,
    threshold: 0.36,
    ignoreLocation: true,
    keys: [
      { name: "title.en", weight: 2 },
      { name: "title.hi", weight: 2 },
      { name: "shortTitle.en", weight: 1.5 },
      { name: "issuer", weight: 1 },
      { name: "issuerShort", weight: 1 },
    ],
  });
  for (const hit of fuse.search(query)) {
    const previous = docHits.get(hit.item.id);
    const score = 0.2 + (hit.score ?? 1);
    if (previous === undefined || score < previous) docHits.set(hit.item.id, score);
  }
  const rankedDocs = docs
    .filter(function wasHit(doc) {
      return docHits.has(doc.id);
    })
    .sort(function byScore(a, b) {
      return (docHits.get(a.id) ?? 1) - (docHits.get(b.id) ?? 1);
    });

  const ownedTypes = new Set(
    docs.map(function typeOf(doc) {
      return doc.typeId;
    }),
  );
  const gettable: CatalogueEntry[] = [];
  const catalogueFuse = new Fuse(catalogue, { threshold: 0.34, ignoreLocation: true, keys: ["title.en", "title.hi"] });
  const fuzzyTypes = new Set(
    catalogueFuse.search(query).map(function typeOf(hit) {
      return hit.item.typeId;
    }),
  );
  for (const entry of catalogue) {
    if (ownedTypes.has(entry.typeId)) continue;
    if (synonymHit(query, entry.synonyms) || fuzzyTypes.has(entry.typeId)) gettable.push(entry);
  }

  const packs = bundles.filter(function matchesPack(bundle) {
    return synonymHit(query, packSynonyms[bundle.id] ?? []) || normalize(bundle.name.en).includes(query) || bundle.name.hi.includes(query);
  });

  return { docs: rankedDocs, gettable, packs };
}

export const searchTerms = docTerms;

import { pricing_en } from "@/content/legal/pricing.en";
import { pricing_vi } from "@/content/legal/pricing.vi";
import { privacy_en } from "@/content/legal/privacy.en";
import { privacy_vi } from "@/content/legal/privacy.vi";
import { legalValues } from "@/content/legal/values";
import type { Locale } from "@/lib/i18n";
import { parseBlocks, plainText, splitFrontMatter, type Block } from "./markdown";

/** The pages the LEGAL-PAGES directive adds, by the site's shared slug (/vi/<key>, /en/<key>). */
export const legalKeys = ["pricing", "terms", "refund-policy", "privacy"] as const;
export type LegalKey = (typeof legalKeys)[number];

/**
 * The CEO's source texts. Terms and the Refund Policy have not been received yet (null): until they are,
 * /terms keeps its current page and /refund-policy does not exist.
 */
const sources: Record<LegalKey, Record<Locale, string> | null> = {
  pricing: { vi: pricing_vi, en: pricing_en },
  terms: null,
  "refund-policy": null,
  privacy: { vi: privacy_vi, en: privacy_en },
};

export function isLegalKey(key: string): key is LegalKey {
  return (legalKeys as readonly string[]).includes(key);
}

function fill(text: string, lang: Locale) {
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (token, name: string) => legalValues[lang][name] ?? token);
}

export type LegalDoc = {
  title: string;
  /** Effective date as written for the language, when the CEO has given it. */
  updated?: string;
  description: string;
  blocks: Block[];
};

/**
 * The page's text with its placeholders filled, or null when there is no source yet or a placeholder is still
 * unanswered: a page that would show "{{" is never published (directive §3).
 */
export function getLegalDoc(key: LegalKey, lang: Locale): LegalDoc | null {
  const source = sources[key]?.[lang];
  if (!source) return null;
  const { meta, body } = splitFrontMatter(source);
  const filled = fill(body, lang);
  if (filled.includes("{{")) return null;

  const blocks = parseBlocks(filled);
  const firstParagraph = blocks.find((block) => block.type === "p");
  const updated = fill(meta.updated ?? "", lang);
  return {
    title: meta.title ?? "",
    updated: updated && !updated.includes("{{") ? updated : undefined,
    description: firstParagraph?.type === "p" ? plainText(firstParagraph.lines.join(" ")) : "",
    blocks,
  };
}

/** Published in both languages, so links to it work everywhere. */
export function isLegalPageReady(key: LegalKey) {
  return getLegalDoc(key, "vi") !== null && getLegalDoc(key, "en") !== null;
}

/** ISO date for the sitemap's lastmod, from the Vietnamese effective date (dd/MM/yyyy). */
export function legalLastModified(key: LegalKey): string | undefined {
  const date = getLegalDoc(key, "vi")?.updated?.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return date ? `${date[3]}-${date[2]}-${date[1]}` : undefined;
}

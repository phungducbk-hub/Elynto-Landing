import { pricing_en } from "@/content/legal/pricing.en";
import { pricing_vi } from "@/content/legal/pricing.vi";
import { privacy_en } from "@/content/legal/privacy.en";
import { privacy_vi } from "@/content/legal/privacy.vi";
import { refund_en } from "@/content/legal/refund.en";
import { refund_vi } from "@/content/legal/refund.vi";
import { terms_en } from "@/content/legal/terms.en";
import { terms_vi } from "@/content/legal/terms.vi";
import { legalPageValues, legalValues } from "@/content/legal/values";
import type { Locale } from "@/lib/i18n";
import { parseBlocks, plainText, splitFrontMatter, type Block } from "./markdown";

/** The pages the LEGAL-PAGES directive adds, by the site's shared slug (/vi/<key>, /en/<key>). */
export const legalKeys = ["pricing", "terms", "refund-policy", "privacy"] as const;
export type LegalKey = (typeof legalKeys)[number];

/** The CEO's source texts (src/content/legal), one per page and language. */
const sources: Record<LegalKey, Record<Locale, string> | null> = {
  pricing: { vi: pricing_vi, en: pricing_en },
  terms: { vi: terms_vi, en: terms_en },
  "refund-policy": { vi: refund_vi, en: refund_en },
  privacy: { vi: privacy_vi, en: privacy_en },
};

export function isLegalKey(key: string): key is LegalKey {
  return (legalKeys as readonly string[]).includes(key);
}

/** Fills each placeholder with the page's own value if it has one (e.g. the Privacy Policy's date), else the shared one. */
function fill(text: string, lang: Locale, key: LegalKey) {
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (token, name: string) => legalPageValues[key]?.[lang]?.[name] ?? legalValues[lang][name] ?? token);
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
  const filled = fill(body, lang, key);
  if (filled.includes("{{")) return null;

  const blocks = parseBlocks(filled);
  const updated = fill(meta.updated ?? "", lang, key);
  // The meta description is the page's first paragraph, skipping a "**Last updated:** <date>" line.
  const intro = blocks
    .flatMap((block) => (block.type === "p" ? [plainText(block.lines.join(" "))] : []))
    .find((text) => !(updated && text.endsWith(updated) && text.length < updated.length + 30));
  const h1 = blocks.find((block) => block.type === "h1");
  return {
    // The text's own "# " heading; the front-matter title only if there is none.
    title: h1?.type === "h1" ? plainText(h1.text) : (meta.title ?? ""),
    updated: updated && !updated.includes("{{") ? updated : undefined,
    description: intro ? wholeSentences(intro, 200) : "",
    blocks,
  };
}

/** As many whole sentences of the text as fit in `max` characters (at least the first). */
function wholeSentences(text: string, max: number) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  let out = sentences[0];
  for (const sentence of sentences.slice(1)) {
    if (out.length + 1 + sentence.length > max) break;
    out += ` ${sentence}`;
  }
  return out;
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

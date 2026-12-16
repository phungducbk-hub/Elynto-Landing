import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalView, PricingView } from "@/components/legal/LegalView";
import { SubpageView } from "@/components/subpage/SubpageView";
import { isLocale } from "@/lib/i18n";
import { getLegalDoc, isLegalKey, isLegalPageReady } from "@/lib/legal/docs";
import { infoPageKeys, isInfoPage, type InfoPageKey } from "@/lib/pages";
import { subpageMetadata } from "@/lib/subpage-metadata";

type Params = { params: Promise<{ lang: string; page: string }> };

export const dynamicParams = false;

/** Pages that exist only once the CEO's text for them is complete (no unanswered placeholder). */
const newLegalPages: InfoPageKey[] = ["pricing", "refund-policy"];

/** Pages that now redirect elsewhere (next.config.ts): not built, so an address the redirect misses gets a 404. */
const movedPages: InfoPageKey[] = ["cancellation"];

export function generateStaticParams() {
  return infoPageKeys
    .filter((page) => !movedPages.includes(page))
    .filter((page) => !newLegalPages.includes(page) || isLegalPageReady(page as "pricing" | "refund-policy"))
    .map((page) => ({ page }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, page } = await params;
  if (!isLocale(lang) || !isInfoPage(page)) return {};
  const base = subpageMetadata(lang, page);
  const doc = isLegalKey(page) ? getLegalDoc(page, lang) : null;
  if (!doc) return base;
  const title = `${doc.title} - Elynto`;
  return {
    ...base,
    title,
    description: doc.description,
    openGraph: { ...base.openGraph, title, description: doc.description },
    twitter: { ...base.twitter, title, description: doc.description },
  };
}

export default async function InfoPage({ params }: Params) {
  const { lang, page } = await params;
  if (!isLocale(lang) || !isInfoPage(page)) notFound();

  // Pricing and the legal texts from the LEGAL-PAGES directive; Terms and Privacy keep their current page
  // until the CEO's text is complete.
  const doc = isLegalKey(page) ? getLegalDoc(page, lang) : null;
  if (doc) return page === "pricing" ? <PricingView lang={lang} doc={doc} /> : <LegalView lang={lang} pageKey={page as "terms" | "refund-policy" | "privacy"} doc={doc} />;
  if (newLegalPages.includes(page)) notFound();
  return <SubpageView lang={lang} pageKey={page} />;
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales } from "@/lib/i18n";
import { isLegalKey, isLegalPageReady, legalLastModified } from "@/lib/legal/docs";
import { allPageKeys, pagePath } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  // Pricing and the Refund Policy are listed once their text is published. Cancellation redirects to the Refund Policy
  // (next.config.ts), so its address is not listed.
  const keys = allPageKeys.filter((key) => key !== "cancellation" && (!(key === "pricing" || key === "refund-policy") || isLegalPageReady(key)));
  const paths = [{ path: "", lastModified: undefined as string | undefined }].concat(
    keys.map((key) => ({ path: `/${pagePath(key)}`, lastModified: isLegalKey(key) ? legalLastModified(key) : undefined })),
  );
  return paths.flatMap(({ path, lastModified }) => {
    const languages = Object.fromEntries(locales.map((locale) => [locale, `${siteConfig.url}/${locale}${path}`]));
    return locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: path ? 0.6 : 1,
      alternates: { languages },
    }));
  });
}

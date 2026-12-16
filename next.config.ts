import type { NextConfig } from "next";

/** The Vietnamese short routes from the LEGAL-PAGES directive; the pages themselves live at /vi/<slug>. */
const legalShortRoutes = {
  "/bang-gia": "/vi/pricing",
  "/dieu-khoan": "/vi/terms",
  "/chinh-sach-hoan-tien": "/vi/refund-policy",
  "/chinh-sach-bao-mat": "/vi/privacy",
};

/**
 * The old "Cancellation & refunds" page now leads to the Refund Policy (CEO decision, 16/12/2026), so the site has one
 * refund text. Every link to it (footer Legal column; Help Center, Contact and Cookies pages) follows this redirect.
 * The page is no longer built (src/app/[lang]/[page]/page.tsx) or listed in the sitemap.
 */
const movedPages = {
  "/:lang(vi|en)/cancellation": "/:lang/refund-policy",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return Object.entries({ ...legalShortRoutes, ...movedPages }).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;

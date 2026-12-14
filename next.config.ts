import type { NextConfig } from "next";

/** The Vietnamese short routes from the LEGAL-PAGES directive; the pages themselves live at /vi/<slug>. */
const legalShortRoutes = {
  "/bang-gia": "/vi/pricing",
  "/dieu-khoan": "/vi/terms",
  "/chinh-sach-hoan-tien": "/vi/refund-policy",
  "/chinh-sach-bao-mat": "/vi/privacy",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return Object.entries(legalShortRoutes).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;

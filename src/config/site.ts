function envOr(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/** The app's address. It was beta.elynto.io before; an env override with either root alone still gets its path. */
const APP_ORIGIN = "https://app.elynto.io";
const APP_ROOTS = [APP_ORIGIN, "https://beta.elynto.io"];

function authUrl(value: string | undefined, path: "/sign-up" | "/sign-in") {
  const url = new URL(envOr(value, `${APP_ORIGIN}${path}`));
  if (APP_ROOTS.includes(url.origin) && url.pathname === "/") url.pathname = path;
  return url.toString();
}

export const siteConfig = {
  name: "Elynto",
  /** Public URL of this landing page — used for canonical links, sitemap and Open Graph. */
  url: envOr(process.env.NEXT_PUBLIC_SITE_URL, "https://elynto.io").replace(/\/$/, ""),
  /** Brand vision line, kept in English in every language. Used in metadata, the social image and the footer. */
  vision: "The interface between you and your work",
  /**
   * The hero's shorter take on the vision, set on three lines with the subject cycling between
   * "you" and "your team".
   */
  heroVision: {
    lead: "The interface",
    bridge: "between",
    subjects: ["you", "your team"],
    tail: "and work",
  },
  /** Separate sign-up and sign-in routes, verified against the app source. */
  signupUrl: authUrl(process.env.NEXT_PUBLIC_SIGNUP_URL, "/sign-up"),
  loginUrl: authUrl(process.env.NEXT_PUBLIC_LOGIN_URL, "/sign-in"),
  /** Address selected by the owner; mailbox activation is required before release. */
  contactEmail: envOr(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "support@elynto.io"),
};

/**
 * Whether search engines may index the site.
 * Defaults to true only on Vercel production deployments; preview and local
 * builds are `noindex`. Force either way with SITE_INDEXABLE=true|false.
 */
export const isIndexable = process.env.SITE_INDEXABLE
  ? process.env.SITE_INDEXABLE === "true"
  : process.env.VERCEL_ENV === "production";

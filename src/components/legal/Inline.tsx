import type { ReactNode } from "react";

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

/** The directive's Vietnamese routes (next.config.ts redirects them to /vi pages). */
const VI_ROUTES = ["/bang-gia", "/dieu-khoan", "/chinh-sach-hoan-tien", "/chinh-sach-bao-mat"];

/** The language of the page a link opens, so a link into the other language is read in that language. */
function linkLang(href: string) {
  if (href === "/en" || href.startsWith("/en/")) return "en";
  if (href === "/vi" || href.startsWith("/vi/") || VI_ROUTES.includes(href)) return "vi";
  return undefined;
}

/** Renders the inline Markdown of the legal texts: **bold**, *italic*, `code` and [links](href). */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const token = match[0];
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    const key = `${at}`;
    if (token.startsWith("**")) {
      parts.push(
        <strong key={key} className="font-semibold text-ink">
          <Inline text={token.slice(2, -2)} />
        </strong>,
      );
    } else if (token.startsWith("`")) {
      parts.push(
        <code key={key} className="rounded bg-sunken px-1 py-0.5 font-mono text-[0.875em] text-ink">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const [, label, href] = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
      parts.push(
        <a key={key} href={href} lang={linkLang(href)} className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
          {label}
        </a>,
      );
    } else {
      parts.push(
        <em key={key}>
          <Inline text={token.slice(1, -1)} />
        </em>,
      );
    }
    last = at + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

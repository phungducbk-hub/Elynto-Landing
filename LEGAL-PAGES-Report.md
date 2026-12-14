# LEGAL-PAGES report: Terms, Refund Policy, Privacy Policy and Pricing on elynto.io

**Status (14/12/2026): partly done, preview only.**

| Page | State |
| --- | --- |
| Pricing (VI, EN) | Built from the CEO's files, live on the preview. |
| Privacy Policy (VI, EN) | Built and tested, **held back** until the placeholders are answered. Until then `/vi/privacy` and `/en/privacy` keep their current page. |
| Terms of Service, Refund Policy | **Not built: `terms.vi.md`, `terms.en.md`, `refund.vi.md` and `refund.en.md` were not received.** `/vi/terms` and `/en/terms` keep their current page; `/vi/refund-policy` and `/en/refund-policy` do not exist yet. |

No production deploy has been made. Production waits for the CEO's explicit OK.

## Routes

The site already serves every page under `/vi/...` and `/en/...`, and its language switch keeps the path. The new pages follow that scheme. The directive's Vietnamese routes redirect to them (307, so they can be changed later).

| Page | Vietnamese | English | Directive route (redirect) |
| --- | --- | --- | --- |
| Bảng giá / Pricing | `/vi/pricing` | `/en/pricing` | `/bang-gia` → `/vi/pricing` |
| Điều khoản sử dụng / Terms of Service | `/vi/terms` | `/en/terms` | `/dieu-khoan` → `/vi/terms` |
| Chính sách hoàn tiền / Refund Policy | `/vi/refund-policy` | `/en/refund-policy` | `/chinh-sach-hoan-tien` → `/vi/refund-policy` |
| Chính sách bảo mật / Privacy Policy | `/vi/privacy` | `/en/privacy` | `/chinh-sach-bao-mat` → `/vi/privacy` |

## Placeholders still needed from the CEO

Pages showing `{{` are never published. The site checks this automatically: a page whose text still has an unanswered placeholder keeps its current version, or does not exist.

| Placeholder | Needed for | Value |
| --- | --- | --- |
| `{{LEGAL_NAME}}` | Privacy (and presumably Terms, Refund) | waiting |
| `{{ADDRESS}}` | Privacy | waiting |
| `{{PHONE}}` | Privacy | waiting |
| `{{EFFECTIVE_DATE}}` | Privacy; Pricing's sitemap `lastmod` | waiting (dd/MM/yyyy in VI, d MMMM yyyy in EN) |
| `{{VN_REFUND_DAYS}}` | Refund Policy (file not received) | waiting; the CTO recommends 7 |
| `{{ZOHO_REGION}}` | Privacy, provider table | waiting |
| `{{LANDING_COOKIES}}` | Privacy §8 | filled by this session, see below |

All values go in one file: `src/content/legal/values.ts`.

## Cookie inventory for `{{LANDING_COOKIES}}`

What elynto.io sets today, checked in the code:
- **Cookie `elynto-lang`, 1 year:** the language the visitor chose.
- **Browser storage (localStorage):**
  - `elynto-lang`: a copy of the language choice;
  - `elynto-stats-consent`: the statistics choice;
  - `elynto-stats-optout`: set when the visitor turns statistics off.
- **Only after "Allow statistics":**
  - `elynto-vid`: a random browser ID, kept until cleared;
  - `elynto-visit`: expires after 30 minutes of inactivity;
  - `ely_attr`: the first campaign's `utm_*` tags, landing path and referring host, 30 days.
- **Cookie `elynto_stats`, 30 days:** only for the site owner signing in to the private `/stats` page.
- **Scripts and embeds:** no third-party scripts or embeds. Fonts are self-hosted; all scripts are the site's own.

The text put in for the placeholder (VI and EN) is in `src/content/legal/values.ts`. **Please review its wording before the Privacy Policy goes live.**

## Points found in the content (reported, not changed)

1. **Missing files:** terms and refund, both languages.
2. **Broken links until the Refund Policy exists:**
   - the pricing FAQ links to `/chinh-sach-hoan-tien` (VI) and `/en/refund-policy` (EN);
   - both lead to a page that does not exist yet;
   - the footer leaves "Chính sách hoàn tiền / Refund Policy" out until that page is published.
3. **`ely_attr` is not a cookie on elynto.io:**
   - Privacy §8 calls `ely_attr` "a first-party campaign cookie (30 days)";
   - on elynto.io it is stored in browser storage, not as a cookie, and only with statistics consent;
   - the app may set the cookie of that name. The `{{LANDING_COOKIES}}` bullet states the elynto.io facts.
4. **Upstash is missing from the provider table:**
   - elynto.io's consent-based visit statistics are stored in Upstash Redis (connected through Vercel);
   - Privacy §3 does not list Upstash. Decide whether to add it.
5. **"Only the cookies we need" vs optional statistics:** Privacy §8 opens with "We use only the cookies we need". elynto.io also has optional statistics, which run only with consent and use browser storage.
6. **Older pages that overlap the new texts are unchanged, because the rule allows no other change:**
   - "Hủy dịch vụ và hoàn tiền / Cancellation & refunds";
   - the Help Center FAQ about payment terms;
   - the footer's Legal column labels "Quyền riêng tư / Privacy", which link to the page that becomes "Chính sách bảo mật / Privacy Policy".
   - Suggestion: once the Refund Policy is live, redirect the Cancellation page to it.
7. **No em or en dash** appears in the four files received. No typos found.

## Files changed

- **New page content (verbatim copies of the CEO's files):** `src/content/legal/pricing.{vi,en}.ts`, `src/content/legal/privacy.{vi,en}.ts`.
- **Placeholder values:** `src/content/legal/values.ts`.
- **Small built-in Markdown reader** (no new dependency): `src/lib/legal/markdown.ts`. Placeholder filling and the "never publish `{{`" check: `src/lib/legal/docs.ts`.
- **Pages, using the site's existing header, footer, title band, table and button styles:** `src/components/legal/LegalView.tsx`, `src/components/legal/Inline.tsx`.
- **Route:** `src/app/[lang]/[page]/page.tsx` (new pages, titles and meta descriptions in each language).
- **Sitemap:** `src/app/sitemap.ts` (new pages, with `lastmod` once the effective date is known).
- **Redirects:** `next.config.ts`.
- **Header:** `src/components/layout/SiteHeader.tsx`, one more nav link "Bảng giá / Pricing" in the existing style.
- **Footer:** `src/components/layout/SiteFooter.tsx`.
  - The bottom legal line now reads "Bảng giá · Điều khoản · (Chính sách hoàn tiền) · Chính sách bảo mật".
  - support@elynto.io was already in the footer.
- **Names and labels:** `src/content/{vi,en}.ts`, `src/content/types.ts`, `src/content/pages/{vi,en,legal}.ts`, `src/lib/pages.ts`.
- **Tests:** `tests/legal.spec.ts` (new); `tests/unit/legal.test.cjs` (new); `tests/unit/footer.test.cjs` (updated; it asserted there was no pricing page).

No new dependency, tracking, analytics or cookie.

## Checks

| Check | Result |
| --- | --- |
| Rendering at 1440 and 390 | Pricing (VI, EN) and Privacy (VI, EN, checked with sample values that were not committed) render in the site's style with no horizontal scroll. Wide tables scroll inside their frame on mobile. On small screens the plan table becomes one card per plan. |
| Home page, before and after | Pixel comparison at 1440 and 390, both languages. The only changes are the header's new "Bảng giá / Pricing" link and the footer's legal line. The other differing pixels are the hero's moving particle background; they also differ between two screenshots of the unchanged page. |
| Links | Header and footer links resolve in both languages. Redirects and in-page links work, except the Refund Policy (see point 2). The `paddle.net` and Paddle buyer-terms links named in the directive are not in the four files received; they will be checked with the Terms and Refund files. |
| No `{{`, no em/en dash | Automated test on every published page and on the source texts. |
| Pricing numbers | Unit test: the table shown equals the file's table, cell for cell. |
| Accessibility | axe: no serious or critical issue on both pricing pages. |
| Lighthouse, pricing | VI mobile: Performance 91, Accessibility 100. EN mobile: 93 / 100. Desktop: 100 / 100. SEO shows 66 only because preview builds are deliberately `noindex`. |
| Test suites | 129 end-to-end tests and 26 unit tests pass. |
| HTTPS | Served by Vercel on every route; check on the preview link. |

## Next steps

1. **CEO:** send terms and refund files (VI and EN) and the six placeholder values; review the `{{LANDING_COOKIES}}` wording and points 3 to 6.
2. **This session:** fill the values, build Terms and Refund the same way, re-run every check, send a new preview.
3. **CEO:** give an explicit OK, then deploy to production.

# LEGAL-PAGES report: Terms, Refund Policy, Privacy Policy and Pricing on elynto.io

**Status (17/12/2026): released, including the `ely_intent` update.** The CEO approved the preview of commit d4cc1be for production on 16/12/2026. As agreed, the only change after that preview was the effective date, set to the release day (16/12/2026); the branch was then merged into main and deployed to production, and the live pages were checked. Since then, the Privacy Policy has a new `ely_intent` bullet in §8 (see "Update of 16/12/2026 evening"). The CEO approved the preview of that update (commit ac8eba2), and it went to production unchanged on 17/12/2026; the live Privacy pages were checked. On 17/12/2026 the CEO chose to date the Privacy Policy 17/12/2026, its own date, while the other pages keep 16/12/2026. The CEO approved that preview (commit c3b6509), and it went to production unchanged on 17/12/2026; the live dates and sitemap were checked.

| Page | State |
| --- | --- |
| Pricing (VI, EN) | Built from the CEO's files. |
| Terms of Service (VI, EN) | Built from the CEO's files. Replaces the old Terms page at the same address. |
| Refund Policy (VI, EN) | Built from the CEO's files. New page. |
| Privacy Policy (VI, EN) | Built from the CEO's files. Replaces the old Privacy page at the same address. Updated with the `ely_intent` bullet (live 17/12/2026). |

## Update of 16/12/2026 evening: `ely_intent` cookie in Privacy §8

- **CTO 22:20:** card payment through Paddle for Vietnamese customers. **CTO 22:55:** withdrawn; the files are back to "orders in USD through Paddle", and the only new line kept is the `ely_intent` cookie in Privacy §8. Nothing had been changed for the 22:20 message, so there was nothing to put back.
- **Files compared:** the new `privacy.vi.md`, `privacy.en.md`, `pricing.vi.md`, `pricing.en.md` and the directive were compared with the 14/12 files. The pricing files and the directive are identical. Each privacy file differs only by one added bullet in §8:
  - EN: "**A first-party plan-choice cookie** (`ely_intent`, up to 24 hours), which remembers the plan, billing interval and currency you picked on the Pricing page, so the app opens with that choice when you create a workspace. It holds no name, e-mail or payment details and is deleted as soon as it is used."
  - VI: "**Cookie lựa chọn gói của chính Elynto** (`ely_intent`, tối đa 24 giờ) ghi gói, kỳ hạn và loại tiền bạn chọn trên trang Bảng giá, để mở đúng lựa chọn đó khi bạn tạo workspace. Cookie không chứa tên, email hay thông tin thanh toán và bị xóa ngay sau khi dùng."
- `terms` and `refund` were not sent again. Per the CTO they are unchanged, so the published texts (orders in USD through Paddle) stay as they are.
- **Done:** both privacy pages now show the new files word for word (the site's copies are byte-identical to them). No layout change: the bullet uses the list style of the other §8 bullets.
- **Before/after:** Privacy §8 in VI and EN on desktop 1440 and in VI on mobile 390, before (production) and after (new preview). No horizontal scroll at either width.
- **Checks:** 164 end-to-end tests pass and 2 are skipped by design; 30 unit tests pass; lint and typecheck as before. The test now also checks that both Privacy pages name `ely_intent`.
- **For the CEO (reported, not changed):**
  - **`ely_intent` is not set by elynto.io.** The website's Pricing page has one trial button per plan, but every button opens the same sign-up page and passes no plan, interval or currency. So on elynto.io nothing writes `ely_intent`. If the app sets it (for example on its own pricing or checkout page), the text is right as it stands. If the website is meant to set it, that is a new cookie and a change to the trial buttons, which the directive does not allow without a CEO decision.
  - **Date at the top of the Privacy Policy.** It showed 16/12/2026, the effective date shared by all 8 pages, while the update went live on 17/12/2026 (Vietnam time), exactly as in the approved preview. Privacy §10 says "The date at the top shows the latest version".
- **Decided 17/12/2026 (CEO), live 17/12/2026: the Privacy Policy gets its own date, 17/12/2026.**
  - Both Privacy pages now say "Cập nhật lần cuối: 17/12/2026" / "Last updated: 17 December 2026", and the sitemap gives them `lastmod` 2026-12-17.
  - Pricing, Terms and Refund keep 16/12/2026 (sitemap 2026-12-16). A pixel comparison shows the Terms page unchanged.
  - How: `legalPageValues` in `src/content/legal/values.ts` holds values for one page; `src/lib/legal/docs.ts` uses them before the shared ones. Only the Privacy Policy's date is there, and a unit test checks that each page's two dates are the same real day.
  - Before/after: the top of the Privacy page in VI and EN on desktop 1440, and in VI on mobile 390.

## Routes

The site already serves every page under `/vi/...` and `/en/...`, and its language switch keeps the path, so the new pages follow that scheme. The directive's Vietnamese routes redirect to them (307, so they can still be changed). The Vietnamese texts link with those short routes, exactly as written.

| Page | Vietnamese | English | Directive route (redirect) |
| --- | --- | --- | --- |
| Bảng giá / Pricing | `/vi/pricing` | `/en/pricing` | `/bang-gia` → `/vi/pricing` |
| Điều khoản sử dụng / Terms of Service | `/vi/terms` | `/en/terms` | `/dieu-khoan` → `/vi/terms` |
| Chính sách hoàn tiền / Refund Policy | `/vi/refund-policy` | `/en/refund-policy` | `/chinh-sach-hoan-tien` → `/vi/refund-policy` |
| Chính sách bảo mật / Privacy Policy | `/vi/privacy` | `/en/privacy` | `/chinh-sach-bao-mat` → `/vi/privacy` |

The old "Hủy dịch vụ và hoàn tiền / Cancellation & refunds" page now leads to the Refund Policy (CEO decision, 16/12/2026):
- `/vi/cancellation` → `/vi/refund-policy` and `/en/cancellation` → `/en/refund-policy`, as a 307 redirect that keeps the query, e.g. `utm_*`.
- The footer's Legal column now names the Refund Policy in its place, "Chính sách hoàn tiền / Refund Policy", and links it directly (CEO decision, 16/12/2026).
- The other links to the old page land on the Refund Policy through the redirect: the Help Center, the Contact page's "Thanh toán và hủy dịch vụ / Billing and cancellation" section and a card on the Cookies page.
- The old page is no longer built, so an address that slips past the redirect gets a 404 rather than the old text.
- `/vi|en/cancellation` is no longer listed in the sitemap.

## Placeholder values used

All values are in one file, `src/content/legal/values.ts`. A page whose text would still show `{{` is never published; this is checked automatically.

| Placeholder | VI | EN | Note |
| --- | --- | --- | --- |
| `{{LEGAL_NAME}}` | Phùng Xuân Đức | Phùng Xuân Đức | As given. |
| `{{ADDRESS}}` | Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam | Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam | As on the registration papers, with "Đông Viên" capitalised and the country added (CEO, 16/12/2026). See point A2. |
| `{{PHONE}}` | +84949908456 | +84949908456 | As given. |
| `{{EFFECTIVE_DATE}}` | 16/12/2026 (Privacy: 17/12/2026) | 16 December 2026 (Privacy: 17 December 2026) | The production release day (CEO, 16/12/2026), in the directive's formats. The Privacy Policy has its own date, the day its update went live (CEO, 17/12/2026). See point C5. |
| `{{VN_REFUND_DAYS}}` | 7 | 7 | The texts already say "ngày" / "days". |
| `{{ZOHO_REGION}}` | Hoa Kỳ | United States | Named like the other US rows of the same table (Clerk, OpenAI). |
| `{{LANDING_COOKIES}}` | see below | see below | Written by the developer; the corrected text was approved by the CEO on 16/12/2026. |

## Cookie inventory and the `{{LANDING_COOKIES}}` text (approved 16/12/2026)

What elynto.io sets today, checked in the code and in a browser:
- **Cookie `elynto-lang`, 1 year:** the language the visitor chose.
- **Browser storage (localStorage):**
  - `elynto-lang`: a copy of the language choice;
  - `elynto-stats-consent`: the statistics choice;
  - `elynto-stats-optout`: written when the visitor refuses statistics, removed when they allow them.
- **Only after "Allow statistics":**
  - `elynto-vid`: a random browser ID, kept until cleared;
  - `elynto-visit`: the current visit; a new visit starts after 30 minutes without activity;
  - `ely_attr`: written only for a visit from a link with `utm_*` tags. It keeps the first such visit's tags, landing page and referring domain for 30 days.
- **Cookie `elynto_stats`, 30 days:** only for the site owner signing in to the private `/stats` page.
- **Scripts and embeds:** no third-party scripts or embeds. Fonts are self-hosted.

The review found three problems in the text the CEO first approved. They were corrected, and the CEO approved the corrected text on 16/12/2026:
- it left out `elynto-stats-optout`;
- it described `ely_attr` as holding only the campaign tags;
- it described `elynto-visit` loosely.

An automated test checks that every cookie and storage key a visitor's browser gets (statistics on and off, language switch) is named on both Privacy pages. `elynto_stats`, which only the owner's `/stats` sign-in sets, is named but not exercised by that test.

The bullet as now published in Privacy §8:
- **EN:** "**On elynto.io:** the `elynto-lang` cookie (1 year) remembers the language you chose. Browser storage keeps `elynto-lang` (a copy of that choice), `elynto-stats-consent` (your statistics choice) and, if you refuse statistics, `elynto-stats-optout` (records the refusal until you change it). Only if you allow statistics: `elynto-vid` (a random browser ID, until you clear it), `elynto-visit` (the current visit; a new one starts after 30 minutes without activity) and `ely_attr` (the campaign tags, first page and referring domain of your first visit from a campaign link, 30 days). The website loads no third-party scripts or embeds. The `elynto_stats` cookie (30 days) is used only when the site owner signs in to the internal statistics page."
- **VI:** "**Trên elynto.io:** cookie `elynto-lang` (1 năm) ghi nhớ ngôn ngữ bạn chọn. Bộ nhớ trình duyệt lưu `elynto-lang` (bản sao lựa chọn ngôn ngữ), `elynto-stats-consent` (lựa chọn của bạn về thống kê) và, nếu bạn từ chối thống kê, `elynto-stats-optout` (ghi nhận việc từ chối, đến khi bạn đổi lựa chọn). Chỉ khi bạn cho phép thống kê: `elynto-vid` (mã trình duyệt ngẫu nhiên, đến khi bạn xóa), `elynto-visit` (lượt truy cập hiện tại; lượt mới bắt đầu sau 30 phút không hoạt động) và `ely_attr` (thẻ chiến dịch, trang đến đầu tiên và tên miền trang giới thiệu của lần đầu bạn đến từ một liên kết chiến dịch, 30 ngày). Website không tải script hay nội dung nhúng của bên thứ ba. Cookie `elynto_stats` (30 ngày) chỉ dùng khi chủ website đăng nhập trang thống kê nội bộ."

## How the texts are shown

Every word of the 8 texts below their front matter is shown as written, in the same order. An automated word-by-word comparison of the live pages against the files confirms this. The front matter (`title`, `slug`, `updated`, and pricing's `note_for_builder`) is not shown. Its `updated` date feeds the sitemap; the Pricing pages show no date because their texts have none. The only other differences are these presentation choices:

1. **Pricing builder notes:**
   - "Button on each plan: …" / "Nút ở mỗi gói: …" is an instruction, so it is not shown as text. Its bold words ("Start free 14-day trial" / "Dùng thử miễn phí 14 ngày") are the label of the trial button under each plan. The buttons go to the existing sign-up page and keep the `utm_*` parameters, as the note asks (tested).
   - "Note under the table: " / "Dòng ghi chú dưới bảng: " is removed. The rest of the note is shown in small italics under the table.
2. **Pricing table:** shown as a table on wide screens and as one card per plan on phones, with the same rows and values.
3. **"Last updated" line:**
   - same words, in the small size and colour of the site's other "Last updated" lines;
   - the label keeps the text's bold;
   - the line stays where the text puts it, under the title.
4. **Footer line:**
   - The directive writes it as "Bảng giá · Điều khoản · Chính sách hoàn tiền · Chính sách bảo mật". It follows the footer's existing link style, with spacing between links instead of a "·".
   - This bottom row already had Terms and Privacy links, labelled "Điều khoản sử dụng / Terms of service" and "Quyền riêng tư / Privacy". They now use the directive's labels.
   - support@elynto.io was already in the footer, under the logo.
   - The footer's Legal column showed "Hủy dịch vụ và hoàn tiền / Cancellation & refunds" for the old page. It now shows "Chính sách hoàn tiền / Refund Policy" and opens the Refund Policy directly (CEO decision, 16/12/2026). The label is changed in the footer only; other pages still use the old name (see point A1).
5. **Header:** the existing nav gets one more link, "Bảng giá" / "Pricing", in the same style (also in the mobile menu).

No typos found in the 8 files. No em or en dash.

## Points for the CEO (reported, not changed)

The developer may not change the CEO's words or the existing pages, so these need a decision. They are ordered by risk for the Paddle review.

### A. Before submitting the domain to Paddle

1. **Done: one refund document.** The old "Hủy dịch vụ và hoàn tiền / Cancellation & refunds" page now redirects to the Refund Policy, and the footer's Legal column names and links the Refund Policy in its place (CEO decisions, 16/12/2026; see Routes). What still describes the old page, which the developer may not change without an OK:
   - The Help Center and the Contact page's "Thanh toán và hủy dịch vụ / Billing and cancellation" section link to it with its old name, "Hủy dịch vụ và hoàn tiền / Cancellation & refunds".
   - The FAQ answer still says "Trang Hủy dịch vụ & hoàn tiền hướng dẫn gửi yêu cầu và xử lý vấn đề thanh toán" / "The Cancellation & refunds page explains how to submit a request or raise a billing issue", but that page no longer exists.
   - The Cookies page card still describes it as "Cách yêu cầu hủy, phản ánh vấn đề thanh toán và trao đổi về xử lý dữ liệu của bạn" / "How to request cancellation, raise a billing issue and ask about the handling of your data".
   - The old page's how-to-cancel steps (email subject "Yêu cầu hủy dịch vụ") are gone. Cancelling is now covered only by Terms §4 and the Pricing FAQ ("Hủy gia hạn … trong Cài đặt › Thanh toán").
   - If wanted: use the name "Chính sách hoàn tiền / Refund Policy" in those links too, and update the FAQ answer and the Cookies card.
2. **Done: address.** Now "Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam" in both languages (CEO, 16/12/2026). Please make sure it matches, character for character, what is entered in Paddle.
3. **Legal identity.**
   - Check that "Phùng Xuân Đức" matches the Paddle seller account exactly.
   - No tax code (MST) or business registration number appears anywhere. Vietnamese e-commerce rules may expect one, and possibly a Ministry of Industry and Trade notice; check with an adviser.
4. **Privacy §8 and §2 versus how the website works.**
   - §8 starts "We use only the cookies we need", then lists statistics that run only with consent.
   - It calls `ely_attr` "A first-party campaign cookie (`ely_attr`, 30 days)". On elynto.io it is browser storage, and only with consent; the cookie of that name belongs to the app.
   - §2 gives "legitimate interest" as the basis for usage data and marketing source. On elynto.io both run only on consent. Vietnam's personal data law relies mainly on consent; check with an adviser.
   - The `ely_intent` bullet (added 16/12/2026) describes a choice made "on the Pricing page"; elynto.io's Pricing page does not set it (see "Update of 16/12/2026 evening").
5. **Missing website facts in Privacy.**
   - Upstash (Redis) is not in the provider table. It stores the website statistics once connected to the project, which the CEO said was done.
   - The statistics retention (up to 400 days, also stated on the still-live Cookies page) is not given, while §5 says logs are kept "normally no longer than 12 months".
   - The visitor's country, taken from the IP via Vercel, is not mentioned.
   - Either add these, or approve setting `STATS_RETENTION_DAYS=365` on Vercel, so the 12-month statement holds.
6. **`beta.elynto.io`.** The trial buttons and the app are on a "beta" host. Paddle expects a product that is live and on sale, so be ready to explain this, or move to `app.elynto.io` before submitting.

### B. Consistency between the texts

1. **"Your data stays available" vs deletion periods.**
   - Pricing, Terms §4 and Refund say the data stays available in read-only mode.
   - Privacy §5 deletes files after 90 days or 12 months, and workspaces after 12 or 24 months.
   - Terms never mentions these periods.
2. **Automatic renewal with VND bank transfer.**
   - Terms says plans "tự gia hạn" / "renew automatically".
   - A VietQR transfer must be made each time, so a VND plan cannot renew by itself.
   - The 7-day grace period and the Pricing FAQ's "Hủy gia hạn" (EN "Turn off renewal") read ambiguously for VND.
3. **VND refund rules.**
   - The 7-day window covers only the first payment of a new plan.
   - Bullet 3 then refers to "the refund window above" for renewals, seats and credit packs, which bullet 1 does not cover. "Cancelling" a credit pack is unclear.
   - "New paid plan" is undefined (upgrade? re-subscribing?).
   - USD gets 30 days on any payment. VND customers who prepay 6 or 12 months get 7 days and no pro-rata refund; check against consumer-protection law.
4. **Founding price.**
   - Pricing says "30 workspace đầu tiên"; Terms says "30 paying workspaces … may get".
   - Neither says which billing interval it applies to or the price after 12 months.
   - EN Terms mentions it; EN Pricing does not.
   - VND also has a 6-month interval and seat discounts (5% from 10 seats, 10% from 25) that the USD page neither offers nor mentions.
5. **AI processing.**
   - Privacy's "AI requests" row covers only what you type or say.
   - The Security page says Elynto "may send the request and the relevant task, project or conversation context to the model provider".
   - Meeting summaries presumably send meeting content too.
   - Terms §7 mentions "transcriptions", but Privacy names OpenAI only for voice commands.
   - "We do not use your content to train AI models" depends on the providers' API terms (DeepSeek, OpenAI). Please confirm.
6. **Liability cap (EN only).**
   - EN says "the amount you paid us"; USD customers pay Paddle, so this could be read as zero. Suggested: "paid for the Service (directly or through Paddle)".
   - The VI text already says "đã trả cho Dịch vụ".
   - Neither text names a court.
7. **Tax and receipts.**
   - EN says prices exclude taxes; VND pages say nothing about VAT (Vietnamese rules generally expect listed prices to include tax).
   - Terms promises a "biên nhận" (receipt); Privacy speaks of "hóa đơn" (invoices).

### C. Low priority

1. **Yearly totals:** yearly prices are monthly equivalents per seat; the amount charged per year ($144, …) never appears. Paddle compares the site with its catalogue.
2. **Pricing FAQ:** "Our database is in Singapore" is true, but other providers process data elsewhere (Privacy §3).
3. **Privacy email subject:** Privacy says subject "Privacy" / tiêu đề "Bảo mật"; the Contact page says "Privacy request" / "Yêu cầu quyền riêng tư". "Bảo mật" also means security.
4. **Duplicate footer labels:**
   - the Legal column keeps "Điều khoản sử dụng" and "Quyền riêng tư" (its third link, "Chính sách hoàn tiền", now matches the bottom line);
   - the new bottom line says "Điều khoản" and "Chính sách bảo mật" for the same pages;
   - the home FAQ says "Chính sách quyền riêng tư";
   - renaming them would change existing labels.
5. **Effective date:** it is the production release day (CEO, 16/12/2026). It was set to 16/12/2026 on the release day. Both lines of `EFFECTIVE_DATE` in `src/content/legal/values.ts` hold it; the pages, the sitemap `lastmod` and the tests all follow from it, and a unit test checks that the two languages give the same real day. The Privacy Policy has its own date in `legalPageValues` (17/12/2026, CEO decision of 17/12/2026); when a page's text changes later, its own date goes there.
6. **Phone number:** shown as given; "+84 949 908 456" would be easier to read. It is a mobile number, published in 3 documents (6 pages).
7. **EU/UK:** for EU/UK buyers, no EU/UK representative and no transfer safeguards for China (DeepSeek) and the US are named. Low risk for Paddle.
8. **Spelling style:** the texts use British spelling ("e-mail", "organisation") while the rest of the site uses "email", "organization".

## Files changed (vs main)

- **Page texts, verbatim copies of the CEO's 8 files:** `src/content/legal/{pricing,terms,refund,privacy}.{vi,en}.ts`.
- **Placeholder values:** `src/content/legal/values.ts`.
- **Small built-in Markdown reader** (no new dependency): `src/lib/legal/markdown.ts`.
- **Placeholder filling, the "never publish `{{`" rule, titles and descriptions:** `src/lib/legal/docs.ts`.
- **Pages:** `src/components/legal/LegalView.tsx`, `src/components/legal/Inline.tsx`. They use the site's existing header, footer, title band, button and table styles.
- **Route:** `src/app/[lang]/[page]/page.tsx` (each page's `<title>` and meta description come from its text; the redirected Cancellation page is no longer built).
- **Sitemap:** `src/app/sitemap.ts`, with `lastmod` from the effective date (2026-12-16) and without the redirected Cancellation page.
- **Redirects:** `next.config.ts` (the directive's Vietnamese routes, and the old Cancellation page → Refund Policy).
- **Header:** `src/components/layout/SiteHeader.tsx`, adding "Bảng giá / Pricing".
- **Footer:** `src/components/layout/SiteFooter.tsx`, with the bottom line "Bảng giá · Điều khoản · Chính sách hoàn tiền · Chính sách bảo mật" (shown as spaced links), and the Legal column's old Cancellation link replaced by "Chính sách hoàn tiền / Refund Policy".
- **Labels:** `src/content/{vi,en}.ts`, `src/content/types.ts`, `src/content/pages/{vi,en,legal}.ts`, `src/lib/pages.ts`.
- **Tests:**
  - new: `tests/legal.spec.ts`, `tests/unit/legal.test.cjs`;
  - updated: `tests/unit/footer.test.cjs` (it asserted there was no pricing page);
  - updated: `tests/landing.spec.ts` (the Privacy page now has the CEO's title).

No new dependency, tracking, analytics, cookie or third-party script.

The trial buttons carry the same consent-gated click tracking as the site's other sign-up buttons. It is the existing first-party statistics, with location "pricing", and nothing runs without consent.

## Checks

These checks ran on a local production build of the branch, because the preview link cannot be opened from the build machine. They were run again on the release commit, with the release-day effective date.

| Check | Result |
| --- | --- |
| 8 pages at 1440 and 390 | No horizontal scroll. Wide tables scroll inside their own frame on phones. On phones the plan table becomes one card per plan. Screenshots: see the files sent with the preview. |
| Existing pages, before and after | Pixel comparison of the home page (VI, EN, 1440 and 390) against main. The only changes are the header's new "Bảng giá / Pricing" link and the footer's bottom line, which wraps to 2 lines on Vietnamese phones. The other differing pixels are the hero's moving particle background, which also differs between two screenshots of the unchanged page. |
| Word for word | Live pages compared with the 8 files, word by word (see "How the texts are shown"). The TS copies are byte-identical to the files. |
| Pricing numbers | All 234 table cells (pricing and privacy tables, both languages) equal the files. A unit test checks the pricing tables cell by cell. |
| Links | Every internal link (header, footer, in-page, cross-links, the 4 directive routes, the redirected Cancellation page) returns 200 after its redirect: 55 different links across the 38 pages of the sitemap. `https://paddle.net` and `https://www.paddle.com/legal/checkout-buyer-terms` are exactly as written. They could not be opened from the build machine (network policy), so please click them once on the preview. |
| No `{{`, no em/en dash | Checked on all 8 pages (HTML and text) and in the sources, by automated tests. |
| Titles, descriptions, sitemap | Each page has its own `<title>` ("Điều khoản sử dụng - Elynto", …) and a meta description from its first paragraph. The sitemap lists all 8 with `lastmod` from each page's date: 2026-12-17 for Privacy, 2026-12-16 for the others. |
| UTM forwarding | `/en/pricing?utm_source=…&utm_campaign=…` → trial button opens `https://beta.elynto.io/sign-up?utm_source=…&utm_campaign=…`. |
| Accessibility | axe: no violation of any level on all 8 pages, desktop and mobile. Keyboard: the contents list fits the screen and scrolls inside itself, with each focused item's whole focus ring visible (tested item by item). Links into the other language are marked with their language. As on the site's existing pages, an in-text link or a tall table can scroll partly under the sticky header when reached with the keyboard. |
| Lighthouse, pricing | Mobile: Performance 91 (VI) / 93 (EN), Accessibility 100. Desktop: 100 / 100. Best Practices 100. SEO shows 66 only because preview builds are deliberately `noindex`. |
| Test suites | 166 end-to-end tests (desktop 1440 and mobile Pixel 7): 164 pass and 2 are skipped by design (each runs on one screen size only). 30 unit tests pass. Lint and typecheck are clean, apart from 2 warnings already on main. One full run on 16/12 had a timing failure in the home page's demo test, which these changes do not touch. It then passed 20 times out of 20 on its own and in a full re-run. On 17/12, with the Privacy date change, the same test failed once more in a full run and once in 20 runs on its own, then passed 12 times out of 12. It is a timing-sensitive test of the home page demo, which none of the legal-page changes touch. |
| HTTPS | Served by Vercel over HTTPS. The preview link could not be opened from the build machine, so please confirm when opening it. |

### Independent review

Before the preview was sent, 4 independent reviewers checked the build: word-for-word fidelity, the directive's rules, links and layout, and content consistency. 4 skeptics then tried to refute each finding. A second pair then checked the fixes and this report. Fixed as a result:
- the cookie text (see above);
- the contents list running past the screen on 13-inch laptops, then the clipped focus ring inside it;
- a duplicate landmark in the pricing table;
- the "Legal" crumb on the Pricing page;
- the language of cross-language links;
- the "Last updated" line style;
- the page title, now taken from the text's own heading;
- the trial buttons, which no longer send a per-plan tracking property;
- several statements in this report.

The rest is listed above for the CEO.

## Next steps

1. **CEO:** say whether to use the name "Chính sách hoàn tiền / Refund Policy" in the Help Center and Contact links too, and to update the FAQ answer and the Cookies card (A1).
2. **CEO:** decide A3 to A6 before the domain is submitted to Paddle; review B before the Paddle submission.
3. **Done (16/12/2026):** the CEO approved the preview; the effective date was set to the release day, the tests were run again, and the change was merged into main for production.

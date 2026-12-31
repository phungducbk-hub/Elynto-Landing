import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { siteConfig } from "@/config/site";
import { legalPageValues, legalValues } from "@/content/legal/values";

const pricing = {
  vi: { title: "Bảng giá - Elynto", h1: "Bảng giá", button: "Dùng thử miễn phí 14 ngày", prices: ["199.000 ₫", "149.000 ₫", "259.000 ₫", "129.000 ₫", "449.000 ₫"], footer: ["Bảng giá", "Điều khoản", "Chính sách hoàn tiền", "Chính sách bảo mật"], header: "Bảng giá" },
  en: { title: "Pricing - Elynto", h1: "Pricing", button: "Start free 14-day trial", prices: ["$15", "$12", "$20", "$10", "$16", "$6", "$19"], footer: ["Pricing", "Terms", "Refund Policy", "Privacy"], header: "Pricing" },
} as const;

// The effective date is the production release day (CEO 16/12/2026), so the tests read it from the values file. The
// Privacy Policy has its own date, the day its ely_intent update went live (CEO 17/12/2026).
const effective = { vi: legalValues.vi.EFFECTIVE_DATE!, en: legalValues.en.EFFECTIVE_DATE! };
const privacyDate = { vi: legalPageValues.privacy!.vi.EFFECTIVE_DATE, en: legalPageValues.privacy!.en.EFFECTIVE_DATE };
const isoDate = (vi: string) => vi.split("/").reverse().join("-");
const address = "Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam";

const legal = {
  vi: [
    { path: "/vi/terms", title: "Điều khoản sử dụng - Elynto", h1: "Điều khoản sử dụng", sections: 14, text: ["Phùng Xuân Đức", address, "+84949908456", effective.vi] },
    { path: "/vi/refund-policy", title: "Chính sách hoàn tiền - Elynto", h1: "Chính sách hoàn tiền", sections: 4, text: ["Trong vòng 7 ngày kể từ lần thanh toán đầu tiên", "+84949908456", effective.vi] },
    { path: "/vi/privacy", title: "Chính sách bảo mật - Elynto", h1: "Chính sách bảo mật", sections: 11, text: ["Phùng Xuân Đức", "Hoa Kỳ", "elynto-stats-consent", "ely_intent", privacyDate.vi] },
  ],
  en: [
    { path: "/en/terms", title: "Terms of Service - Elynto", h1: "Terms of Service", sections: 14, text: ["Phùng Xuân Đức", address, "+84949908456", effective.en] },
    { path: "/en/refund-policy", title: "Refund Policy - Elynto", h1: "Refund Policy", sections: 4, text: ["Within 7 days of the first payment", "+84949908456", effective.en] },
    { path: "/en/privacy", title: "Privacy Policy - Elynto", h1: "Privacy Policy", sections: 11, text: ["Phùng Xuân Đức", "United States", "elynto-stats-consent", "ely_intent", privacyDate.en] },
  ],
} as const;

const planLinks = ["SOLO", "TEAM", "BUSINESS"].map((plan) => `${siteConfig.signupUrl}?plan=${plan}&interval=12`);

const fetchText = async (path: string) => (await fetch(new URL(path, `http://localhost:${process.env.PORT ?? 3100}`))).text();

const allPages = ["/vi/pricing", "/en/pricing", ...legal.vi.map((p) => p.path), ...legal.en.map((p) => p.path)];

test.describe("legal pages and pricing", () => {
  for (const lang of ["vi", "en"] as const) {
    const t = pricing[lang];

    test(`/${lang}/pricing shows the plans with a trial button each`, async ({ page }) => {
      await page.goto(`/${lang}/pricing`);
      await expect(page).toHaveTitle(t.title);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(t.h1);
      for (const price of t.prices) await expect(page.locator("main")).toContainText(price);
      const buttons = page.locator("main").getByRole("link", { name: t.button });
      await expect(buttons.filter({ visible: true })).toHaveCount(3);
      // Each button carries its plan (LANDING-3 d); the table and the cards are both in the page, one of them hidden.
      expect(await buttons.filter({ visible: true }).evaluateAll((links) => links.map((a) => a.getAttribute("href")))).toEqual(planLinks);
      const all = page.locator(`main a[href^="${siteConfig.signupUrl}"]`).filter({ hasText: t.button });
      expect(await all.evaluateAll((links) => links.map((a) => a.getAttribute("href")))).toEqual([...planLinks, ...planLinks]);
      // Free guests are not offered (CEO, 29/12/2026): not in the text, the metadata or the structured data.
      expect(await page.content()).not.toMatch(/khách mời|guest/i);
      expect(await page.content()).not.toContain("{{");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });

    test(`/${lang}: footer and header lead to pricing and the legal pages`, async ({ page, request, isMobile }) => {
      await page.goto(`/${lang}`);
      const line = page.locator("#site-footer").getByRole("list", { name: lang === "vi" ? "Thông tin pháp lý" : "Legal" });
      for (const label of t.footer) {
        const href = await line.getByRole("link", { name: label, exact: true }).getAttribute("href");
        expect((await request.get(href!)).status(), label).toBe(200);
      }
      await expect(page.locator("#site-footer")).toContainText("support@elynto.io");
      // The Legal column names the Refund Policy where the old Cancellation page was and links it directly (CEO 16/12/2026).
      await expect(page.locator("#site-footer nav").getByRole("link", { name: t.footer[2], exact: true })).toHaveAttribute("href", `/${lang}/refund-policy`);
      await expect(page.locator("#site-footer")).not.toContainText(lang === "vi" ? "Hủy dịch vụ" : "Cancellation");
      if (isMobile) await page.getByRole("button", { name: lang === "vi" ? "Mở menu" : "Open menu" }).click();
      const nav = page.getByRole("navigation", { name: lang === "vi" ? "Điều hướng chính" : "Main navigation" }).filter({ visible: true });
      await expect(nav.getByRole("link", { name: t.header })).toHaveAttribute("href", `/${lang}/pricing`);
    });

    for (const doc of legal[lang]) {
      test(`${doc.path} shows the text with its values, a contents list and wide tables that scroll inside`, async ({ page }) => {
        await page.goto(doc.path);
        await expect(page).toHaveTitle(doc.title);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(doc.h1);
        await expect(page.locator("main article h2")).toHaveCount(doc.sections);
        await expect(page.getByRole("navigation", { name: lang === "vi" ? "Mục lục trang" : "On this page" }).getByRole("link")).toHaveCount(doc.sections);
        for (const text of doc.text) await expect(page.locator("main")).toContainText(text);
        expect(await page.content()).not.toContain("{{");
        expect(await page.content()).not.toMatch(/[–—]/);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
        await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /.{40,}/);
      });
    }

    test(`/${lang}: every link inside the legal pages and pricing works`, async ({ page, request }) => {
      const internal = new Set<string>();
      const external = new Set<string>();
      for (const path of [`/${lang}/pricing`, ...legal[lang].map((p) => p.path)]) {
        await page.goto(path);
        for (const href of await page.locator("main a[href]").evaluateAll((links) => links.map((a) => a.getAttribute("href")!))) {
          if (href.startsWith("/")) internal.add(href.split("#")[0]);
          else if (/^https?:/.test(href)) external.add(href);
        }
      }
      for (const href of internal) expect((await request.get(href)).status(), href).toBe(200);
      // Outside links are checked by address here (the test machine may have no internet access).
      for (const href of external) expect(["https://paddle.net", "https://www.paddle.com/legal/checkout-buyer-terms", siteConfig.signupUrl, ...planLinks], href).toContain(href);
      expect([...external]).toEqual(expect.arrayContaining(["https://paddle.net", "https://www.paddle.com/legal/checkout-buyer-terms"]));
    });

    for (const path of [`/${lang}/pricing`, ...legal[lang].map((p) => p.path)]) {
      test(`${path} has no accessibility violations`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-revealed", "")));
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }

    test(`/${lang}/pricing: breadcrumb without "Legal", and the link into the other language is marked as such`, async ({ page }) => {
      await page.goto(`/${lang}/pricing`);
      const crumbs = page.getByRole("navigation", { name: lang === "vi" ? "Đường dẫn" : "Breadcrumb" }).getByRole("listitem");
      await expect(crumbs.filter({ hasText: /\S/ })).toHaveText([lang === "vi" ? "Trang chủ" : "Home", t.h1]);
      const other = lang === "vi" ? page.locator('main a[href="/en/pricing"]') : page.locator('main a[href="/bang-gia"]');
      await expect(other).toHaveAttribute("lang", lang === "vi" ? "en" : "vi");
    });
  }

  test("the privacy policy names every cookie and storage item the website writes", async ({ browser }) => {
    const written = new Set<string>();
    for (const button of ["Allow statistics", "Essential only"]) {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto("/en/pricing?utm_source=test&utm_campaign=legal");
      await page.getByRole("button", { name: button }).first().click();
      // Choosing a language writes elynto-lang (cookie and storage copy).
      await page.locator("footer").getByRole("combobox").selectOption("vi");
      await expect(page).toHaveURL(/\/vi\/pricing/);
      await page.goto("/en/terms");
      await page.waitForTimeout(500);
      for (const key of await page.evaluate(() => Object.keys(localStorage))) written.add(key);
      for (const cookie of await context.cookies()) written.add(cookie.name);
      await context.close();
    }
    expect([...written]).toEqual(expect.arrayContaining(["elynto-lang", "elynto-stats-consent", "elynto-stats-optout", "elynto-vid", "elynto-visit", "ely_attr"]));
    for (const path of ["/en/privacy", "/vi/privacy"]) {
      const text = await fetchText(path);
      for (const key of written) expect(text, `${path} names ${key}`).toContain(key);
    }
  });

  test("the contents list stays within a laptop screen and each focused item shows its whole focus ring", async ({ page, isMobile }) => {
    test.skip(isMobile, "the list is sticky only on wide screens");
    for (const [width, height, path, name] of [[1280, 720, "/vi/terms", "Mục lục trang"], [1024, 768, "/en/terms", "On this page"], [1280, 720, "/vi/privacy", "Mục lục trang"]] as const) {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await page.locator("#section-7").scrollIntoViewIfNeeded();
      const nav = page.getByRole("navigation", { name });
      expect(await nav.evaluate((el) => el.getBoundingClientRect().bottom), path).toBeLessThanOrEqual(height);
      const links = nav.getByRole("link");
      await links.first().focus();
      for (let i = 0; i < (await links.count()); i++) {
        if (i > 0) await page.keyboard.press("Tab");
        // The ring is a 2px outline 3px outside the link: all of it must be inside the list's visible area.
        const clip = await links.nth(i).evaluate((a) => {
          const box = a.getBoundingClientRect();
          const nav = a.closest("nav")!;
          const top = nav.getBoundingClientRect().top + nav.clientTop; // the list's scroll area, inside its border
          return { top: box.top - 5 - top, bottom: top + nav.clientHeight - (box.bottom + 5), focused: document.activeElement === a };
        });
        expect(clip.focused, `${path} item ${i + 1}`).toBe(true);
        expect(clip.top, `${path} item ${i + 1} top`).toBeGreaterThanOrEqual(0);
        expect(clip.bottom, `${path} item ${i + 1} bottom`).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test("the directive's Vietnamese routes and the old Cancellation page redirect to the legal pages", async ({ request }) => {
    for (const [from, to] of [["/bang-gia", "/vi/pricing"], ["/dieu-khoan", "/vi/terms"], ["/chinh-sach-bao-mat", "/vi/privacy"], ["/chinh-sach-hoan-tien", "/vi/refund-policy"]]) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status(), from).toBe(307);
      expect(res.headers().location, from).toBe(to);
    }
    // The old Cancellation page leads to the Refund Policy, keeping the language and the query.
    for (const lang of ["vi", "en"]) {
      const res = await request.get(`/${lang}/cancellation?utm_source=test`, { maxRedirects: 0 });
      expect(res.status()).toBe(307);
      expect(res.headers().location).toBe(`/${lang}/refund-policy?utm_source=test`);
      // The old page is no longer built: an address that slips past the redirect finds nothing.
      expect((await request.get(`/${lang}/%63ancellation`, { maxRedirects: 0 })).status()).toBe(404);
    }
    // The Vietnamese texts link with these routes: each lands on its page.
    for (const from of ["/bang-gia", "/dieu-khoan", "/chinh-sach-bao-mat", "/chinh-sach-hoan-tien"]) expect((await request.get(from)).status(), from).toBe(200);
  });

  test("no published page shows a placeholder, and the sitemap dates them", async ({ request }) => {
    for (const path of allPages) expect(await (await request.get(path)).text(), path).not.toContain("{{");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of allPages) {
      const date = isoDate(path.endsWith("/privacy") ? privacyDate.vi : effective.vi);
      expect(sitemap, path).toMatch(new RegExp(`${path}</loc>(?:(?!</url>)[\\s\\S])*<lastmod>${date}</lastmod>`));
    }
    expect(sitemap).not.toContain("/cancellation");
  });
});

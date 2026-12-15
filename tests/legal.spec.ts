import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { siteConfig } from "@/config/site";

const pricing = {
  vi: { title: "Bảng giá - Elynto", h1: "Bảng giá", button: "Dùng thử miễn phí 14 ngày", prices: ["199.000 ₫", "149.000 ₫", "259.000 ₫", "129.000 ₫", "449.000 ₫"], footer: ["Bảng giá", "Điều khoản", "Chính sách hoàn tiền", "Chính sách bảo mật"], header: "Bảng giá" },
  en: { title: "Pricing - Elynto", h1: "Pricing", button: "Start free 14-day trial", prices: ["$15", "$12", "$20", "$10", "$16", "$6", "$19"], footer: ["Pricing", "Terms", "Refund Policy", "Privacy"], header: "Pricing" },
} as const;

const legal = {
  vi: [
    { path: "/vi/terms", title: "Điều khoản sử dụng - Elynto", h1: "Điều khoản sử dụng", sections: 14, text: ["Phùng Xuân Đức", "phường Dương Nội - Ha Noi - Viet Nam", "+84949908456", "15/12/2026"] },
    { path: "/vi/refund-policy", title: "Chính sách hoàn tiền - Elynto", h1: "Chính sách hoàn tiền", sections: 4, text: ["Trong vòng 7 ngày kể từ lần thanh toán đầu tiên", "+84949908456", "15/12/2026"] },
    { path: "/vi/privacy", title: "Chính sách bảo mật - Elynto", h1: "Chính sách bảo mật", sections: 11, text: ["Phùng Xuân Đức", "Hoa Kỳ", "elynto-stats-consent", "15/12/2026"] },
  ],
  en: [
    { path: "/en/terms", title: "Terms of Service - Elynto", h1: "Terms of Service", sections: 14, text: ["Phùng Xuân Đức", "phường Dương Nội - Ha Noi - Viet Nam", "+84949908456", "15 December 2026"] },
    { path: "/en/refund-policy", title: "Refund Policy - Elynto", h1: "Refund Policy", sections: 4, text: ["Within 7 days of the first payment", "+84949908456", "15 December 2026"] },
    { path: "/en/privacy", title: "Privacy Policy - Elynto", h1: "Privacy Policy", sections: 11, text: ["Phùng Xuân Đức", "United States", "elynto-stats-consent", "15 December 2026"] },
  ],
} as const;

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
      for (const href of await buttons.evaluateAll((links) => links.map((a) => a.getAttribute("href")))) expect(href).toBe(siteConfig.signupUrl);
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
      for (const href of external) expect(["https://paddle.net", "https://www.paddle.com/legal/checkout-buyer-terms", siteConfig.signupUrl], href).toContain(href);
      expect([...external]).toEqual(expect.arrayContaining(["https://paddle.net", "https://www.paddle.com/legal/checkout-buyer-terms"]));
    });

    for (const path of [`/${lang}/pricing`, ...legal[lang].map((p) => p.path)]) {
      test(`${path} has no serious accessibility violations`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-revealed", "")));
        const results = await new AxeBuilder({ page }).analyze();
        const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }

  test("the directive's Vietnamese routes redirect to the site's /vi pages", async ({ request }) => {
    for (const [from, to] of [["/bang-gia", "/vi/pricing"], ["/dieu-khoan", "/vi/terms"], ["/chinh-sach-bao-mat", "/vi/privacy"], ["/chinh-sach-hoan-tien", "/vi/refund-policy"]]) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status(), from).toBe(307);
      expect(res.headers().location, from).toBe(to);
    }
    // The Vietnamese texts link with these routes: each lands on its page.
    for (const from of ["/bang-gia", "/dieu-khoan", "/chinh-sach-bao-mat", "/chinh-sach-hoan-tien"]) expect((await request.get(from)).status(), from).toBe(200);
  });

  test("no published page shows a placeholder, and the sitemap dates them", async ({ request }) => {
    for (const path of allPages) expect(await (await request.get(path)).text(), path).not.toContain("{{");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of allPages) expect(sitemap, path).toMatch(new RegExp(`${path}</loc>(?:(?!</url>)[\\s\\S])*<lastmod>2026-12-15</lastmod>`));
  });
});

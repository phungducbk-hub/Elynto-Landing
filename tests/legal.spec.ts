import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { siteConfig } from "@/config/site";

const pricing = {
  vi: { title: "Bảng giá - Elynto", h1: "Bảng giá", button: "Dùng thử miễn phí 14 ngày", prices: ["199.000 ₫", "149.000 ₫", "259.000 ₫", "129.000 ₫", "449.000 ₫"], footer: ["Bảng giá", "Điều khoản", "Chính sách bảo mật"], header: "Bảng giá" },
  en: { title: "Pricing - Elynto", h1: "Pricing", button: "Start free 14-day trial", prices: ["$15", "$12", "$20", "$10", "$16", "$6", "$19"], footer: ["Pricing", "Terms", "Privacy"], header: "Pricing" },
} as const;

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

    test(`/${lang}/pricing has no serious accessibility violations`, async ({ page }) => {
      await page.goto(`/${lang}/pricing`);
      await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-revealed", "")));
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }

  test("the directive's Vietnamese routes redirect to the site's /vi pages", async ({ request }) => {
    for (const [from, to] of [["/bang-gia", "/vi/pricing"], ["/dieu-khoan", "/vi/terms"], ["/chinh-sach-bao-mat", "/vi/privacy"], ["/chinh-sach-hoan-tien", "/vi/refund-policy"]]) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status(), from).toBe(307);
      expect(res.headers().location, from).toBe(to);
    }
    // Links inside the pricing texts.
    expect((await request.get("/bang-gia")).status()).toBe(200);
    expect((await request.get("/en/pricing")).status()).toBe(200);
  });

  test("no published page shows a placeholder", async ({ request }) => {
    for (const path of ["/vi/pricing", "/en/pricing", "/vi/privacy", "/en/privacy", "/vi/terms", "/en/terms"]) {
      expect(await (await request.get(path)).text(), path).not.toContain("{{");
    }
  });
});

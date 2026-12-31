import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { siteConfig } from "../src/config/site";
import { STATS_CONSENT_KEY, STATS_CONSENT_YES } from "@/lib/stats/client";

/**
 * Statistics need the visitor's explicit choice since the consent controls (#6, a0c38c2): nothing is tracked
 * until "Allow statistics". Tests that check tracking grant it once, before the page's scripts run, and leave any
 * later choice alone (the Cookies page test turns it off).
 */
const allowStatistics = (page: import("@playwright/test").Page) =>
  page.addInitScript(
    ([key, yes]) => {
      if (window.localStorage.getItem(key) === null) window.localStorage.setItem(key, yes);
    },
    [STATS_CONSENT_KEY, STATS_CONSENT_YES] as const,
  );


const SIGNUP_URL = siteConfig.signupUrl;
const HERO_VISION = "The interface between you and work";

const copy = {
  vi: {
    eyebrow: "Elynto - Quản lý công việc bằng AI",
    cta: "Dùng thử miễn phí",
    demoCta: "Xem Elynto hoạt động",
    pause: "Tạm dừng",
    play: "Phát tiếp",
    faq: "Tôi có thể dùng Elynto một mình không?",
    faqAnswer: "Bạn có thể dùng Elynto để quản lý việc cá nhân",
    secondTab: "Lịch",
    secondTabContent: "Tháng 10",
    title: "Elynto - Quản lý công việc bằng AI",
    voicesTitle: "Những lúc công việc bắt đầu rối",
    voicesNote: "không phải lời của một khách hàng cụ thể",
  },
  en: {
    eyebrow: "Elynto - AI-powered work management",
    cta: "Start free trial",
    demoCta: "See it in action",
    pause: "Pause",
    play: "Resume",
    faq: "Can I use Elynto on my own?",
    faqAnswer: "You can use Elynto to manage your own tasks",
    secondTab: "Calendar",
    secondTabContent: "October",
    title: "Elynto - AI-powered work management",
    voicesTitle: "The moments when work starts to slip",
    voicesNote: "not quotes from specific customers",
  },
} as const;

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

/** Brings every scroll-reveal element in and waits for entrances to settle, so checks see the whole page. */
async function revealAll(page: Page) {
  await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-revealed", "")));
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getComputedTiming().iterations === Infinity),
  );
}

test.describe("language routing", () => {
  test("root uses browser language when country is unavailable", async ({ request }) => {
    const en = await request.get("/", { headers: { "accept-language": "en-US,en;q=0.9" }, maxRedirects: 0 });
    expect(en.status()).toBe(307);
    expect(en.headers().location).toMatch(/\/en$/);

    const vi = await request.get("/", { headers: { "accept-language": "vi-VN,vi;q=0.9,en;q=0.5" }, maxRedirects: 0 });
    expect(vi.headers().location).toMatch(/\/vi$/);
  });

  test("country determines the initial language before browser preferences", async ({ request }) => {
    for (const [country, browser, locale] of [["VN", "en-US", "vi"], ["US", "vi-VN", "en"], ["JP", "vi-VN", "en"]]) {
      const response = await request.get("/", {
        headers: { "x-vercel-ip-country": country, "accept-language": browser }, maxRedirects: 0,
      });
      expect(response.status()).toBe(307);
      expect(response.headers().location).toMatch(new RegExp(`/${locale}$`));
      expect(response.headers()["cache-control"]).toBe("private, no-store");
    }
  });

  test("a remembered choice wins over the browser language", async ({ request }) => {
    const res = await request.get("/", {
      headers: { "x-vercel-ip-country": "US", "accept-language": "en-US", cookie: "elynto-lang=vi" },
      maxRedirects: 0,
    });
    expect(res.headers().location).toMatch(/\/vi$/);
  });

  test("unknown pages return a localized 404", async ({ page }) => {
    const res = await page.goto("/en/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});

for (const lang of ["vi", "en"] as const) {
  const t = copy[lang];

  test.describe(`/${lang}`, () => {
    test("communicates what Elynto is and how to start", async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(`/${lang}`);

      await expect(page).toHaveTitle(t.title);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);

      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toContainText(t.eyebrow);
      await expect(h1).toContainText(HERO_VISION);

      const heroCta = page.locator('main a[data-track-location="hero"][data-track-cta="signup"]');
      await expect(heroCta).toBeVisible();
      await expect(heroCta).toHaveAttribute("href", SIGNUP_URL);
      await expect(heroCta).toContainText(t.cta);

      // Every trial CTA points at the real sign-up entry point.
      for (const href of await page.locator('a[data-track-cta="signup"]').evaluateAll((els) => els.map((el) => el.getAttribute("href")))) {
        expect(href).toBe(SIGNUP_URL);
      }


      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

    test("metadata and social image are localized", async ({ page, request }) => {
      await page.goto(`/${lang}`);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", lang === "vi" ? "vi_VN" : "en_US");
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
      const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
      const image = await request.get(new URL(ogImage!).pathname);
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toBe("image/png");
    });

    // The demo screen's tabpanel holds the work filters' own tabpanel (an ARIA tablist since the a11y fix), so
    // "the screen panel" below is the first tabpanel in the demo.
    test("demo controls and 'see it in action' work", async ({ page }) => {
      await page.goto(`/${lang}`);
      await page.locator('a[data-track-location="hero"][data-track-cta="see_demo"]').click();
      await expect(page.locator("#demo")).toBeInViewport();

      const demo = page.locator("#demo");
      await demo.getByRole("tab", { name: lang === "vi" ? "Việc của tôi" : "My Work", exact: true }).click();
      await expect(demo.getByRole("tabpanel").first()).toContainText(lang === "vi" ? "Người giao" : "Assigned by");
      await demo.getByRole("tab", { name: lang === "vi" ? "Việc của tôi" : "My Work", exact: true }).press("ArrowRight");
      await expect(demo.getByRole("tab", { name: lang === "vi" ? "Việc đã giao" : "Delegated", exact: true })).toBeFocused();
      await expect(demo.getByRole("tabpanel").first()).toContainText(lang === "vi" ? "Giao cho" : "Assigned to");
      await expect(demo.getByRole("tabpanel").first()).toContainText(lang === "vi" ? "Chờ duyệt" : "Approval");
    });

    test("sending creates a sample task, shows loading, and replay clears it", async ({ page }) => {
      await page.clock.install();
      await page.goto(`/${lang}`);
      await page.locator('a[data-track-location="hero"][data-track-cta="see_demo"]').click();
      const demo = page.locator("#demo");
      const send = lang === "vi" ? "Gửi" : "Send";
      await demo.getByRole("button", { name: send, exact: true }).click();
      await expect(demo.locator("[data-demo-loading]")).toBeVisible();
      await page.clock.runFor(2_100);
      await expect(demo.locator("[data-work-card]")).toBeVisible();
      await expect(demo.locator("[data-created-work]")).toHaveCount(0);
      await demo.getByRole("button", { name: lang === "vi" ? "Xem trong Việc đã giao" : "View in Delegated", exact: true }).click();
      await expect(demo.locator("[data-created-work]")).toHaveCount(1);
      await expect(demo.locator("[data-created-work]")).toContainText(lang === "vi" ? "Làm báo giá" : "Prepare the quotation");
      await demo.getByRole("button", { name: lang === "vi" ? "Xem lại từ đầu" : "Replay from the start", exact: true }).click();
      await expect(demo.locator("[data-created-work]")).toHaveCount(0);
    });

    test("scrolling starts the demo, shows the work card, then the work list", async ({ page }) => {
      await page.clock.install();
      await page.goto(`/${lang}`);
      const demo = page.locator("#demo");
      await demo.getByRole("tabpanel").first().scrollIntoViewIfNeeded();
      await expect(demo).toHaveAttribute("data-demo-running", "true");
      await page.clock.runFor(6_500);
      await expect(demo.locator("[data-work-card]")).toBeVisible();
      await expect(demo.locator("[data-created-work]")).toHaveCount(0);
      await page.clock.runFor(5_000);
      await expect(demo.locator("[data-created-work]")).toHaveCount(1);
      await expect(demo.getByRole("tabpanel").first()).toContainText(lang === "vi" ? "Giao cho" : "Assigned to");
      await expect(demo.getByRole("tab", { name: lang === "vi" ? "Việc đã giao" : "Delegated", exact: true })).toHaveAttribute("aria-selected", "true");
      await expect(demo.locator("[data-created-work] img")).toHaveAttribute("src", /demo-avatars/);
      await demo.getByRole("tab", { name: lang === "vi" ? "Việc của tôi" : "My Work", exact: true }).click();
      await expect(demo.locator("[data-created-work]")).toHaveCount(0);
    });

    test("product preview language follows the page locale", async ({ page }) => {
      await page.goto(`/${lang}`);
      const demo = page.locator("#demo");
      await expect(demo).toContainText(lang === "vi" ? "Hỏi Elynto" : "Ask Elynto");
      if (lang === "vi") {
        await expect(demo).not.toContainText("Upcoming");
        await expect(page.locator("#feature-planning")).not.toContainText("Generate plan");
        await expect(page.locator("#feature-views")).not.toContainText("Project health");
      }
    });

    test("FAQ expands", async ({ page }) => {
      await page.goto(`/${lang}`);
      await page.getByText(t.faq).click();
      await expect(page.getByText(t.faqAnswer)).toBeVisible();
    });

    test("view tabs switch with mouse and keyboard", async ({ page }) => {
      await page.goto(`/${lang}`);
      const project = page.locator("#feature-views");
      const second = project.getByRole("tab", { name: t.secondTab });
      await second.click();
      await expect(second).toHaveAttribute("aria-selected", "true");
      await expect(project.getByRole("tabpanel")).toContainText(t.secondTabContent);

      await second.press("ArrowRight");
      const third = project.getByRole("tab").nth(2);
      await expect(third).toHaveAttribute("aria-selected", "true");
      await expect(third).toBeFocused();
    });

    test("the work filters are a keyboard tablist that scrolls the selected filter into view", async ({ page }) => {
      await page.goto(`/${lang}`);
      const demo = page.locator("#demo");
      await demo.getByRole("tab", { name: lang === "vi" ? "Việc của tôi" : "My Work", exact: true }).click();
      const filters = demo.getByRole("tablist", { name: lang === "vi" ? "Lọc công việc" : "Filter work" });
      const tabs = filters.getByRole("tab");
      await expect(tabs).toHaveCount(5);
      // Roving tabindex: only the selected filter is in the Tab order.
      await expect(filters.locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
      const first = tabs.first();
      await expect(first).toHaveAttribute("aria-selected", "true");
      await first.focus();
      await first.press("End");
      const last = tabs.last();
      await expect(last).toBeFocused();
      await expect(last).toHaveAttribute("aria-selected", "true");
      await expect(last).toBeInViewport();
      const panel = demo.locator(`#${await last.getAttribute("aria-controls")}`);
      await expect(panel).toHaveRole("tabpanel");
      await expect(panel).toHaveAttribute("aria-labelledby", (await last.getAttribute("id"))!);
      await last.press("ArrowRight");
      await expect(first).toBeFocused();
      await first.press("ArrowLeft");
      await expect(last).toBeFocused();
      await last.press("Home");
      await expect(first).toBeFocused();
      await expect(first).toHaveAttribute("aria-selected", "true");
      await expect(panel).toContainText(lang === "vi" ? "Người giao" : "Assigned by");
    });

    test("CTA clicks are pushed to the dataLayer", async ({ page }) => {
      await allowStatistics(page);
      await page.goto(`/${lang}`);
      // Keep the page from leaving so the event can be inspected.
      await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault()));
      await page.locator('main a[data-track-location="hero"][data-track-cta="signup"]').click();
      const events = await page.evaluate(() => window.dataLayer ?? []);
      expect(events).toContainEqual(expect.objectContaining({ event: "cta_click", cta: "signup", location: "hero" }));
    });

    test("product experience never links to private work", async ({ page }) => {
      await page.goto(`/${lang}`);
      await expect(page.locator('a[href*="elynto.io/work/"], a[href*="elynto.io/projects/"]')).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText("Phong Du");
      await expect(page.locator("body")).not.toContainText("ALEX INC");
    });

    test("situations move automatically on entering view without a play button", async ({ page }) => {
      await page.goto(`/${lang}`);
      const section = page.locator("#voices");
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole("heading", { level: 2 })).toHaveText(t.voicesTitle);
      await expect(section).toContainText(t.voicesNote);
      await expect(section.getByRole("listitem")).toHaveCount(9);
      await expect(section.getByRole("button")).toHaveCount(0);
      await expect(section.locator("[data-wall-running]")).toHaveAttribute("data-wall-running", "true");
      const visibleTrack = section.locator("[data-testimonial-track]:visible").first();
      await expect(visibleTrack).toHaveCSS("animation-play-state", "running");
      await expect(visibleTrack).toHaveCSS("animation-iteration-count", "infinite");
    });

    test("visible copy and metadata use short hyphens", async ({ page }) => {
      await page.goto(`/${lang}`);
      expect(await page.title()).not.toMatch(/[\u2013\u2014]/);
      const visibleCopy = await page.locator("body").innerText();
      expect(visibleCopy).not.toMatch(/[\u2013\u2014]/);
      expect(visibleCopy).not.toMatch(/\b(beta|demo|sample|illustrative|illustration)\b|dữ liệu mẫu|bản mẫu|minh họa|minh hoạ/i);
    });

    test("has no serious accessibility violations", async ({ page }) => {
      await page.goto(`/${lang}`);
      await revealAll(page);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  });
}

test("footer language selector keeps the choice and is absent from the header", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator("header").getByRole("combobox")).toHaveCount(0);
  const selector = page.locator("footer").getByRole("combobox", { name: "Ngôn ngữ" });
  await expect(selector).toHaveValue("vi");
  await selector.selectOption("en");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});

test("mobile menu opens and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/vi");
  const toggle = page.getByRole("button", { name: "Mở menu" });
  await toggle.click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.getByRole("button", { name: "Mở menu" })).toBeFocused();
});

test("hero subject cycles between 'you' and 'your team'", async ({ page }) => {
  await page.clock.install();
  await page.goto("/en");
  const line = page.locator("[data-swap-line]");
  await expect(line).toBeVisible();
  await expect(line.locator("[data-current-word]")).toHaveText("you");
  // The word is typed since #5 (WordSwap: hold 2.8 s, delete, 0.5 s empty, type): "your team" is complete after
  // about 4.9 s and then holds 2.8 s. Each step is a timer set after React renders the previous one, so one big
  // clock jump can outrun the renders; step the clock 200 ms at a time and read the word in between.
  await expect
    .poll(
      async () => {
        await page.clock.runFor(200);
        return line.locator("[data-current-word]").textContent();
      },
      { timeout: 15_000, intervals: [0] },
    )
    .toBe("your team");
});

test("content slides in as it scrolls into view", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "live");
  const heading = page.locator('[data-reveal]:has(> #faq-title)');
  await expect(heading).toHaveCSS("opacity", "0");
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-revealed", "");
  await expect(heading).toHaveCSS("opacity", "1");
});

test("requested typing, automatic cards and gentle reveals work with reduced-motion preferences", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.clock.install();
  await page.goto("/vi");
  const demo = page.locator("#demo");
  await demo.getByRole("tabpanel").first().scrollIntoViewIfNeeded();
  await expect(demo).toHaveAttribute("data-demo-running", "true");
  await page.clock.runFor(900);
  const partial = await demo.locator("[data-demo-typed]").innerText();
  expect(partial).toMatch(/^Giao/);
  expect(partial).not.toContain("hoàn thành trước thứ sáu");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "live");
  const wall = page.locator("#voices");
  await wall.scrollIntoViewIfNeeded();
  await expect(wall.locator("[data-wall-running]")).toHaveAttribute("data-wall-running", "true");
  await expect(wall.getByRole("button")).toHaveCount(0);
  await expect(wall.locator("[data-testimonial-track]:visible").first()).toHaveCSS("animation-iteration-count", "infinite");
  await context.close();
});

test.describe("footer and subpages", () => {
  test("footer links every subpage, in both languages", async ({ page, request }) => {
    await page.goto("/vi");
    const footer = page.locator("footer");
    for (const heading of ["Sản phẩm", "Tài nguyên", "Công ty", "Pháp lý"]) {
      await expect(footer.getByRole("heading", { name: heading })).toBeVisible();
    }
    const hrefs = await footer.locator("nav a").evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
    expect(hrefs).toHaveLength(17); // the footer grew with the help and trust pages (#6)
    for (const href of hrefs) {
      for (const path of [href, href.replace(/^\/vi\//, "/en/")]) {
        const res = await request.get(path);
        expect(res.status(), path).toBe(200);
      }
    }
    expect((await request.get("/vi/features/unknown")).status()).toBe(404);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/en/features/ai-planning");
  });

  test("a subpage has its own metadata and keeps its path when switching language", async ({ page }) => {
    await page.goto("/vi/privacy");
    await expect(page).toHaveTitle("Chính sách bảo mật - Elynto"); // the CEO's Privacy Policy since the legal pages
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/vi\/privacy$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chính sách bảo mật");
    await expect(page.locator("footer").getByRole("link", { name: "Quyền riêng tư" }).first()).toHaveAttribute("aria-current", "page");

    await page.locator("footer").getByRole("combobox").selectOption("en");
    await expect(page).toHaveURL(/\/en\/privacy$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("the cookies page clears the saved language", async ({ page, context }) => {
    await page.goto("/vi");
    await page.locator("footer").getByRole("combobox").selectOption("en");
    await expect(page).toHaveURL(/\/en$/);
    expect((await context.cookies()).some((c) => c.name === "elynto-lang")).toBe(true);

    await page.goto("/en/cookies");
    await page.getByRole("button", { name: "Clear my saved language" }).click();
    await expect(page.getByText("Done. The website no longer stores your language choice.")).toBeVisible();
    expect((await context.cookies()).some((c) => c.name === "elynto-lang")).toBe(false);
  });

  for (const path of ["/vi/features/project-views", "/en/getting-started", "/vi/cookies"]) {
    test(`${path} has no serious accessibility violations`, async ({ page }) => {
      await page.goto(path);
      await revealAll(page);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }
});

test.describe("UTM forwarding to the app", () => {
  const CAMPAIGN = "utm_source=test&utm_medium=manual&utm_campaign=kiemtra";

  /** Stand-in for the app: records where each click goes and never reaches the real app. */
  async function stubApp(page: Page) {
    const leaving: string[] = [];
    await page.route(/^https:\/\/(beta|app)\.elynto\.io\//, async (route) => {
      leaving.push(route.request().url());
      await route.fulfill({ status: 200, contentType: "text/html", body: "<p>app</p>" });
    });
    return leaving;
  }

  /** As if the visitor chose "Allow statistics" earlier (the site's own versioned consent value). */
  async function allowStatistics(page: Page) {
    await page.addInitScript(() => window.localStorage.setItem("elynto-stats-consent", "v1:yes"));
  }

  /** Answers the notice first: on a phone it lies over the page's lower part, where the footer links are. */
  async function essentialOnly(page: Page) {
    await page.addInitScript(() => window.localStorage.setItem("elynto-stats-consent", "v1:no"));
  }

  async function leftWith(leaving: string[]) {
    await expect.poll(() => leaving.length).toBeGreaterThan(0);
    const url = new URL(leaving[0]);
    expect(url.origin + url.pathname).toBe(new URL(SIGNUP_URL).origin + new URL(SIGNUP_URL).pathname);
    return Object.fromEntries(url.searchParams);
  }

  test("with statistics allowed, the first campaign touch is kept and added to the sign-up link; click ids are not", async ({
    page,
  }) => {
    const leaving = await stubApp(page);
    await allowStatistics(page);
    await page.goto(`/vi?${CAMPAIGN}&fbclid=abc`);
    const stored = await page.evaluate(() => window.localStorage.getItem("ely_attr"));
    expect(JSON.parse(stored ?? "{}")).toMatchObject({
      utm_source: "test",
      utm_medium: "manual",
      utm_campaign: "kiemtra",
      landing: "/vi",
    });
    expect(stored).not.toContain("fbclid");

    // A later campaign never replaces the first touch.
    await page.goto("/vi?utm_source=other");
    const signup = page.getByRole("link", { name: copy.vi.cta }).filter({ visible: true }).first();
    await expect(signup).toHaveAttribute("href", SIGNUP_URL);
    await signup.click();
    expect(await leftWith(leaving)).toEqual({
      utm_source: "test",
      utm_medium: "manual",
      utm_campaign: "kiemtra",
      landing: "/vi",
    });
  });

  test("without a statistics choice nothing is stored, and the link carries only this page's campaign", async ({
    page,
  }) => {
    const leaving = await stubApp(page);
    await page.goto(`/vi?${CAMPAIGN}&fbclid=abc`, { referer: "https://l.facebook.com/" });
    expect(await page.evaluate(() => window.localStorage.getItem("ely_attr"))).toBeNull();
    await page.getByRole("link", { name: copy.vi.cta }).filter({ visible: true }).first().click();
    expect(await leftWith(leaving)).toEqual({ utm_source: "test", utm_medium: "manual", utm_campaign: "kiemtra" });
  });

  test("a click made before the page's JavaScript has loaded still carries the campaign", async ({ page }) => {
    const leaving = await stubApp(page);
    // Hold back every script chunk until after the click, so the page is not hydrated when it is clicked.
    let release: () => void = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    let waiting = 0;
    await page.route(/\/_next\/static\/.*\.js(\?.*)?$/, async (route) => {
      waiting += 1;
      await held;
      await route.continue().catch(() => {});
    });
    try {
      await page.goto(`/vi?${CAMPAIGN}`, { waitUntil: "domcontentloaded" });
      expect(waiting).toBeGreaterThan(0);
      await page.getByRole("link", { name: copy.vi.cta }).first().click();
      expect(await leftWith(leaving)).toEqual({ utm_source: "test", utm_medium: "manual", utm_campaign: "kiemtra" });
    } finally {
      release();
    }
  });

  test("the campaign stays in the address from page to page, up to a plan's button; nothing is stored", async ({ page }) => {
    const leaving = await stubApp(page);
    await essentialOnly(page);
    await page.goto(`/vi?${CAMPAIGN}&fbclid=abc`);
    await page.locator('#site-footer a[href="/vi/pricing"]').first().click();
    await page.waitForURL(/\/vi\/pricing/);
    expect(new URL(page.url()).search).toBe(`?${CAMPAIGN}`);
    await page.locator('#site-footer a[href="/vi/terms"]').first().click();
    await page.waitForURL(/\/vi\/terms/);
    expect(new URL(page.url()).search).toBe(`?${CAMPAIGN}`);
    // A short Vietnamese route is redirected and keeps it too.
    await page.goto(`/bang-gia?${CAMPAIGN}`);
    await page.waitForURL(/\/vi\/pricing/);
    expect(new URL(page.url()).search).toBe(`?${CAMPAIGN}`);
    expect(await page.evaluate(() => JSON.stringify(window.localStorage) + JSON.stringify(window.sessionStorage) + document.cookie)).not.toContain("kiemtra");
    await page.locator("main").getByRole("link", { name: "Dùng thử miễn phí 14 ngày" }).filter({ visible: true }).nth(1).click();
    expect(await leftWith(leaving)).toEqual({ plan: "TEAM", interval: "12", utm_source: "test", utm_medium: "manual", utm_campaign: "kiemtra" });
  });

  test("without a campaign our own links are left as they are, and a section link does not reload the page", async ({ page }) => {
    await essentialOnly(page);
    await page.goto("/en");
    await page.locator('#site-footer a[href="/en/pricing"]').first().click();
    await page.waitForURL(/\/en\/pricing/);
    expect(new URL(page.url()).search).toBe("");
    await page.goto(`/en/terms?${CAMPAIGN}`);
    await page.evaluate(() => ((window as unknown as { kept: boolean }).kept = true));
    await page.locator('main nav a[href="#section-2"]').first().click();
    await expect.poll(() => new URL(page.url()).hash).toBe("#section-2");
    expect(new URL(page.url()).search).toBe(`?${CAMPAIGN}`);
    expect(await page.evaluate(() => (window as unknown as { kept?: boolean }).kept)).toBe(true);
  });

  test("without a campaign the sign-up link is left exactly as it is", async ({ page }) => {
    const leaving = await stubApp(page);
    await allowStatistics(page);
    await page.goto("/en");
    await page.getByRole("link", { name: copy.en.cta }).filter({ visible: true }).first().click();
    await expect.poll(() => leaving.length).toBeGreaterThan(0);
    expect(leaving[0]).toBe(SIGNUP_URL);
  });
});

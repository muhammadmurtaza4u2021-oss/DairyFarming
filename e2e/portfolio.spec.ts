import { test as base, expect, type Page } from "@playwright/test";

const test = base.extend<{ browserErrors: string[] }>({
  browserErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];

      page.on("console", (message) => {
        if (message.type() === "error") {
          errors.push(message.text());
        }
      });
      page.on("pageerror", (error) => {
        errors.push(error.message);
      });

      await use(errors);
      expect(errors, "Browser console and page errors").toEqual([]);
    },
    { auto: true },
  ],
});

async function scrollThroughPage(page: Page) {
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    const step = Math.max(Math.floor(window.innerHeight * 0.7), 280);

    root.style.scrollBehavior = "auto";

    for (let y = 0; y <= root.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => window.setTimeout(resolve, 90));
    }

    window.scrollTo({ top: root.scrollHeight, behavior: "instant" });
    await new Promise((resolve) => window.setTimeout(resolve, 200));
    window.scrollTo({ top: 0, behavior: "instant" });
    root.style.scrollBehavior = previousScrollBehavior;
  });
}

test("renders the full page with metadata, schema, and security headers", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);

  const headers = response?.headers() ?? {};
  expect(headers["content-type"]).toContain("text/html");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["content-security-policy"]).toContain("object-src 'none'");

  await expect(page).toHaveTitle("Muhammad Zulfiqar | Dairy Farm Assistant");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Dairy Farm Assistant with 5 years/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Muhammad Zulfiqar | Dairy Farm Assistant",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /opengraph-image/,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    /twitter-image/,
  );

  for (const id of [
    "top",
    "main-content",
    "about",
    "expertise",
    "experience",
    "gallery",
    "why-me",
    "contact",
  ]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("healthier herds");
  await expect(page.locator("#expertise li")).toHaveCount(9);
  await expect(page.locator("#why-me li")).toHaveCount(6);
  await expect(page.locator("#experience")).toContainText(
    "Employer and location details are available on request.",
  );
  await expect(page.locator("footer")).toContainText("All rights reserved.");
  await expect(page.locator("body")).not.toContainText(/lorem ipsum|\[object Object\]|undefined/i);

  const jsonLd = page.locator('script[type="application/ld+json"]');
  await expect(jsonLd).toHaveCount(1);

  const schema = JSON.parse((await jsonLd.textContent()) ?? "{}");
  expect(schema["@context"]).toBe("https://schema.org");
  expect(schema["@type"]).toBe("Person");
  expect(schema.name).toBe("Muhammad Zulfiqar");
  expect(schema.jobTitle).toBe("Dairy Farm Assistant");
  expect(schema.knowsAbout).toHaveLength(9);
  expect(schema.url).toMatch(/^https?:\/\/[^/]+$/);

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    schema.url,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    schema.url,
  );

  const audit = await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll("[id]")).map((element) => element.id);
    const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
    const brokenAnchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      .map((anchor) => anchor.getAttribute("href") ?? "")
      .filter((href) => href.length < 2 || !document.getElementById(href.slice(1)));
    const unsafeBlankLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'))
      .filter((anchor) => {
        const rel = anchor.rel.split(/\s+/);
        return !rel.includes("noopener") || !rel.includes("noreferrer");
      })
      .map((anchor) => anchor.href);

    return { duplicateIds, brokenAnchors, unsafeBlankLinks };
  });

  expect(audit.duplicateIds).toEqual([]);
  expect(audit.brokenAnchors).toEqual([]);
  expect(audit.unsafeBlankLinks).toEqual([]);
});

test("loads every image with illustrative alt text and no horizontal overflow", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await scrollThroughPage(page);

  await expect
    .poll(
      () =>
        page.evaluate(
          () =>
            Array.from(document.querySelectorAll("img")).filter(
              (image) => !image.complete || image.naturalWidth === 0,
            ).length,
        ),
      { timeout: 20_000 },
    )
    .toBe(0);

  const images = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img")).map((image) => ({
      alt: image.alt,
      src: image.currentSrc || image.src,
      width: image.naturalWidth,
      height: image.naturalHeight,
    })),
  );

  expect(images.length).toBeGreaterThanOrEqual(8);
  for (const image of images) {
    expect(image.alt).toMatch(/^Illustrative stock photo/);
    expect(image.src).toMatch(/\/_next\/image\?url=/);
    expect(image.width).toBeGreaterThan(0);
    expect(image.height).toBeGreaterThan(0);
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("in-page navigation scrolls to the requested section and solidifies the header", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const header = page.locator("header");
  const mobile = (page.viewportSize()?.width ?? 0) < 1024;

  await expect(header).toBeVisible();
  await expect(header).not.toHaveClass(/bg-background\/92/);

  if (!mobile) {
    const nav = page.locator('header nav[aria-label="Primary"]');
    await expect(nav).toBeVisible();

    await nav.getByRole("link", { name: /^Experience$/ }).click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator("#experience")).toBeInViewport();
    await expect(header).toHaveClass(/bg-background\/92/);

    await nav.getByRole("link", { name: /^Contact$/ }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  } else {
    await expect(page.locator('header nav[aria-label="Primary"]')).toBeHidden();
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("link", { name: /Experience/ }).click();

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator("#experience")).toBeInViewport();
    await expect(header).toHaveClass(/bg-background\/92/);
  }
});

test("mobile navigation sheet manages focus, Escape, and closing links", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 0;
  test.skip(width >= 1024, "Sheet navigation is only rendered below the lg breakpoint");

  await page.goto("/", { waitUntil: "networkidle" });

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Muhammad Zulfiqar" })).toBeVisible();

  await expect
    .poll(() =>
      page.evaluate(() => {
        const sheet = document.querySelector('[role="dialog"]');
        return Boolean(sheet && document.activeElement && sheet.contains(document.activeElement));
      }),
    )
    .toBe(true);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Discuss an Opportunity" }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
});

test("contact section shows plain-text channels with no deep links", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const contact = page.locator("#contact");
  await contact.scrollIntoViewIfNeeded();

  await expect(contact.getByText("Email", { exact: true })).toBeVisible();
  await expect(contact.getByText("Phone", { exact: true })).toBeVisible();
  await expect(contact.getByText("WhatsApp", { exact: true })).toBeVisible();
  await expect(
    contact.getByText("muhammadzulfiqar4u2020@gmail.com", { exact: true }),
  ).toBeVisible();
  await expect(contact.getByText("+92 314 4779181", { exact: true })).toHaveCount(2);
  await expect(contact.getByText("To be added", { exact: true })).toHaveCount(0);
  await expect(
    contact.getByText(/Direct contact details are being finalized/),
  ).toHaveCount(0);

  await expect(contact.locator("a")).toHaveCount(0);
  await expect(contact.getByRole("link")).toHaveCount(0);
  await expect(
    page.locator(
      'a[href^="mailto:"], a[href^="tel:"], a[href^="sms:"], a[href^="whatsapp:"], a[href*="wa.me"], a[href*="whatsapp.com"]',
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Download CV/ })).toHaveCount(0);
  await expect(page.getByText("LinkedIn", { exact: true })).toHaveCount(0);
  await expect(page.locator('a[href*="linkedin"], a[href$=".pdf"]')).toHaveCount(0);

  const footer = page.locator("footer");
  await expect(
    footer.getByText("muhammadzulfiqar4u2020@gmail.com", { exact: true }),
  ).toBeVisible();
  await expect(
    footer.getByRole("link", { name: "muhammadzulfiqar4u2020@gmail.com", exact: true }),
  ).toHaveCount(0);
});

test("gallery is labeled as illustrative and credits are accessible", async ({ page, request }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const gallery = page.locator("#gallery");
  await gallery.scrollIntoViewIfNeeded();

  await expect(gallery.locator("figure")).toHaveCount(6);
  await expect(gallery.getByText("Illustrative", { exact: true })).toHaveCount(6);
  await expect(gallery.getByText(/royalty-free stock photographs/)).toBeVisible();
  await expect(gallery.getByRole("link", { name: "View photo credits" })).toHaveAttribute(
    "href",
    "/credits.txt",
  );
  await expect(gallery.getByRole("link", { name: "View photo credits" })).toHaveAttribute(
    "target",
    "_blank",
  );

  const credits = await request.get("/credits.txt");
  expect(credits.status()).toBe(200);
  expect(credits.headers()["content-type"]).toContain("text/plain");
  const creditsText = await credits.text();
  expect(creditsText).toContain("Brianna Sanders");
  expect(creditsText).toContain("Mark Stebnicki");
  expect(creditsText).toContain("not depict Muhammad Zulfiqar");
});

test("keyboard skip link is the first stop and jumps to main content", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("reduced motion disables smooth scrolling and entrance animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  const styles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const animated = document.querySelector(".animate-rise");
    return {
      scrollBehavior: root.scrollBehavior,
      animationDuration: animated ? getComputedStyle(animated).animationDuration : null,
    };
  });

  expect(styles.scrollBehavior).toBe("auto");
  expect(styles.animationDuration).not.toBeNull();
  expect(parseFloat(styles.animationDuration ?? "0")).toBeLessThan(0.01);
});

test("static SEO, media, and not-found routes respond correctly", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toContain("application/xml");
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain("<urlset");
  expect(sitemapText.match(/<loc>/g)).toHaveLength(1);
  expect(sitemapText).toMatch(/<loc>https?:\/\/[^<]+\/<\/loc>/);
  expect(sitemapText).toContain("<lastmod>2026-12-20");
  expect(sitemapText).not.toContain("new Date");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  expect(robotsText).toContain("User-Agent: *");
  expect(robotsText).toContain("Allow: /");
  expect(robotsText).toMatch(/Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);

  for (const path of ["/opengraph-image", "/twitter-image"]) {
    const image = await request.get(path);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
    const body = await image.body();
    expect(Array.from(body.subarray(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
    expect(body.length).toBeGreaterThan(10_000);
  }

  const icon = await request.get("/icon.svg");
  expect(icon.status()).toBe(200);
  expect(icon.headers()["content-type"]).toContain("image/svg+xml");

  const missing = await request.get("/this-page-does-not-exist", {
    failOnStatusCode: false,
  });
  expect(missing.status()).toBe(404);
  expect(missing.headers()["content-type"]).toContain("text/html");
});

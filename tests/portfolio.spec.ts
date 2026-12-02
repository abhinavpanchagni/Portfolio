import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test("responsive layout at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 960 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Abhinav Panchagnula",
    );
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: "test-results/home-" + width + ".png",
      fullPage: true,
    });
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("link", { name: /panchagnulaabhinav/ }),
    ).toHaveAttribute("href", "mailto:panchagnulaabhinav@gmail.com");
    expect(errors).toEqual([]);
  });
}
test("mobile navigation and menu focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#about");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: /command|search/i })).toHaveCount(0);
  await page.keyboard.press("Escape");
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await expect(menu).toBeFocused();
  await menu.click();
  await dialog.getByRole("link", { name: "Work", exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#work/);
});
test("achievements lead directly to contact and search is removed", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#achievements + #contact")).toBeVisible();
  await expect(page.locator('#education, a[href$="#education"]')).toHaveCount(0);
  await expect(page.getByRole("button", { name: /command palette|search/i })).toHaveCount(0);
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("skill cards show every skill and respond to keyboard and touch", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/#skills");
  const section = page.getByRole("region", { name: /Technical expertise/i });
  await expect(section.getByRole("article")).toHaveCount(6);
  await expect(section.getByRole("button")).toHaveCount(27);
  await expect(section.getByText("Professional skills", { exact: true })).toHaveCount(0);
  await expect(section.locator("details")).toHaveCount(0);
  const languages = section.getByRole("article", { name: "Programming languages" });
  const java = languages.getByRole("button", { name: "Java", exact: true });
  await java.tap();
  await expect(java).toHaveAttribute("aria-pressed", "true");
  await expect(languages.locator("[aria-live]")).toContainText("statically typed JVM");
  await java.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(languages.getByRole("button", { name: "Kotlin" })).toHaveAttribute("aria-pressed", "true");
  await expect(java).toHaveAttribute("aria-pressed", "false");
  for (const logo of await section.locator("img").all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await context.close();
});
test("project interactions and case study links", async ({ page }) => {
  await page.goto("/");
  const demo = page.getByRole("group", {
    name: "PausePay illustrative workflow",
  });
  await demo.hover();
  await expect(demo.getByText("Found in message")).toBeVisible();
  await expect(demo.getByText("Review before paying", { exact: true })).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(demo.getByText("Hover to watch")).toBeVisible();
  await demo.hover();
  await expect(demo.getByText("Request", { exact: true })).toBeVisible();
  await page
    .getByRole("link", { name: "View case study for PausePay" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Backend verification" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Project repository" }),
  ).toHaveAttribute("href", "https://github.com/abhinavpanchagni/Pause-Pay");
  await page.screenshot({
    path: "test-results/case-pausepay.png",
    fullPage: true,
  });
});
test("research workspace streams an answer with a citation on keyboard focus", async ({ page }) => {
  await page.goto("/projects/spaceintel/");
  const demo = page.getByRole("group", { name: "SpaceIntel illustrative workflow" });
  await demo.getByRole("button", { name: "Preview SpaceIntel workflow" }).focus();
  await expect(demo.getByText("Passage selected")).toBeVisible();
  await expect(demo.getByText("Orbiter handbook · §2")).toBeVisible({ timeout: 6500 });
  await page.keyboard.press("Escape");
  await expect(demo.getByText("Ready for a question")).toBeVisible();
  await expect(page.getByRole("button", { name: "Run query" })).toHaveCount(0);
});
test("hovering a project before hydration starts its preview", async ({ page }) => {
  let release!: () => void;
  const scriptsReady = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/_next/static/**/*.js", async route => {
    await scriptsReady;
    await route.continue();
  });
  await page.goto("/#work", { waitUntil: "commit" });
  const demo = page.getByRole("group", { name: "SpaceIntel illustrative workflow" });
  try {
    await demo.hover();
  } finally {
    release();
  }
  await expect(demo.getByText("Orbiter handbook · §2")).toBeVisible({ timeout: 10000 });
});
test("touch starts the payment preview and the stars follow the viewport", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/projects/pausepay/");
  const demo = page.getByRole("group", { name: "PausePay illustrative workflow" });
  await demo.getByRole("button", { name: "Preview PausePay workflow" }).tap();
  await expect(demo.getByText("Flagged for review")).toBeVisible();
  await expect(page.locator(".starfield-layer")).toHaveCSS("position", "fixed");
  expect(await page.locator(".starfield-layer").evaluate(el => el.getBoundingClientRect().top)).toBe(0);
  await context.close();
});
test("resume, metadata, sitemap and assets are served", async ({ request }) => {
  const resume = await request.get("/resume/Abhinav-Panchagnula-Resume.pdf");
  expect(resume.status()).toBe(200);
  expect((await resume.body()).subarray(0, 4).toString()).toBe("%PDF");
  for (const url of [
    "/sitemap.xml",
    "/robots.txt",
    "/social-preview.png",
    "/icon.svg",
    "/art/spaceintel.svg",
    "/projects/spaceintel/",
    "/projects/pausepay/",
  ]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
});
test("email copy feedback", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "panchagnulaabhinav@gmail.com",
  );
});
for (const route of ["/", "/projects/spaceintel/", "/projects/pausepay/"]) {
  test("accessibility " + route, async ({ page }) => {
    await page.goto(route);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  });
}

test("portrait appears and star motion runs automatically", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: /starfield|star motion/i })).toHaveCount(0);
  const stars = page.locator(".starfield");
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    await page.emulateMedia({ reducedMotion });
    await expect(stars).toHaveCSS("animation-name", "star-drift");
    await expect(stars).toHaveCSS("animation-iteration-count", "infinite");
    await expect(stars).toHaveCSS("animation-play-state", "running");
  }
  await expect(page.getByAltText("Abhinav Panchagnula")).toBeVisible();
  await expect(page.locator("#about img")).toHaveCount(0);
  await expect(page.locator("#experience, #volunteering")).toHaveCount(0);
});

test("additional GitHub projects and contact actions", async ({ page }) => {
  await page.goto("/");
  for (const name of ["LexVaultAI", "BVRIT Hub", "Cinema Comes Home"]) {
    await expect(
      page.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(
    page.getByRole("link", { name: "Start a conversation" }),
  ).toHaveAttribute("href", "mailto:panchagnulaabhinav@gmail.com");
  await expect(page.locator(".repository-card")).toHaveCount(3);
});

test("lantern encounter leads through six scenes and dissolves into the portfolio", async ({ page }) => {
  await page.goto("/");
  const story = page.getByRole("region", { name: "Abhinav's journey" });
  for (const title of ["A light on the road", "A borrowed spark", "Build for the crossing", "Inside the mechanism", "Before we send the light"]) {
    await expect(story.getByRole("heading", { name: title })).toBeVisible();
    await story.getByRole("button", { name: "Next memory" }).click();
  }
  await expect(story.getByRole("heading", { name: "A way home" })).toBeVisible();
  await story.getByRole("button", { name: "Follow the light" }).click();
  await expect(page.locator("#hero-title")).toBeInViewport();
});

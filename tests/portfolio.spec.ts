import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test("responsive layout at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 960 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Engineeringintelligentsystems.",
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
test("mobile navigation and academic details", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Work", exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#work/);
  await page.locator("#education summary").first().click();
  await expect(page.getByText("CGPA · 7.75/10")).toBeVisible();
});
test("command palette keyboard navigation and focus return", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();
  await page.getByRole("combobox").fill("SpaceIntel");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/projects\/spaceintel/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "SpaceIntel.",
  );
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
test("project interactions and case study links", async ({ page }) => {
  await page.goto("/");
  const demo = page.getByRole("group", {
    name: "PausePay illustrative workflow",
  });
  await demo.getByRole("button", { name: "Alert", exact: true }).click();
  await expect(demo.getByText(/Review before paying/)).toBeVisible();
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

test("astronaut follows the pointer and star motion can be paused", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: "Pause starfield animation" }).click();
  await expect(
    page.getByRole("button", { name: "Play starfield animation" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.mouse.move(1200, 250);
  await expect
    .poll(async () =>
      page
        .locator(".orbital-scene")
        .evaluate((el) => el.style.getPropertyValue("--look-x")),
    )
    .not.toBe("");
  const lookRight = await page
    .locator(".orbital-scene")
    .evaluate((el) => el.style.getPropertyValue("--look-x"));
  await page.mouse.move(100, 650);
  await expect
    .poll(async () =>
      page
        .locator(".orbital-scene")
        .evaluate((el) => el.style.getPropertyValue("--look-x")),
    )
    .not.toBe(lookRight);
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

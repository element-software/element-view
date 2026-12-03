import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/why",
  "/features",
  "/privacy",
  "/compatibility",
  "/roadmap",
  "/open-source",
  "/beta",
];

for (const route of routes) {
  test(`${route} renders without horizontal overflow`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
  });
}

test("beta form fails closed when unconfigured", async ({ page }) => {
  await page.goto("/beta");
  await expect(
    page.getByRole("button", { name: "Submissions unavailable" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Registration is not collecting submissions yet."),
  ).toBeVisible();
});

test("beta API fails closed when unconfigured", async ({ request }) => {
  const response = await request.post("/api/beta", {
    data: { email: "test@example.com" },
  });
  expect(response.status()).toBe(503);
});

test("primary page landmarks are present", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});

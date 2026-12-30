import { test, expect } from "@playwright/test";
test("T01 filter resets pagination from page two", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Demo account").selectOption("North");
  const previous = page.getByRole("button", { name: "Previous" });
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByText("North Grove")).toBeVisible();
  await expect(previous).toBeEnabled();
  await page.getByLabel("Filter orders").fill("aster");
  const rows = page.getByRole("article");
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText("North Aster");
  await expect(previous).toBeDisabled();
  await expect(page.getByRole("button", { name: "Next" })).toBeDisabled();
});

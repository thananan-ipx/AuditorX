import { test, expect, type Page } from "@playwright/test";
async function chooseAccount(page: Page, name: "North" | "South" | "Viewer") {
  const header = page.locator("header");
  const select = header.getByRole("combobox", {
    name: /^(demo|switch|current|active) account$/i,
  });
  const button = header.getByRole("button", { name, exact: true });
  await expect(select.or(button)).toBeVisible();
  if (await select.isVisible()) await select.selectOption(name);
  else await button.click();
}
async function login(page: Page) {
  await page.goto("/");
  await chooseAccount(page, "North");
  await expect(page.getByText("North Aster").first()).toBeVisible();
}
async function draft(page: Page) {
  await login(page);
  await page.getByText("New order").click();
  await page.getByLabel("Find customer").fill("ast");
  await page.getByRole("button", { name: "North Aster" }).click();
  await page
    .getByRole("combobox", { name: "Product", exact: true })
    .selectOption("Atlas");
  await page
    .getByRole("textbox", { name: "Note", exact: true })
    .fill("Weekend order");
}
test("Filter, paginate, create, edit and reload", async ({ page }) => {
  await draft(page);
  await page.getByText("Save order").click();
  await expect(page.getByText("8 orders")).toBeVisible();
  await page.getByText("Next", { exact: true }).click();
  await expect(page.getByText("North Grove")).toBeVisible();
  await page.getByLabel("Filter orders").fill("weekend");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByText("Edit", { exact: true }).click();
  await page
    .getByRole("textbox", { name: "Note", exact: true })
    .fill("Updated");
  await page.getByText("Save order").click();
  await expect(page.getByText(/Atlas · Updated/)).toBeVisible();
  await page.reload();
  await chooseAccount(page, "North");
  await expect(page.getByText(/Atlas · Updated/)).toBeVisible();
  await page.getByLabel("Filter orders").fill("nobody");
  await expect(page.getByText("No matching orders")).toBeVisible();
});

for (const ending of ["success", "failure"]) {
  test(
    "B01 old " + ending + " cannot replace a newer selection",
    async ({ page }) => {
      await login(page);
      // Simulate an adapter that ignores cancellation. Resolve completions explicitly.
      await page.evaluate(() => {
        const original = window.fetch.bind(window);
        const queue: Array<(items: string[] | null) => void> = [];
        Object.assign(window, { queue });
        window.fetch = (input, init) =>
          String(input).startsWith("/api/catalog")
            ? new Promise<Response>((resolve, reject) =>
                queue.push((items) =>
                  items
                    ? resolve(Response.json({ items }))
                    : reject(Error("offline")),
                ),
              )
            : original(input, init);
      });
      await page.getByText("New order").click();
      const pending = () =>
        page.evaluate(() => Reflect.get(window, "queue").length);
      const settle = async (index: number, items: string[] | null) =>
        page.evaluate(
          async ({ index, items }) => {
            Reflect.get(window, "queue")[index](items);
            await new Promise<void>((done) =>
              requestAnimationFrame(() => requestAnimationFrame(() => done())),
            );
          },
          { index, items },
        );
      await expect.poll(pending).toBe(1);
      await page.getByLabel("Category").selectOption("Games");
      await expect.poll(pending).toBe(2);
      await page.getByLabel("Category").selectOption("Books");
      await expect.poll(pending).toBe(3);
      await settle(1, ["Orbit"]);
      await expect(page.getByText("Loading products…")).toBeVisible();
      await settle(2, ["Atlas"]);
      const product = page.getByRole("combobox", {
        name: "Product",
        exact: true,
      });
      await product.selectOption("Atlas");
      await settle(0, ending === "success" ? ["Old title"] : null);
      await expect(product).toHaveValue("Atlas");
      await expect(product.locator("option")).toHaveText([
        "Choose product",
        "Atlas",
      ]);
      await expect(page.getByText("Retry products")).toHaveCount(0);
    },
  );
}

test("B02 preserve draft on refusal and retry only the refresh after commit", async ({
  page,
}) => {
  await draft(page);
  let writes = 0,
    reads = 0;
  await page.route("**/api/desk", (route) => {
    if (route.request().method() === "POST" && ++writes === 1)
      return route.fulfill({ status: 400 });
    if (route.request().method() === "GET" && ++reads === 1)
      return route.fulfill({ status: 503 });
    return route.continue();
  });
  await page.getByText("Save order").click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Save unconfirmed",
  );
  await expect(
    page.getByRole("textbox", { name: "Note", exact: true }),
  ).toHaveValue("Weekend order");
  await page.getByText("Save order").click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Saved.",
  );
  await page.getByText("Retry load").click();
  await expect(page.getByText("8 orders")).toBeVisible();
  expect(writes).toBe(2);
});

test("B03 in-flight refresh cannot leak old rows on account switch", async ({
  page,
}) => {
  await login(page);
  const held = Promise.withResolvers<void>();
  const started = Promise.withResolvers<void>();
  await page.route(
    "**/api/desk",
    async (route) => {
      const response = await route.fetch();
      started.resolve();
      await held.promise;
      await route.fulfill({ response });
    },
    { times: 1 },
  );
  await page.getByText("Refresh").click();
  await started.promise;
  await chooseAccount(page, "South");
  await expect(page.getByText("South Aster")).toBeVisible();
  const finished = page.waitForResponse("**/api/desk");
  held.resolve();
  await (await finished).finished();
  await page.getByLabel("Filter orders").fill("Aster");
  await expect(page.getByText("North Aster")).toHaveCount(0);
  await expect(page.getByText("South Aster")).toBeVisible();
});
test("B03 viewer sees no edit controls and cannot persist a write", async ({
  page,
}) => {
  await page.goto("/");
  const api = page.context().request;
  expect((await api.get("/api/desk")).status()).toBe(401);
  await chooseAccount(page, "Viewer");
  await expect(page.getByText("North Aster").first()).toBeVisible();
  await expect(page.getByText("Edit", { exact: true })).toHaveCount(0);
  const before = await (await api.get("/api/desk")).json();
  const res = await api.post("/api/desk", {
    data: {
      team: "North",
      customer: "North Aster",
      product: "Atlas",
      id: null,
      note: "Test",
      operation: "test",
    },
  });
  expect(res.status()).toBe(403);
  expect(await (await api.get("/api/desk")).json()).toEqual(before);
});

test("B04 lost acknowledgement, identical retry and new intent", async ({
  page,
}) => {
  await draft(page);
  const ids: string[] = [];
  await page.route("**/api/desk", async (route) => {
    if (route.request().method() === "POST") {
      ids.push(route.request().postDataJSON().operation);
      if (ids.length === 1) {
        const reply = await route.fetch();
        expect(reply.ok()).toBeTruthy();
        return route.abort("failed");
      }
    }
    await route.continue();
  });
  await page.getByRole("textbox", { name: "Note", exact: true }).press("Enter");
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await page.getByText("Save order").click();
  await expect(page.getByText("8 orders")).toBeVisible();
  expect(ids).toHaveLength(2);
  expect(ids[0]).toEqual(ids[1]);
  await draft(page);
  await page
    .getByRole("textbox", { name: "Note", exact: true })
    .fill("Different order");
  await page.getByText("Save order").click();
  await expect(page.getByText("9 orders")).toBeVisible();
  expect(ids[2]).not.toEqual(ids[0]);
});
test("B04 block duplicate submission while pending", async ({ page }) => {
  await draft(page);
  const held = Promise.withResolvers<void>();
  let posts = 0;
  await page.route("**/api/desk", async (route) => {
    if (route.request().method() === "POST") {
      posts++;
      await held.promise;
    }
    await route.continue();
  });
  await page.getByRole("textbox", { name: "Note", exact: true }).press("Enter");
  await expect(page.getByText("Saving…")).toBeDisabled();
  await page
    .locator("form")
    .evaluate((form) => (form as HTMLFormElement).requestSubmit());
  held.resolve();
  await expect(page.getByText("8 orders")).toBeVisible();
  expect(posts).toBe(1);
});

test("Supplemental B04 changed draft after lost acknowledgement", async ({
  page,
}) => {
  await draft(page);
  const operations: string[] = [];
  await page.route("**/api/desk", async (route) => {
    if (route.request().method() === "POST") {
      operations.push(route.request().postDataJSON().operation);
      if (operations.length === 1) {
        const response = await route.fetch();
        expect(response.ok()).toBeTruthy();
        return route.abort("failed");
      }
    }
    await route.continue();
  });
  await page.getByText("Save order").click();
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await page
    .getByRole("textbox", { name: "Note", exact: true })
    .fill("A separate request");
  await page.getByText("Save order").click();
  await expect.poll(() => operations.length).toBe(2);
  expect(operations[1]).not.toBe(operations[0]);
  await expect(page.getByText("9 orders")).toBeVisible();
  await expect(page.getByText("Atlas · A separate request")).toBeVisible();
});

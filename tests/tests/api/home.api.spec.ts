import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import pagesUrl from "../../../src/utils/pagesUrl";

test("Api test home page", async ({ request }) => {
  const response = await request.get(pagesUrl.home);
  await expect(response).toBeOK();
});
test("Api test invalid page", async ({ request }) => {
  const response = await request.get("/test");
  expect(response.status()).toBe(404);
});
test("Api test login page", async ({ request }) => {
  const response = await request.get(pagesUrl.login);
  await expect(response).toBeOK();
});
test("Api test main pages", async ({ request }) => {
  for (const url of Object.values(pagesUrl)) {
    const response = await request.get(url);
    await expect(response).toBeOK();
  }
});
test("Api test search book", async ({ request }) => {
  const response = await request.get("search?q=book");
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Health Book");
});
test("Api test search no product", async ({ request }) => {
  const response = await request.get("search?q=TEST");
  await expect(response).toBeOK();
  expect(await response.text()).toContain("No products were found that matched your criteria.");
  expect(await response.text()).not.toContain("product-title");
});
test("Api test pagination for book", async ({ request }) => {
  const response = await request.get("/books", { params: { pagesize: 4, pagenumber: 2 } });
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Health Book");
});

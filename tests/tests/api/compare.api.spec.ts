import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

test("Api test empty compare list", async ({ request }) => {
  const response = await request.get("/compareproducts");
  await expect(response).toBeOK();
  expect(await response.text()).toContain("You have no items to compare.");
});
test("Api test add two products to compare list", async ({ request }) => {
  await expect(await request.get("/compareproducts/add/13")).toBeOK();
  const response = await request.get("/compareproducts/add/45");
  await expect(response).toBeOK();
  expect(response.url()).toContain("/compareproducts");
  const html = await response.text();
  expect(html).toContain('href="/computing-and-internet"');
  expect(html).toContain('href="/fiction"');
});
test("Api test clear compare list", async ({ request }) => {
  const added = await request.get("/compareproducts/add/13");
  expect(await added.text()).not.toContain("You have no items to compare.");
  const response = await request.get("/clearcomparelist");
  await expect(response).toBeOK();
  expect(await response.text()).toContain("You have no items to compare.");
});
test("Api test add nonexistent product to compare list", async ({ request }) => {
  const response = await request.get("/compareproducts/add/999999", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers()["location"]).toBe("/");
});

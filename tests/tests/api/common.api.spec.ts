import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

const statesUrl = "/country/getstatesbycountryid";

test("Api test states of USA", async ({ request }) => {
  const response = await request.get(statesUrl, {
    params: { countryId: 1, addEmptyStateIfRequired: true },
  });
  await expect(response).toBeOK();
  expect(response.headers()["content-type"]).toContain("application/json");
  const states = await response.json();
  expect(states).toContainEqual({ id: 9, name: "California" });
  for (const state of states) {
    expect(state).toEqual({ id: expect.any(Number), name: expect.any(String) });
  }
});
test("Api test country without states", async ({ request }) => {
  const response = await request.get(statesUrl, {
    params: { countryId: 86, addEmptyStateIfRequired: true },
  });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual([{ id: 0, name: "Other (Non US)" }]);
});
test("Api test subscribe to newsletter with invalid email", async ({ request }) => {
  const response = await request.post("/subscribenewsletter", { form: { email: "invalidemail" } });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual({ Success: false, Result: "Enter valid email" });
});
for (const url of ["/news", "/blog", "/contactus", "/sitemap", "/newproducts"]) {
  test(`Api test information page ${url}`, async ({ request }) => {
    const response = await request.get(url);
    await expect(response).toBeOK();
    expect(response.headers()["content-type"]).toContain("text/html");
  });
}
for (const url of ["/newproducts/rss", "/news/rss/1"]) {
  test(`Api test rss feed ${url}`, async ({ request }) => {
    const response = await request.get(url);
    await expect(response).toBeOK();
    expect(response.headers()["content-type"]).toContain("application/rss+xml");
    expect(await response.text()).toContain("<rss");
  });
}

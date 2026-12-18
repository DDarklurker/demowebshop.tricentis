import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { getPrices, getProductTitles } from "../../../src/helpers/parseHtml";

test("Api test sort books by price: low to high", async ({ request }) => {
  const response = await request.get("/books", { params: { orderby: 10, pagesize: 12 } });
  await expect(response).toBeOK();
  const prices = getPrices(await response.text());
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
test("Api test sort books by price: high to low", async ({ request }) => {
  const response = await request.get("/books", { params: { orderby: 11, pagesize: 12 } });
  await expect(response).toBeOK();
  const prices = getPrices(await response.text());
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});
test("Api test filter books by price under 25", async ({ request }) => {
  const response = await request.get("/books", { params: { price: "-25" } });
  await expect(response).toBeOK();
  const html = await response.text();
  const prices = getPrices(html);
  expect(prices.length).toBeGreaterThan(0);
  expect(Math.max(...prices)).toBeLessThanOrEqual(25);
  expect(getProductTitles(html)).not.toContain("Science");
});
test("Api test filter books without matching products", async ({ request }) => {
  const response = await request.get("/books", { params: { price: "25-50" } });
  await expect(response).toBeOK();
  expect(getProductTitles(await response.text())).toHaveLength(0);
});
test("Api test page size limits number of books", async ({ request }) => {
  const response = await request.get("/books", { params: { pagesize: 4 } });
  await expect(response).toBeOK();
  expect(getProductTitles(await response.text())).toHaveLength(4);
});
test("Api test pages of books have different products", async ({ request }) => {
  const firstPage = await request.get("/books", { params: { pagesize: 4, pagenumber: 1 } });
  const secondPage = await request.get("/books", { params: { pagesize: 4, pagenumber: 2 } });
  await expect(firstPage).toBeOK();
  await expect(secondPage).toBeOK();
  const firstTitles = getProductTitles(await firstPage.text());
  const secondTitles = getProductTitles(await secondPage.text());
  expect(secondTitles.length).toBeGreaterThan(0);
  expect(firstTitles.filter((title) => secondTitles.includes(title))).toEqual([]);
});
test("Api test product detail page", async ({ request }) => {
  const response = await request.get("/computing-and-internet");
  await expect(response).toBeOK();
  expect(await response.text()).toContain("<title>Demo Web Shop. Computing and Internet</title>");
});
for (const query of ["", "ab"]) {
  test(`Api test search with too short query: "${query}"`, async ({ request }) => {
    const response = await request.get("/search", { params: { q: query } });
    await expect(response).toBeOK();
    expect(await response.text()).toContain("minimum length is 3 characters");
  });
}
test("Api test autocomplete returns matching product", async ({ request }) => {
  const response = await request.get("/catalog/searchtermautocomplete", {
    params: { term: "book" },
  });
  await expect(response).toBeOK();
  expect(await response.json()).toContainEqual(
    expect.objectContaining({ label: "Health Book", producturl: "/health" }),
  );
});
test("Api test autocomplete is case-insensitive", async ({ request }) => {
  const url = "/catalog/searchtermautocomplete";
  const lowerCase = await (await request.get(url, { params: { term: "computer" } })).json();
  const upperCase = await (await request.get(url, { params: { term: "COMPUTER" } })).json();
  expect(lowerCase.length).toBeGreaterThan(0);
  expect(upperCase).toEqual(lowerCase);
});
test("Api test autocomplete without matches", async ({ request }) => {
  const response = await request.get("/catalog/searchtermautocomplete", {
    params: { term: "zzzqq" },
  });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual([]);
});

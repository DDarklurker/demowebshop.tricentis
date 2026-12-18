import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { getItemIds } from "../../../src/helpers/parseHtml";
import pagesUrl from "../../../src/utils/pagesUrl";

test("Api test add product to wishlist", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/14/2/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.message).toContain("wishlist");
  expect(body.updatetopwishlistsectionhtml).toBe("(1)");
  const wishlist = await request.get(pagesUrl.wishlist);
  expect(getItemIds(await wishlist.text())).toHaveLength(1);
});
test("Api test add product with disabled wishlist", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/13/2/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toEqual(["Wishlist is disabled for this product"]);
});
test("Api test empty wishlist", async ({ request }) => {
  const response = await request.get(pagesUrl.wishlist);
  await expect(response).toBeOK();
  expect(await response.text()).toContain("The wishlist is empty!");
});
test("Api test wishlist does not change cart", async ({ request }) => {
  await expect(await request.post("/addproducttocart/catalog/14/2/1")).toBeOK();
  const response = await request.get(pagesUrl.cart);
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Your Shopping Cart is empty!");
});

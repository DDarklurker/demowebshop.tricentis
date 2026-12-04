import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

test("Api test add product to cart", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/13/1/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.message).toContain("The product has been added");
  expect(body.updatetopcartsectionhtml).toBe("(1)");
});

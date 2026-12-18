import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { getItemIds } from "../../../src/helpers/parseHtml";
import pagesUrl from "../../../src/utils/pagesUrl";

const addBookUrl = "/addproducttocart/catalog/13/1";

test("Api test add product to cart", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/13/1/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.message).toContain("The product has been added");
  expect(body.updatetopcartsectionhtml).toBe("(1)");
});
test("Api test add several products to cart", async ({ request }) => {
  await expect(await request.post("/addproducttocart/catalog/13/1/1")).toBeOK();
  const response = await request.post("/addproducttocart/catalog/45/1/2");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.updatetopcartsectionhtml).toBe("(3)");
  expect(body.updateflyoutcartsectionhtml).toContain("Computing and Internet");
  expect(body.updateflyoutcartsectionhtml).toContain("Fiction");
});
test("Api test add maximum allowed quantity to cart", async ({ request }) => {
  const response = await request.post(`${addBookUrl}/10000`);
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.updatetopcartsectionhtml).toBe("(10000)");
});
test("Api test add more than maximum quantity to cart", async ({ request }) => {
  const response = await request.post(`${addBookUrl}/10001`);
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toEqual(["The maximum quantity allowed for purchase is 10000."]);
});
for (const quantity of ["-1", "abc"]) {
  test(`Api test add product with invalid quantity: ${quantity}`, async ({ request }) => {
    const response = await request.post(`${addBookUrl}/${quantity}`);
    expect(response.status()).toBe(404);
  });
}
test("Api test add product with quantity 0 from detail page", async ({ request }) => {
  const response = await request.post("/addproducttocart/details/13/1", {
    form: { "addtocart_13.EnteredQuantity": 0 },
  });
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toEqual(["Quantity should be positive"]);
});
test("Api test add product with quantity 3 from detail page", async ({ request }) => {
  const response = await request.post("/addproducttocart/details/13/1", {
    form: { "addtocart_13.EnteredQuantity": 3 },
  });
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.updatetopcartsectionhtml).toBe("(3)");
});
test("Api test add nonexistent product to cart", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/999999/1/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toBe("No product found with the specified ID");
});
test("Api test add to cart with GET method", async ({ request }) => {
  const response = await request.get("/addproducttocart/catalog/13/1/1");
  expect(response.status()).toBe(404);
});
test("Api test product with attributes redirects to detail page", async ({ request }) => {
  const response = await request.post("/addproducttocart/catalog/72/1/1");
  await expect(response).toBeOK();
  expect(await response.json()).toEqual({ redirect: "/build-your-cheap-own-computer" });
});
test("Api test add product without required attributes", async ({ request }) => {
  const response = await request.post("/addproducttocart/details/72/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toEqual([
    "Please select Processor",
    "Please select RAM",
    "Please select HDD",
  ]);
});
test("Api test add gift card without required fields", async ({ request }) => {
  const response = await request.post("/addproducttocart/details/2/1");
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toEqual([
    "Enter valid recipient name",
    "Enter valid recipient email",
    "Enter valid sender name",
    "Enter valid sender email",
  ]);
});
test("Api test add gift card with valid fields", async ({ request }) => {
  const response = await request.post("/addproducttocart/details/2/1", {
    form: {
      "giftcard_2.RecipientName": "Recipient",
      "giftcard_2.RecipientEmail": "recipient@example.com",
      "giftcard_2.SenderName": "Sender",
      "giftcard_2.SenderEmail": "sender@example.com",
      "giftcard_2.Message": "Test",
      "addtocart_2.EnteredQuantity": 1,
    },
  });
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.updatetopcartsectionhtml).toBe("(1)");
});
test("Api test empty cart", async ({ request }) => {
  const response = await request.get(pagesUrl.cart);
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Your Shopping Cart is empty!");
});
test("Api test update quantity in cart", async ({ request }) => {
  await expect(await request.post(`${addBookUrl}/1`)).toBeOK();
  const [itemId] = getItemIds(await (await request.get(pagesUrl.cart)).text());
  const response = await request.post(pagesUrl.cart, {
    form: { [`itemquantity${itemId}`]: 3, updatecart: "Update shopping cart" },
  });
  await expect(response).toBeOK();
  expect(await response.text()).toContain('<span class="product-subtotal">30.00</span>');
});
test("Api test remove product from cart", async ({ request }) => {
  await expect(await request.post(`${addBookUrl}/1`)).toBeOK();
  const [itemId] = getItemIds(await (await request.get(pagesUrl.cart)).text());
  const response = await request.post(pagesUrl.cart, {
    form: {
      removefromcart: itemId,
      [`itemquantity${itemId}`]: 1,
      updatecart: "Update shopping cart",
    },
  });
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Your Shopping Cart is empty!");
});
test("Api test carts of two guests are isolated", async ({ request, playwright, baseURL }) => {
  await expect(await request.post(`${addBookUrl}/1`)).toBeOK();
  const secondGuest = await playwright.request.newContext({ baseURL });
  const response = await secondGuest.get(pagesUrl.cart);
  await expect(response).toBeOK();
  expect(await response.text()).toContain("Your Shopping Cart is empty!");
  await secondGuest.dispose();
});
test("Api test checkout with empty cart redirects to cart", async ({ request }) => {
  const response = await request.get("/checkout", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers()["location"]).toBe(pagesUrl.cart);
});

import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
test.describe("Cart: @cart", async () => {
  test("Test Case 1 @smoke: add product to cart from category(Book - Computing and Internet)", async ({
    app: { homePage, product, shoppingCartPage },
    cleanCart,
  }) => {
    await homePage.open();
    await homePage.catalogComponent.booksTab.click();
    await product.categoryProductsComponent.addToCartByName("Computing and Internet");
    await expect(homePage.headerComponent.productHasBeenAdded).toContainText(
      "The product has been added to your",
    );
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await homePage.headerComponent.clickShoppingCartTab();
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("1");
  });
  test("Test Case 2 @smoke: add product to cart from detail product(Book - Computing and Internet)", async ({
    app: { homePage, product, productDetailPage, shoppingCartPage },
    cleanCart,
  }) => {
    await homePage.open();
    await homePage.catalogComponent.booksTab.click();
    await product.openProductDetailsByName("Computing and Internet");
    await productDetailPage.addToCartButton.click();
    await expect(homePage.headerComponent.productHasBeenAdded).toContainText(
      "The product has been added to your",
    );
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await homePage.headerComponent.clickShoppingCartTab();
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("1");
  });
  test("Test Case 3 @smoke: remove one added product from cart", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
    await shoppingCartPage.removeCheckbox.check();
    await shoppingCartPage.updateCartButton.click();
    await expect(shoppingCartPage.cartItem).toHaveCount(0);
  });
  test("Test Case 5 @functional: item total and sub-total are updated after changing quantity", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    const unitPrice = Number(await shoppingCartPage.itemUnitPrice.innerText());
    const expectedTotal = (unitPrice * 3).toFixed(2);
    await shoppingCartPage.itemQuantityText.fill("3");
    await shoppingCartPage.updateCartButton.click();
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("3");
    await expect(shoppingCartPage.itemSubtotal).toHaveText(expectedTotal);
    await expect(shoppingCartPage.cartSubTotal).toHaveText(expectedTotal);
  });
  test("Test Case 6 @boundary: product is removed when quantity is 0", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.cartItem).toHaveCount(1);
    await shoppingCartPage.itemQuantityText.fill("0");
    await shoppingCartPage.updateCartButton.click();
    await expect(shoppingCartPage.cartItem).toHaveCount(0);
    await expect(shoppingCartPage.emptyCartMessage).toContainText("Your Shopping Cart is empty!");
  });
  test("Test Case 7 @functional: remove one of two products from cart", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const firstResponse = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(firstResponse).toBeOK();
    const secondResponse = await page.request.post("/addproducttocart/catalog/45/1/1");
    await expect(secondResponse).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.cartItem).toHaveCount(2);
    await shoppingCartPage.itemByName("Fiction").getByRole("checkbox").check();
    await shoppingCartPage.updateCartButton.click();
    await expect(shoppingCartPage.cartItem).toHaveCount(1);
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
  });
  test("Test Case 8 @functional: sub-total is the sum of two different products", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const firstResponse = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(firstResponse).toBeOK();
    const secondResponse = await page.request.post("/addproducttocart/catalog/45/1/1");
    await expect(secondResponse).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.cartItem).toHaveCount(2);
    await expect(shoppingCartPage.headerComponent.shoppingCartTabCounter).toHaveText("(2)");
    const prices = await shoppingCartPage.itemSubtotal.allInnerTexts();
    const expectedTotal = prices.reduce((sum, price) => sum + Number(price), 0).toFixed(2);
    await expect(shoppingCartPage.cartSubTotal).toHaveText(expectedTotal);
  });
  test("Test Case 9 @functional: adding the same product twice increases its quantity", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const firstResponse = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(firstResponse).toBeOK();
    const secondResponse = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(secondResponse).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.cartItem).toHaveCount(1);
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("2");
    await expect(shoppingCartPage.headerComponent.shoppingCartTabCounter).toHaveText("(2)");
  });
  test("Test Case 10 @validation: checkout without accepting terms of service", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await shoppingCartPage.checkoutButton.click();
    await expect(shoppingCartPage.termsOfServiceWarning).toBeVisible();
    await expect(shoppingCartPage.termsOfServiceWarning).toContainText(
      "Please accept the terms of service before the next step.",
    );
    await shoppingCartPage.verifyUrl();
  });
  test("Test Case 11 @validation: apply invalid discount code", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await shoppingCartPage.discountCodePlaceholder.fill("INVALID");
    await shoppingCartPage.discountApplyButton.click();
    await expect(shoppingCartPage.discountMessage).toContainText(
      "The coupon code you entered couldn't be applied to your order",
    );
  });
  test("Test Case 12 @validation: apply invalid gift card code", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await shoppingCartPage.giftCardPlaceholder.fill("INVALID");
    await shoppingCartPage.giftApplyButton.click();
    await expect(shoppingCartPage.giftCardMessage).toContainText(
      "The coupon code you entered couldn't be applied to your order",
    );
  });
});

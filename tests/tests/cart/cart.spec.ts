import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import pagesUrl from "../../../src/utils/pagesUrl";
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
  test.only("Test Case 4 @smoke: add product to cart from detail product(Book - Computing and Internet)", async ({
    page,
    app: { shoppingCartPage },
    cleanCart,
  }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemCartName).toHaveText("Computing and Internet");
    await shoppingCartPage.itemQuantityText.fill("3");
    
    await shoppingCartPage.updateCartButton.click();
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("3");
    await expect(shoppingCartPage.cartItem).toHaveCount(1);
  });
});

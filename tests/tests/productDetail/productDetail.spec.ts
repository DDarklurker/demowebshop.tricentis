import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

// Numbers of test cases are the same as in test-cases/product.md
test.describe("Product: @product", async () => {
  test("Test Case 2 @ui: Product list card elements in category", async ({ page }) => {
    await page.goto("/books");
    const cards = page.locator(".product-grid .item-box");
    await expect(cards).not.toHaveCount(0);
    for (const card of await cards.all()) {
      await expect(card.locator(".picture img")).toBeVisible();
      await expect(card.locator(".product-title a")).toHaveText(/\S/);
      await expect(card.locator(".actual-price")).toHaveText(/^\d+\.\d{2}$/);
      await expect(card.locator(".rating")).toBeVisible();
    }
  });
  test("Test Case 3 @navigation: Navigate to Product Details Page from list", async ({
    page,
    app: { product, productDetailPage },
  }) => {
    await page.goto("/books");
    await product.categoryProductsComponent.openDetailsByName("Health Book");
    await expect(page).toHaveURL("/health");
    await expect(page).toHaveTitle("Demo Web Shop. Health Book");
    await expect(productDetailPage.productName).toHaveText("Health Book");
    await expect(productDetailPage.breadcrumb).toHaveText("Home / Books / Health Book");
  });
  test("Test Case 4 @ui: PDP elements", async ({ app: { productDetailPage } }) => {
    await productDetailPage.open("/health");
    await expect(productDetailPage.mainImage).toBeVisible();
    await expect(productDetailPage.price).toHaveText(/\d+\.\d{2}/);
    await expect(productDetailPage.quantityInput).toHaveValue("1");
    await expect(productDetailPage.rating).toBeVisible();
    await expect(productDetailPage.addToCartButton).toBeVisible();
    await expect(productDetailPage.addToWishlistButton).toBeVisible();
    await expect(productDetailPage.addToCompareButton).toBeVisible();
    await expect(productDetailPage.emailFriendButton).toBeVisible();
    await expect(productDetailPage.tags).not.toHaveCount(0);
  });
  test("Test Case 7 @validation: Attribute selection required", async ({
    app: { homePage, productDetailPage, notification },
  }) => {
    await productDetailPage.open("/build-your-own-computer");
    await productDetailPage.addToCartButton.click();
    await expect(notification.message).toHaveText("Please select HDD");
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(0)");
  });
  test("Test Case 8 @functional: Quantity increase/decrease", async ({
    app: { homePage, productDetailPage, shoppingCartPage },
  }) => {
    await productDetailPage.open("/health");
    const price = Number((await productDetailPage.price.innerText()).trim());
    await productDetailPage.quantityInput.fill("3");
    await productDetailPage.addToCartButton.click();
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(3)");
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemQuantityText).toHaveValue("3");
    await expect(shoppingCartPage.itemSubtotal).toHaveText((price * 3).toFixed(2));
  });
  for (const quantity of ["0", "-1", "abc", ""]) {
    test(`Test Case 9 @validation: Invalid quantity "${quantity}"`, async ({
      app: { homePage, productDetailPage, notification },
    }) => {
      await productDetailPage.open("/health");
      await productDetailPage.quantityInput.fill(quantity);
      await productDetailPage.addToCartButton.click();
      await expect(notification.message).toHaveText("Quantity should be positive");
      await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(0)");
    });
  }
  test("Test Case 15 @functional: Image gallery and zoom on PDP", async ({
    app: { productDetailPage },
  }) => {
    await productDetailPage.open("/build-your-own-computer");
    await productDetailPage.thumbnails.nth(1).click();
    await expect(productDetailPage.zoomedImage).toBeVisible();
    await expect(productDetailPage.zoomCounter).toHaveText("2 of 3");
    await productDetailPage.zoomNextButton.click();
    await expect(productDetailPage.zoomCounter).toHaveText("3 of 3");
    await productDetailPage.zoomCloseButton.click();
    await expect(productDetailPage.zoomedImage).toBeHidden();
  });
  test("Test Case 16 @content: Product description", async ({ app: { productDetailPage } }) => {
    await productDetailPage.open("/smartphone");
    await expect(productDetailPage.shortDescription).toHaveText(/\S/);
    await expect(productDetailPage.fullDescription).toHaveText(/\S/);
  });
  test("Test Case 17 @reviews: Guest can not write a review", async ({ app: { formsPage } }) => {
    test.slow(); // the page loads all reviews at once
    await formsPage.open("/productreviews/14");
    await expect(formsPage.summaryError).toHaveText("Only registered users can write reviews");
    await expect(formsPage.reviewTitle).toBeDisabled();
  });
  test("Test Case 18 @gift-cards: $25 Virtual Gift Card", async ({
    app: { homePage, productDetailPage, notification, shoppingCartPage },
  }) => {
    await productDetailPage.open("/25-virtual-gift-card");
    await productDetailPage.addToCartButton.click();
    for (const error of [
      "Enter valid recipient name",
      "Enter valid recipient email",
      "Enter valid sender name",
      "Enter valid sender email",
    ]) {
      await expect(notification.root).toContainText(error);
    }
    await productDetailPage.fillGiftCard(
      "Recipient",
      "recipient@example.com",
      "Sender",
      "sender@example.com",
    );
    await productDetailPage.addToCartButton.click();
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemCartName).toHaveText("$25 Virtual Gift Card");
    await expect(shoppingCartPage.itemSubtotal).toHaveText("25.00");
  });
  test("Test Case 19 @digital-downloads: Digital products", async ({
    page,
    app: { homePage, product, shoppingCartPage },
  }) => {
    await page.goto("/digital-downloads");
    await product.categoryProductsComponent.addToCartByName("3rd Album");
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemCartName).toHaveText("3rd Album");
    await expect(shoppingCartPage.estimateShippingButton).toHaveCount(0);
  });
  test("Test Case 20 @stock: Availability display", async ({ app: { productDetailPage } }) => {
    await productDetailPage.open("/smartphone");
    await expect(productDetailPage.availability).toHaveText("In stock");
  });
  test("Test Case 21 @price: Price in cart includes selected attribute", async ({
    page,
    app: { homePage, productDetailPage, shoppingCartPage },
  }) => {
    await productDetailPage.open("/build-your-cheap-own-computer");
    const basePrice = Number((await productDetailPage.price.innerText()).trim());
    await page.getByLabel("Fast [+100.00]").check();
    await productDetailPage.addToCartButton.click();
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await shoppingCartPage.open();
    await expect(shoppingCartPage.cartItem).toContainText("Processor: Fast [+100.00]");
    await expect(shoppingCartPage.itemUnitPrice).toHaveText((basePrice + 100).toFixed(2));
  });
  test("Test Case 22 @navigation: Breadcrumbs and back to category", async ({
    page,
    app: { productDetailPage, categoryPage },
  }) => {
    await productDetailPage.open("/smartphone");
    await productDetailPage.breadcrumbLinks.filter({ hasText: "Cell phones" }).click();
    await expect(page).toHaveURL("/cell-phones");
    await expect(categoryPage.title).toHaveText("Cell phones");
  });
  test("Test Case 23 @email: Guest can not email a friend", async ({
    page,
    app: { productDetailPage, formsPage },
  }) => {
    await productDetailPage.open("/health");
    await productDetailPage.emailFriendButton.click();
    await expect(page).toHaveURL(/\/productemailafriend\/\d+/);
    await formsPage.sendButton.click();
    await expect(formsPage.fieldErrors).toHaveText(["Enter friend's email", "Enter your email"]);
    await formsPage.friendEmail.fill("friend@example.com");
    await formsPage.yourEmail.fill("guest@example.com");
    await formsPage.sendButton.click();
    await expect(formsPage.summaryError).toHaveText(
      "Only registered customers can use email a friend feature",
    );
  });
  test("Test Case 24 @accessibility: Image ALT on PDP", async ({ app: { productDetailPage } }) => {
    await productDetailPage.open("/smartphone");
    await expect(productDetailPage.mainImage).toHaveAttribute("alt", "Picture of Smartphone");
  });
  test("Test Case 30 @boundary: Quantity above maximum", async ({
    app: { homePage, productDetailPage, notification },
  }) => {
    await productDetailPage.open("/health");
    await productDetailPage.quantityInput.fill("10001");
    await productDetailPage.addToCartButton.click();
    await expect(notification.message).toHaveText(
      "The maximum quantity allowed for purchase is 10000.",
    );
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(0)");
  });
  test("Test Case 31 @integration: Related products", async ({
    page,
    app: { productDetailPage },
  }) => {
    await productDetailPage.open("/black-white-diamond-heart");
    const related = productDetailPage.relatedProducts.first();
    const name = await related.innerText();
    await related.click();
    await expect(page).not.toHaveURL("/black-white-diamond-heart");
    await expect(productDetailPage.productName).toHaveText(name);
  });
  test("Test Case 34 @error-handling @mock: Server error on Add to cart", async ({
    page,
    app: { homePage, productDetailPage },
  }) => {
    await page.route("**/addproducttocart/**", (route) => route.fulfill({ status: 500 }));
    await productDetailPage.open("/health");
    const dialogMessage = new Promise<string>((resolve) =>
      page.once("dialog", async (dialog) => {
        resolve(dialog.message());
        await dialog.accept();
      }),
    );
    await productDetailPage.addToCartButton.click();
    expect(await dialogMessage).toContain("Failed to add the product to the cart.");
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(0)");
  });
  test("Test Case 36 @navigation: Browser Back from PDP", async ({
    page,
    app: { product, productDetailPage, categoryPage },
  }) => {
    await page.goto("/books?pagesize=4&orderby=10");
    const names = await categoryPage.getProductNames();
    await product.openProductDetailsByName(names[0]);
    await expect(productDetailPage.productName).toHaveText(names[0]);
    await page.goBack();
    await expect(page).toHaveURL("/books?pagesize=4&orderby=10");
    await expect(categoryPage.productNames).toHaveText(names);
  });
  test("Test Case 38 @functional: Quick add to cart on Home", async ({
    app: { homePage, product, notification },
  }) => {
    await homePage.open();
    await product.categoryProductsComponent.addToCartByName("14.1-inch Laptop");
    await expect(notification.message).toHaveText(
      "The product has been added to your shopping cart",
    );
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
  });
  test("Test Case 39 @consistency: Price consistency across list/PDP/cart", async ({
    page,
    app: { homePage, product, productDetailPage, shoppingCartPage },
  }) => {
    await page.goto("/books");
    const card = await product.categoryProductsComponent.itemByName("Health Book");
    const price = await card.locator(".actual-price").innerText();
    await product.categoryProductsComponent.openDetailsByName("Health Book");
    await expect(productDetailPage.price).toHaveText(price);
    await productDetailPage.addToCartButton.click();
    await expect(homePage.headerComponent.shoppingCartTabCounter).toHaveText("(1)");
    await shoppingCartPage.open();
    await expect(shoppingCartPage.itemUnitPrice).toHaveText(price);
  });
  test("Test Case 40 @tags: Browse by popular tag", async ({
    page,
    app: { homePage, sidebar, categoryPage },
  }) => {
    await homePage.open();
    await sidebar.tag("apparel").click();
    await expect(page).toHaveURL(/\/producttag\/\d+\/apparel/);
    await expect(categoryPage.title).toHaveText("Products tagged with 'apparel'");
    await expect(categoryPage.productNames).not.toHaveCount(0);
  });
  test("Test Case 41 @functional: Recently viewed products", async ({
    page,
    app: { productDetailPage, categoryPage },
  }) => {
    await productDetailPage.open("/health");
    await productDetailPage.open("/smartphone");
    await page.goto("/recentlyviewedproducts");
    await expect(categoryPage.productNames).toHaveText(["Smartphone", "Health Book"]);
  });
});

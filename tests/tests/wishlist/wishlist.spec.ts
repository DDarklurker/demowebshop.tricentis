import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

const addHeartUrl = "/addproducttocart/catalog/14/2/1";
const heartName = "Black & White Diamond Heart";

test.describe("Wishlist: @wishlist", async () => {
  test("Test Case 1 @smoke: add product to wishlist from detail page", async ({
    app: { homePage, productDetailPage, notification, wishlistPage },
  }) => {
    await productDetailPage.open("/black-white-diamond-heart");
    await productDetailPage.addToWishlistButton.click();
    await expect(notification.message).toHaveText("The product has been added to your wishlist");
    await expect(homePage.headerComponent.wishlistTab).toContainText("(1)");
    await homePage.headerComponent.clickWishlistTab();
    await expect(wishlistPage.itemNames).toHaveText(heartName);
  });
  test("Test Case 2 @ui: empty wishlist", async ({ app: { wishlistPage } }) => {
    await wishlistPage.open();
    await expect(wishlistPage.pageBody).toContainText("The wishlist is empty!");
  });
  test("Test Case 3 @functional: remove product from wishlist", async ({
    page,
    app: { wishlistPage },
  }) => {
    await expect(await page.request.post(addHeartUrl)).toBeOK();
    await wishlistPage.open();
    await expect(wishlistPage.items).toHaveCount(1);
    await wishlistPage.removeProductFromWishlist();
    await expect(wishlistPage.pageBody).toContainText("The wishlist is empty!");
  });
  test("Test Case 4 @functional: change quantity in wishlist", async ({
    page,
    app: { wishlistPage },
  }) => {
    await expect(await page.request.post(addHeartUrl)).toBeOK();
    await wishlistPage.open();
    const price = Number(await wishlistPage.itemSubtotal.innerText());
    await wishlistPage.quantityWishProduct.fill("2");
    await wishlistPage.clickUpdateWishlistButton();
    await expect(wishlistPage.itemSubtotal).toHaveText((price * 2).toFixed(2));
    await expect(wishlistPage.quantityWishProduct).toHaveValue("2");
  });
  test("Test Case 5 @functional: move product from wishlist to cart", async ({
    page,
    app: { homePage, wishlistPage, shoppingCartPage },
  }) => {
    await expect(await page.request.post(addHeartUrl)).toBeOK();
    await wishlistPage.open();
    await wishlistPage.addProductToCart();
    await shoppingCartPage.verifyUrl();
    await expect(shoppingCartPage.itemCartName).toHaveText(heartName);
    await expect(homePage.headerComponent.wishlistTab).toContainText("(0)");
  });
  test("Test Case 6 @functional: another guest opens shared wishlist", async ({
    page,
    browser,
    app: { wishlistPage },
  }) => {
    await expect(await page.request.post(addHeartUrl)).toBeOK();
    await wishlistPage.open();
    const sharedPath = await wishlistPage.shareLinkWishProduct.getAttribute("href");
    const anotherContext = await browser.newContext();
    const anotherPage = await anotherContext.newPage();
    await anotherPage.goto(new URL(sharedPath ?? "", page.url()).href);
    await expect(anotherPage.locator(".cart-item-row .product a")).toHaveText(heartName);
    await expect(anotherPage.locator("[name='removefromcart']")).toHaveCount(0);
    await anotherContext.close();
  });
});

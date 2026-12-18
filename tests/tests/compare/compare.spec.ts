import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

test.describe("Compare products: @compare", async () => {
  test("Test Case 1 @smoke: compare two products", async ({
    app: { productDetailPage, comparePage },
  }) => {
    await productDetailPage.open("/health");
    await productDetailPage.addToCompareButton.click();
    await comparePage.verifyUrl();
    await productDetailPage.open("/fiction");
    await productDetailPage.addToCompareButton.click();
    await comparePage.verifyUrl();
    await expect(comparePage.productNames).toHaveText(["Fiction", "Health Book"]);
    await expect(comparePage.prices).toHaveText(["24.00", "10.00"]);
  });
  test("Test Case 2 @functional: remove one product from compare list", async ({
    page,
    app: { comparePage },
  }) => {
    await page.request.get("/compareproducts/add/13");
    await page.request.get("/compareproducts/add/45");
    await comparePage.open();
    await expect(comparePage.productNames).toHaveCount(2);
    await comparePage.removeButtons.first().click();
    await expect(comparePage.productNames).toHaveText(["Computing and Internet"]);
  });
  test("Test Case 3 @functional: clear compare list", async ({ page, app: { comparePage } }) => {
    await page.request.get("/compareproducts/add/13");
    await comparePage.open();
    await expect(comparePage.productNames).toHaveCount(1);
    await comparePage.clearListButton.click();
    await expect(comparePage.content).toContainText("You have no items to compare.");
  });
});

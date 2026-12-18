import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import pagesUrl from "../../../src/utils/pagesUrl";

test.describe("Search: @search", async () => {
  test("Test Case 1 @smoke: search product from header", async ({
    page,
    app: { homePage, searchPage },
  }) => {
    await homePage.open();
    await homePage.searchComponent.searchProduct("computer");
    await expect(page).toHaveURL(/\/search\?q=computer/);
    await expect(searchPage.keywordInput).toHaveValue("computer");
    await expect(searchPage.productNames).not.toHaveCount(0);
    for (const name of await searchPage.productNames.allInnerTexts()) {
      expect(name.toLowerCase()).toContain("computer");
    }
  });
  test("Test Case 2 @functional: search is case-insensitive", async ({
    page,
    app: { searchPage },
  }) => {
    await page.goto(`${pagesUrl.search}?q=fiction`);
    await expect(searchPage.productNames).not.toHaveCount(0);
    const names = await searchPage.productNames.allInnerTexts();
    await page.goto(`${pagesUrl.search}?q=FICTION`);
    await expect(searchPage.productNames).toHaveText(names);
  });
  test("Test Case 3 @functional: search without results", async ({
    app: { homePage, searchPage },
  }) => {
    await homePage.open();
    await homePage.searchComponent.searchProduct("zzzqq");
    await expect(searchPage.results).toContainText(
      "No products were found that matched your criteria.",
    );
    await expect(searchPage.productNames).toHaveCount(0);
  });
  test("Test Case 4 @boundary: search with too short keyword", async ({
    app: { homePage, searchPage },
  }) => {
    await homePage.open();
    await homePage.searchComponent.searchProduct("ab");
    await expect(searchPage.results).toContainText("Search term minimum length is 3 characters");
  });
  test("Test Case 5 @validation: search with empty keyword", async ({
    page,
    app: { homePage },
  }) => {
    await homePage.open();
    const dialogMessage = new Promise<string>((resolve) =>
      page.once("dialog", async (dialog) => {
        resolve(dialog.message());
        await dialog.accept();
      }),
    );
    await homePage.searchComponent.clickSearchButton();
    expect(await dialogMessage).toBe("Please enter some search keyword");
    await expect(page).toHaveURL(pagesUrl.home);
  });
  test("Test Case 6 @functional: open product from autocomplete", async ({
    page,
    app: { homePage, productDetailPage },
  }) => {
    await homePage.open();
    await homePage.searchComponent.searchPlaceholder.click();
    await homePage.searchComponent.searchPlaceholder.pressSequentially("health", { delay: 50 });
    await page.locator(".ui-autocomplete li", { hasText: "Health Book" }).click();
    await expect(page).toHaveURL("/health");
    await expect(productDetailPage.productName).toHaveText("Health Book");
  });
  test("Test Case 7 @functional: advanced search by category and price", async ({
    page,
    app: { searchPage },
  }) => {
    await page.goto(`${pagesUrl.search}?q=computer`);
    await expect(searchPage.advancedSearchBlock).toBeHidden();
    await searchPage.advancedSearchCheckbox.check();
    await expect(searchPage.advancedSearchBlock).toBeVisible();
    await searchPage.categorySelect.selectOption({ label: "Computers" });
    await searchPage.subCategoriesCheckbox.check();
    await searchPage.priceFrom.fill("1000");
    await searchPage.priceTo.fill("2000");
    await searchPage.searchButton.click();
    await expect(page).toHaveURL(/Pf=1000&Pt=2000/);
    await expect(searchPage.productNames).not.toHaveCount(0);
    for (const price of await searchPage.productPrices.allInnerTexts()) {
      expect(Number(price)).toBeGreaterThanOrEqual(1000);
      expect(Number(price)).toBeLessThanOrEqual(2000);
    }
  });
});

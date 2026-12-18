import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { PageSize } from "../../../src/pages/products/categoryPage";
import { parentCategories, productCategories } from "../../../src/utils/categories";

// The only category with several pages for the default page size
const bigCategoryUrl = "/apparel-shoes";

test.describe("Catalog: @catalog", async () => {
  for (const { name, url, tab, parentTab, breadcrumb } of productCategories) {
    test(`Test Case 1 @smoke: open category ${name} from menu`, async ({
      page,
      app: { homePage, categoryPage },
    }) => {
      await homePage.open();
      if (parentTab) await homePage.catalogComponent[parentTab].click();
      await homePage.catalogComponent[tab].click();
      await expect(page).toHaveURL(url);
      await expect(categoryPage.title).toHaveText(name);
      await expect(categoryPage.breadcrumb).toHaveText(breadcrumb);
      await expect(categoryPage.productNames).not.toHaveCount(0);
    });
  }

  for (const { name, url, tab, breadcrumb, subCategories } of parentCategories) {
    test(`Test Case 2 @smoke: category ${name} shows subcategories`, async ({
      page,
      app: { homePage, categoryPage },
    }) => {
      await homePage.open();
      await homePage.catalogComponent[tab].click();
      await expect(page).toHaveURL(url);
      await expect(categoryPage.title).toHaveText(name);
      await expect(categoryPage.breadcrumb).toHaveText(breadcrumb);
      await expect(categoryPage.subCategoryNames).toHaveText(subCategories);
      await expect(categoryPage.productNames).toHaveCount(0);
    });
  }

  test("Test Case 3 @functional: sort products by price", async ({
    page,
    app: { categoryPage },
  }) => {
    await categoryPage.open(bigCategoryUrl);
    await categoryPage.sortSelect.selectOption({ label: "Price: Low to High" });
    await expect(page).toHaveURL(/orderby=10/);
    const ascending = await categoryPage.getPrices();
    expect(ascending.length).toBeGreaterThan(1);
    expect(ascending).toEqual([...ascending].sort((a, b) => a - b));
    await categoryPage.sortSelect.selectOption({ label: "Price: High to Low" });
    await expect(page).toHaveURL(/orderby=11/);
    const descending = await categoryPage.getPrices();
    expect(descending.length).toBeGreaterThan(1);
    expect(descending).toEqual([...descending].sort((a, b) => b - a));
  });

  test("Test Case 4 @functional: sort products by name", async ({
    page,
    app: { categoryPage },
  }) => {
    await categoryPage.open(bigCategoryUrl);
    await categoryPage.sortSelect.selectOption({ label: "Name: A to Z" });
    await expect(page).toHaveURL(/orderby=5/);
    const ascending = await categoryPage.getProductNames();
    expect(ascending.length).toBeGreaterThan(1);
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b, "en")));
    await categoryPage.sortSelect.selectOption({ label: "Name: Z to A" });
    await expect(page).toHaveURL(/orderby=6/);
    const descending = await categoryPage.getProductNames();
    expect(descending.length).toBeGreaterThan(1);
    expect(descending).toEqual([...descending].sort((a, b) => b.localeCompare(a, "en")));
  });

  test("Test Case 5 @ui: switch between grid and list view", async ({ app: { categoryPage } }) => {
    await categoryPage.open(bigCategoryUrl);
    await expect(categoryPage.productGrid).toBeVisible();
    await categoryPage.viewModeSelect.selectOption({ label: "List" });
    await expect(categoryPage.productList).toBeVisible();
    await expect(categoryPage.productGrid).toHaveCount(0);
    await categoryPage.viewModeSelect.selectOption({ label: "Grid" });
    await expect(categoryPage.productGrid).toBeVisible();
    await expect(categoryPage.productList).toHaveCount(0);
  });
});

test.describe("Catalog pagination: @catalog @pagination", async () => {
  for (const size of ["4", "8", "12"] as PageSize[]) {
    test(`Test Case 6 @functional: display ${size} products per page`, async ({
      app: { categoryPage },
    }) => {
      await categoryPage.open(bigCategoryUrl);
      await categoryPage.selectPageSize(size);
      await expect(categoryPage.productNames).toHaveCount(Number(size));
    });
  }

  test("Test Case 7 @navigation: go to next and previous page", async ({
    app: { categoryPage },
  }) => {
    await categoryPage.open(bigCategoryUrl);
    await expect(categoryPage.currentPage).toHaveText("1");
    const firstPageLinks = await categoryPage.getProductLinks();
    const firstPageNames = await categoryPage.getProductNames();
    await categoryPage.nextPageButton.click();
    await expect(categoryPage.currentPage).toHaveText("2");
    const secondPageLinks = await categoryPage.getProductLinks();
    expect(secondPageLinks.length).toBeGreaterThan(0);
    expect(secondPageLinks.filter((link) => firstPageLinks.includes(link))).toEqual([]);
    await categoryPage.previousPageButton.click();
    await expect(categoryPage.currentPage).toHaveText("1");
    await expect(categoryPage.productNames).toHaveText(firstPageNames);
  });

  test("Test Case 8 @navigation: open page by its number", async ({ app: { categoryPage } }) => {
    await categoryPage.open(bigCategoryUrl);
    await categoryPage.selectPageSize("4");
    await categoryPage.pageNumberButton(3).click();
    await expect(categoryPage.currentPage).toHaveText("3");
    await expect(categoryPage.productNames).toHaveCount(4);
  });

  test("Test Case 9 @ui: previous and next buttons on first and last page", async ({
    app: { categoryPage },
  }) => {
    await categoryPage.open(bigCategoryUrl);
    await expect(categoryPage.previousPageButton).toHaveCount(0);
    await expect(categoryPage.nextPageButton).toBeVisible();
    await categoryPage.collectLinksFromAllPages();
    await expect(categoryPage.previousPageButton).toBeVisible();
    await expect(categoryPage.nextPageButton).toHaveCount(0);
  });

  test("Test Case 10 @functional: page size and sorting are kept on next page", async ({
    page,
    app: { categoryPage },
  }) => {
    await categoryPage.open(bigCategoryUrl);
    await categoryPage.selectPageSize("4");
    await categoryPage.sortSelect.selectOption({ label: "Price: Low to High" });
    await expect(page).toHaveURL(/orderby=10/);
    const firstPagePrices = await categoryPage.getPrices();
    await categoryPage.nextPageButton.click();
    await expect(categoryPage.currentPage).toHaveText("2");
    await expect(categoryPage.productNames).toHaveCount(4);
    await expect(categoryPage.pageSizeSelect.locator("option:checked")).toHaveText("4");
    await expect(categoryPage.sortSelect.locator("option:checked")).toHaveText(
      "Price: Low to High",
    );
    const prices = [...firstPagePrices, ...(await categoryPage.getPrices())];
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("Test Case 11 @ui: pager is hidden when all products fit on one page", async ({
    app: { categoryPage },
  }) => {
    await categoryPage.open("/notebooks");
    await expect(categoryPage.productNames).not.toHaveCount(0);
    await expect(categoryPage.pagerItems).toHaveCount(0);
  });

  for (const { name, url } of productCategories) {
    test(`Test Case 12 @functional: ${name} - every product is shown once on all pages`, async ({
      app: { categoryPage },
    }) => {
      await categoryPage.open(url);
      const expectedLinks = await categoryPage.collectLinksFromAllPages();
      expect(expectedLinks.length).toBeGreaterThan(0);
      await categoryPage.open(url);
      await categoryPage.selectPageSize("4");
      const links = await categoryPage.collectLinksFromAllPages();
      expect(new Set(links).size).toBe(links.length);
      expect([...links].sort()).toEqual([...expectedLinks].sort());
    });
  }
});

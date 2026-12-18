import { expect } from "@playwright/test";
import { PageHolder } from "../../abstract/abstract";
import { step } from "../../helpers/decorators/step";

export type PageSize = "4" | "8" | "12";

export class CategoryPage extends PageHolder {
  readonly title = this.page.locator(".page-title h1");
  readonly breadcrumb = this.page.locator(".breadcrumb");
  readonly subCategoryNames = this.page.locator(".sub-category-item .title a");
  readonly productNames = this.page.locator(".product-title a");
  readonly productPrices = this.page.locator(".item-box .actual-price");
  readonly productList = this.page.locator(".product-list");
  readonly productGrid = this.page.locator(".product-grid");
  readonly viewModeSelect = this.page.locator("#products-viewmode");
  readonly sortSelect = this.page.locator("#products-orderby");
  readonly pageSizeSelect = this.page.locator("#products-pagesize");
  readonly pager = this.page.locator(".pager");
  readonly pagerItems = this.pager.locator("li");
  readonly currentPage = this.pager.locator(".current-page");
  readonly nextPageButton = this.pager.locator(".next-page a");
  readonly previousPageButton = this.pager.locator(".previous-page a");

  pageNumberButton(pageNumber: number) {
    return this.pager.locator(".individual-page a").getByText(String(pageNumber), { exact: true });
  }

  async open(url: string) {
    await this.page.goto(url);
  }

  @step("Select number of products per page")
  async selectPageSize(size: PageSize) {
    await this.pageSizeSelect.selectOption({ label: size });
    await expect(this.page).toHaveURL(new RegExp(`pagesize=${size}(&|$)`));
  }

  async getProductNames() {
    return (await this.productNames.allInnerTexts()).map((name) => name.trim());
  }

  async getPrices() {
    return (await this.productPrices.allInnerTexts()).map(Number);
  }

  /** Links are unique, names are not: the shop has two different "Music 2" products. */
  async getProductLinks() {
    return this.productNames.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? ""),
    );
  }

  @step("Collect product links from all pages")
  async collectLinksFromAllPages() {
    const links = await this.getProductLinks();
    for (let pageNumber = 2; (await this.nextPageButton.count()) > 0; pageNumber++) {
      await this.nextPageButton.click();
      await expect(this.currentPage).toHaveText(String(pageNumber));
      links.push(...(await this.getProductLinks()));
    }
    return links;
  }
}

import { AbstractPage } from "../../abstract/abstract";
import pagesUrl from "../../utils/pagesUrl";

export class SearchPage extends AbstractPage {
  readonly url = pagesUrl.search;
  readonly keywordInput = this.page.locator("#Q");
  readonly advancedSearchCheckbox = this.page.locator("#As");
  readonly advancedSearchBlock = this.page.locator("#advanced-search-block");
  readonly categorySelect = this.page.locator("#Cid");
  readonly subCategoriesCheckbox = this.page.locator("#Isc");
  readonly priceFrom = this.page.locator("#Pf");
  readonly priceTo = this.page.locator("#Pt");
  readonly searchButton = this.page.locator(".search-input .search-button");
  readonly results = this.page.locator(".search-results");
  readonly productNames = this.results.locator(".product-title a");
  readonly productPrices = this.results.locator(".actual-price");
}

import { AbstractPage } from "../../abstract/abstract";
import pagesUrl from "../../utils/pagesUrl";

export class ComparePage extends AbstractPage {
  readonly url = pagesUrl.compare;
  readonly content = this.page.locator(".compare-products-page .page-body");
  readonly productNames = this.page.locator(".compare-products-table .product-name a");
  readonly prices = this.page.locator(".compare-products-table .product-price td.a-center");
  readonly removeButtons = this.page.locator(".compare-products-table .remove-button");
  readonly clearListButton = this.page.locator(".clear-list");
}

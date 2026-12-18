import { AbstractPage } from "../../abstract/abstract";
import pagesUrl from "../../utils/pagesUrl";

export class Wishlist extends AbstractPage {
  readonly url = pagesUrl.wishlist;
  readonly wishlistContent = this.page.locator(".wishlist-content");
  readonly removeCheckbox = this.page.locator("input[name='removefromcart']");
  readonly updateWishlistButton = this.page.locator("input[name='updatecart']");
  readonly addToCartCheckbox = this.page.locator("input[name='addtocart']");
  readonly addToCartButton = this.page.locator("input[name='addtocartbutton']");
  readonly items = this.page.locator(".wishlist-content .cart-item-row");
  readonly itemNames = this.items.locator(".product a");
  readonly itemSubtotal = this.items.locator(".product-subtotal");
  readonly pageBody = this.page.locator(".wishlist-page .page-body");
  readonly shareLinkWishProduct = this.page.locator("a.share-link");
  readonly quantityWishProduct = this.page.locator("input.qty-input");
  async clickShareLinkWishProduct() {
    await this.shareLinkWishProduct.click();
  }
  async clickUpdateWishlistButton() {
    await this.updateWishlistButton.click();
  }
  async clickRemoveCheckbox() {
    await this.removeCheckbox.click();
  }
  async clickAddToCartCheckbox() {
    await this.addToCartCheckbox.click();
  }
  async clickQuantityWishProduct() {
    await this.quantityWishProduct.click();
  }
  async removeProductFromWishlist() {
    await this.clickRemoveCheckbox();
    await this.clickUpdateWishlistButton();
  }
  async addProductToCart() {
    await this.clickAddToCartCheckbox();
    await this.addToCartButton.click();
  }
  async updateQuantityWishProduct() {
    await this.clickQuantityWishProduct();
  }
}

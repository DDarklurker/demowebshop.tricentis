import { PageHolder } from "../../abstract/abstract";

export class ProductDetailPage extends PageHolder {
  readonly productName = this.page.locator("h1");
  readonly addToCartButton = this.page.locator('[id^="add-to-cart-button"]');
  readonly breadcrumb = this.page.locator(".breadcrumb");
  readonly breadcrumbLinks = this.breadcrumb.locator("a");
  readonly mainImage = this.page.locator(".gallery .picture img");
  readonly thumbnails = this.page.locator(".picture-thumbs a");
  readonly zoomedImage = this.page.locator("img.mfp-img");
  readonly zoomCounter = this.page.locator(".mfp-counter");
  readonly zoomNextButton = this.page.locator(".mfp-arrow-right");
  readonly zoomCloseButton = this.page.locator(".mfp-close");
  readonly shortDescription = this.page.locator(".short-description");
  readonly fullDescription = this.page.locator(".full-description");
  readonly availability = this.page.locator(".stock .value");
  readonly price = this.page.locator(".product-price [itemprop='price']");
  readonly quantityInput = this.page.locator(".add-to-cart-panel .qty-input");
  readonly addToWishlistButton = this.page.locator('[id^="add-to-wishlist-button"]');
  readonly addToCompareButton = this.page.locator(".add-to-compare-list-button");
  readonly emailFriendButton = this.page.locator(".email-a-friend-button");
  readonly addReviewLink = this.page.getByRole("link", { name: "Add your review" });
  readonly rating = this.page.locator(".product-reviews-overview .rating");
  readonly tags = this.page.locator(".product-tags-list a");
  readonly relatedProducts = this.page.locator(".related-products-grid .product-title a");

  async open(url: string) {
    await this.page.goto(url);
  }
  async fillGiftCard(recipientName: string, recipientEmail: string, name: string, email: string) {
    await this.page.locator(".recipient-name").fill(recipientName);
    await this.page.locator(".recipient-email").fill(recipientEmail);
    await this.page.locator(".sender-name").fill(name);
    await this.page.locator(".sender-email").fill(email);
  }
}

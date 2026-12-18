import { AbstractPage } from "../../abstract/abstract";
import { HeaderComponent } from "../../components/headerComponent";
import { step } from "../../helpers/decorators/step";
import pagesUrl from "../../utils/pagesUrl";

export class ShoppingCartPage extends AbstractPage {
  readonly headerComponent = new HeaderComponent(this.page);
  url = pagesUrl.cart;
  readonly cartItem = this.page.locator(' [class="cart-item-row"]');
  readonly itemCartName = this.cartItem.locator(".product-name");
  readonly removeCheckbox = this.cartItem.locator('[type="checkbox"]');
  readonly itemQuantityText = this.cartItem.locator(' [name*="itemquantity"]');
  readonly itemUnitPrice = this.cartItem.locator(".product-unit-price");
  readonly itemSubtotal = this.cartItem.locator(".product-subtotal");
  readonly cartSubTotal = this.page.locator(".cart-total .product-price").first();
  readonly emptyCartMessage = this.page.locator(".order-summary-content");
  readonly checkoutButton = this.page.locator("#checkout");
  readonly continueShopButton = this.page.locator('input[name="continueshopping"]');
  readonly updateCartButton = this.page.locator("input[name='updatecart']");
  readonly editItemButton = this.page.locator("[class=edit-item]");
  readonly termSofserviceCheckbox = this.page.locator("#termsofservice");
  readonly discountCodePlaceholder = this.page.locator("input[name=discountcouponcode]");
  readonly discountApplyButton = this.page.locator("input[name=applydiscountcouponcode]");
  readonly giftCardPlaceholder = this.page.locator("input[name=giftcardcouponcode]");
  readonly giftApplyButton = this.page.locator("input[name=applygiftcardcouponcode]");
  readonly discountMessage = this.page.locator(".coupon-box .message");
  readonly giftCardMessage = this.page.locator(".giftcard-box .message");
  readonly termsOfServiceWarning = this.page.locator("#terms-of-service-warning-box");
  readonly shippingCountry = this.page.locator("#CountryId");
  readonly shippingState = this.page.locator("#StateProvinceId");
  readonly shippingZip = this.page.locator("#ZipPostalCode");
  readonly estimateShippingButton = this.page.locator("input[name=estimateshipping]");
  readonly shippingResults = this.page.locator(".shipping-results li");

  itemByName(name: string) {
    return this.cartItem.filter({ hasText: name });
  }

  async clickOnAllRemoveCheckbox() {
    for (const checkbox of await this.removeCheckbox.all()) {
      await checkbox.check();
    }
  }

  @step("Remove all items in cart")
  async clearCart() {
    await this.open();
    if ((await this.cartItem.count()) > 0) {
      await this.clickOnAllRemoveCheckbox();
      await this.updateCartButton.click();
    }
    await this.open();
  }
}

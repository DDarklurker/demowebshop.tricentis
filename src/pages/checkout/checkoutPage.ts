import { expect } from "@playwright/test";
import { AbstractPage } from "../../abstract/abstract";
import { step } from "../../helpers/decorators/step";
import pagesUrl from "../../utils/pagesUrl";

type CheckoutStep = "billing" | "shipping" | "shipping-method" | "payment-method" | "payment-info";

export interface Address {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  address: string;
  zip: string;
  phone: string;
}

export class CheckoutPage extends AbstractPage {
  readonly url = pagesUrl.checkout;
  readonly checkoutAsGuestButton = this.page.locator(".checkout-as-guest-button");
  readonly fieldErrors = this.page.locator(".field-validation-error");
  readonly billingForm = this.page.locator("#checkout-step-billing");
  readonly billingInfo = this.page.locator(".billing-info");
  readonly shippingInfo = this.page.locator(".shipping-info");
  readonly orderTotals = this.page.locator("#checkout-step-confirm-order .cart-total");
  readonly orderProducts = this.page.locator(
    "#checkout-step-confirm-order .cart-item-row .product",
  );
  readonly shippingBackLink = this.page.locator("#shipping-buttons-container .back-link a");
  // Do not click this button in tests: it creates a real order
  readonly confirmButton = this.page.locator("#confirm-order-buttons-container input");

  continueButton(stepName: CheckoutStep) {
    return this.page.locator(`#${stepName}-buttons-container input[value="Continue"]`);
  }

  @step("Fill billing address")
  async fillBillingAddress(address: Address) {
    const field = (name: string) => this.page.locator(`#BillingNewAddress_${name}`);
    await field("FirstName").fill(address.firstName);
    await field("LastName").fill(address.lastName);
    await field("Email").fill(address.email);
    await field("CountryId").selectOption({ label: address.country });
    await field("City").fill(address.city);
    await field("Address1").fill(address.address);
    await field("ZipPostalCode").fill(address.zip);
    await field("PhoneNumber").fill(address.phone);
  }

  @step("Select shipping method")
  async selectShippingMethod(name: string) {
    await this.page.locator("#checkout-step-shipping-method").getByLabel(name).check();
  }

  @step("Select payment method")
  async selectPaymentMethod(name: string) {
    await this.page.locator("#checkout-step-payment-method").getByLabel(name).check();
  }

  @step("Open checkout as a guest")
  async openAsGuest() {
    await this.page.goto(pagesUrl.checkoutAsGuest);
    await this.checkoutAsGuestButton.click();
    await expect(this.page).toHaveURL(this.url);
    await expect(this.continueButton("billing")).toBeVisible();
  }
}

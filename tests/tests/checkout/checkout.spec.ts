import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { Address } from "../../../src/pages/checkout/checkoutPage";
import pagesUrl from "../../../src/utils/pagesUrl";

const address: Address = {
  firstName: "Test",
  lastName: "User",
  email: "guest@example.com",
  country: "Ukraine",
  city: "Kyiv",
  address: "Street 1",
  zip: "01001",
  phone: "123456",
};

// The tests stop before "Confirm": the site is public and the button creates a real order
test.describe("Checkout: @checkout", async () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.request.post("/addproducttocart/catalog/13/1/1");
    await expect(response).toBeOK();
  });

  test("Test Case 1 @smoke: guest goes from cart to checkout", async ({
    page,
    app: { shoppingCartPage, checkoutPage, loginPage },
  }) => {
    await shoppingCartPage.open();
    await shoppingCartPage.termSofserviceCheckbox.check();
    await shoppingCartPage.checkoutButton.click();
    await expect(page).toHaveURL(pagesUrl.checkoutAsGuest);
    await expect(loginPage.loginButton).toBeVisible();
    await checkoutPage.checkoutAsGuestButton.click();
    await checkoutPage.verifyUrl();
  });
  test("Test Case 2 @validation: empty billing address", async ({ app: { checkoutPage } }) => {
    await checkoutPage.openAsGuest();
    await checkoutPage.continueButton("billing").click();
    await expect(checkoutPage.fieldErrors).toHaveText([
      "First name is required.",
      "Last name is required.",
      "Email is required.",
      "Country is required.",
      "City is required",
      "Street address is required",
      "Zip / postal code is required",
      "Phone is required",
    ]);
  });
  test("Test Case 3 @validation: invalid email in billing address", async ({
    app: { checkoutPage },
  }) => {
    await checkoutPage.openAsGuest();
    await checkoutPage.fillBillingAddress({ ...address, email: "invalidemail" });
    await checkoutPage.continueButton("billing").click();
    await expect(checkoutPage.fieldErrors).toHaveText(["Wrong email"]);
  });
  test("Test Case 4 @navigation: go back to billing address", async ({ app: { checkoutPage } }) => {
    await checkoutPage.openAsGuest();
    await checkoutPage.fillBillingAddress(address);
    await checkoutPage.continueButton("billing").click();
    await expect(checkoutPage.continueButton("shipping")).toBeVisible();
    await checkoutPage.shippingBackLink.click();
    await expect(checkoutPage.billingForm).toBeVisible();
    await expect(checkoutPage.continueButton("shipping")).toBeHidden();
  });

  const payments = [
    { name: "Cash On Delivery", fee: "7.00", total: "17.00" },
    { name: "Check / Money Order", fee: "5.00", total: "15.00" },
  ];
  for (const { name, fee, total } of payments) {
    test(`Test Case 5 @e2e: order summary with payment by ${name}`, async ({
      app: { checkoutPage },
    }) => {
      test.slow(); // five steps, each one is a request to the server
      await checkoutPage.openAsGuest();
      await checkoutPage.fillBillingAddress(address);
      await checkoutPage.continueButton("billing").click();
      await checkoutPage.continueButton("shipping").click();
      await checkoutPage.selectShippingMethod("Next Day Air");
      await checkoutPage.continueButton("shipping-method").click();
      await checkoutPage.selectPaymentMethod(name);
      await checkoutPage.continueButton("payment-method").click();
      await checkoutPage.continueButton("payment-info").click();
      await expect(checkoutPage.confirmButton).toBeVisible();
      await expect(checkoutPage.billingInfo).toContainText(address.email);
      await expect(checkoutPage.billingInfo).toContainText(name);
      await expect(checkoutPage.shippingInfo).toContainText(address.address);
      await expect(checkoutPage.shippingInfo).toContainText("Next Day Air");
      await expect(checkoutPage.orderProducts).toContainText("Computing and Internet");
      await expect(checkoutPage.orderTotals).toContainText(fee);
      await expect(checkoutPage.orderTotals).toContainText(total);
    });
  }

  test("Test Case 6 @functional: estimate shipping in cart", async ({
    app: { shoppingCartPage },
  }) => {
    await shoppingCartPage.open();
    await shoppingCartPage.shippingCountry.selectOption({ label: "United States" });
    await expect(
      shoppingCartPage.shippingState.locator("option", { hasText: "New York" }),
    ).toHaveCount(1);
    await shoppingCartPage.shippingState.selectOption({ label: "New York" });
    await shoppingCartPage.shippingZip.fill("10001");
    await shoppingCartPage.estimateShippingButton.click();
    await expect(shoppingCartPage.shippingResults).toContainText([
      "Ground",
      "Next Day Air",
      "2nd Day Air",
      "In-Store Pickup",
    ]);
  });
});

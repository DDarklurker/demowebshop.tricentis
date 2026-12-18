import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";

// Only reading and validation: the tests do not change data of the account
test.describe("Account: @account", async () => {
  test("Test Case 1 @smoke: customer info is filled in", async ({
    app: { homePage, accountPage },
  }) => {
    await accountPage.open();
    await expect(accountPage.title).toHaveText("My account - Customer info");
    await expect(accountPage.email).toHaveValue(process.env.LOGIN as string);
    await expect(homePage.headerComponent.logoutTab).toBeVisible();
  });
  const sections = [
    { link: "Addresses", url: "/customer/addresses" },
    { link: "Orders", url: "/customer/orders" },
    { link: "Back in stock subscriptions", url: "/customer/backinstocksubscriptions" },
    { link: "Reward points", url: "/customer/rewardpoints" },
    { link: "Change password", url: "/customer/changepassword" },
  ];
  for (const { link, url } of sections) {
    test(`Test Case 2 @navigation: open section ${link}`, async ({
      page,
      app: { accountPage },
    }) => {
      await accountPage.open();
      await accountPage.menuLink(link).click();
      await expect(page).toHaveURL(url);
      await expect(accountPage.title).toHaveText(`My account - ${link}`);
    });
  }
  test("Test Case 3 @validation: save customer info with empty names", async ({
    page,
    app: { accountPage },
  }) => {
    // Safety net: even if the validation breaks, the account is not changed
    await page.route("**/customer/info", (route) =>
      route.request().method() === "POST" ? route.abort() : route.continue(),
    );
    await accountPage.open();
    await accountPage.firstName.fill("");
    await accountPage.lastName.fill("");
    await accountPage.saveInfoButton.click();
    await expect(accountPage.fieldErrors).toHaveText([
      "First name is required.",
      "Last name is required.",
    ]);
  });
  test("Test Case 4 @validation: change password with empty fields", async ({
    page,
    app: { accountPage },
  }) => {
    await page.goto("/customer/changepassword");
    await accountPage.changePasswordButton.click();
    await expect(accountPage.fieldErrors).toHaveText([
      "Old password is required.",
      "New password is required.",
      "Password is required.",
    ]);
  });
  test("Test Case 5 @validation: new passwords do not match", async ({
    page,
    app: { accountPage },
  }) => {
    await page.goto("/customer/changepassword");
    await accountPage.oldPassword.fill("incorrect_password");
    await accountPage.newPassword.fill("123456");
    await accountPage.confirmNewPassword.fill("654321");
    await accountPage.changePasswordButton.click();
    await expect(accountPage.fieldErrors).toHaveText([
      "The new password and confirmation password do not match.",
    ]);
  });
  test("Test Case 6 @validation: add empty address", async ({ page, app: { accountPage } }) => {
    await page.goto("/customer/addresses");
    await accountPage.addAddressButton.click();
    await expect(page).toHaveURL("/customer/addressadd");
    await accountPage.saveAddressButton.click();
    await expect(
      accountPage.fieldErrors.filter({ hasText: "First name is required." }),
    ).toHaveCount(1);
    await expect(accountPage.fieldErrors.filter({ hasText: "Phone is required" })).toHaveCount(1);
  });
});

import { AbstractPage } from "../../abstract/abstract";
import pagesUrl from "../../utils/pagesUrl";

export class AccountPage extends AbstractPage {
  readonly url = pagesUrl.profile;
  readonly title = this.page.locator(".page-title h1");
  readonly firstName = this.page.locator("#FirstName");
  readonly lastName = this.page.locator("#LastName");
  readonly email = this.page.locator("#Email");
  readonly saveInfoButton = this.page.locator("[name='save-info-button']");
  readonly oldPassword = this.page.locator("#OldPassword");
  readonly newPassword = this.page.locator("#NewPassword");
  readonly confirmNewPassword = this.page.locator("#ConfirmNewPassword");
  readonly changePasswordButton = this.page.locator("input[value='Change password']");
  readonly addAddressButton = this.page.locator(".add-address-button");
  readonly saveAddressButton = this.page.locator(".save-address-button");
  readonly fieldErrors = this.page.locator(".field-validation-error");
  menuLink(name: string) {
    return this.page.locator(".block-account-navigation").getByRole("link", { name, exact: true });
  }
}

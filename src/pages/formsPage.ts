import { PageHolder } from "../abstract/abstract";

/** Simple pages with one form: contact us, email a friend, product review. */
export class FormsPage extends PageHolder {
  readonly sendButton = this.page.locator("[name='send-email']");
  readonly submitReviewButton = this.page.locator("[name='add-review']");
  readonly reviewTitle = this.page.locator("#AddProductReview_Title");
  readonly friendEmail = this.page.locator("#FriendEmail");
  readonly yourEmail = this.page.locator("#YourEmailAddress");
  readonly contactName = this.page.locator("#FullName");
  readonly contactEmail = this.page.locator("#Email");
  readonly contactEnquiry = this.page.locator("#Enquiry");
  readonly summaryError = this.page.locator(".validation-summary-errors");
  readonly fieldErrors = this.page.locator(".field-validation-error");
  async open(url: string) {
    await this.page.goto(url);
  }
}

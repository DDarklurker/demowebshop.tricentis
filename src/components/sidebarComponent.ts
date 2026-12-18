import { Component } from "../abstract/abstract";

export class SidebarComponent extends Component {
  readonly manufacturers = this.page.locator(".block-manufacturer-navigation a");
  readonly newsletterEmail = this.page.locator("#newsletter-email");
  readonly subscribeButton = this.page.locator("#newsletter-subscribe-button");
  readonly newsletterResult = this.page.locator("#newsletter-result-block");
  readonly pollVoteButton = this.page.locator("#vote-poll-1");
  readonly pollError = this.page.locator("#block-poll-vote-error-1");
  tag(name: string) {
    return this.page.locator(".block-popular-tags").getByRole("link", { name, exact: true });
  }
  pollAnswer(name: string) {
    return this.page.locator(".block-poll").getByLabel(name, { exact: true });
  }
}

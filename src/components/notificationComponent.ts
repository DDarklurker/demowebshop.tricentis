import { Component } from "../abstract/abstract";

/** Message bar at the top of the page: "added to cart", validation errors, etc. */
export class NotificationComponent extends Component {
  readonly root = this.page.locator("#bar-notification");
  readonly message = this.root.locator("p.content");
  readonly closeButton = this.root.locator(".close");
}

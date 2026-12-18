import { Component } from "../abstract/abstract";

export class FooterComponent extends Component {
  readonly root = this.page.locator("div.footer");
  readonly copyright = this.root.locator(".footer-disclaimer");
  readonly followUsLinks = this.root.locator(".follow-us a");
  link(name: string) {
    return this.root.getByRole("link", { name, exact: true });
  }
}

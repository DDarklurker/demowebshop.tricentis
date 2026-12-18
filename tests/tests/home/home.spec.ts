import { expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import pagesUrl from "../../../src/utils/pagesUrl";

test.describe("Home: @home", async () => {
  test("Test Case 1 @smoke: home page shows main blocks", async ({
    page,
    app: { homePage, categoryPage, footer },
  }) => {
    await homePage.open();
    await expect(page).toHaveTitle("Demo Web Shop");
    await expect(homePage.headerComponent.logoTab).toBeVisible();
    await homePage.searchComponent.verifySearchPlaceholderValue();
    await expect(categoryPage.productNames).not.toHaveCount(0);
    await expect(footer.copyright).toContainText("Tricentis Demo Web Shop");
  });

  const topMenu = [
    { tab: "bookTab", url: "/books" },
    { tab: "computerTab", url: "/computers" },
    { tab: "electronicsTab", url: "/electronics" },
    { tab: "apparelTab", url: "/apparel-shoes" },
    { tab: "digitalDownloadsTab", url: "/digital-downloads" },
    { tab: "jewelryTab", url: "/jewelry" },
    { tab: "giftCardsTab", url: "/gift-cards" },
  ] as const;
  for (const { tab, url } of topMenu) {
    test(`Test Case 2 @navigation: top menu opens ${url}`, async ({ page, app: { homePage } }) => {
      await homePage.open();
      await homePage.topMenuCatalogComponent[tab].first().click();
      await expect(page).toHaveURL(url);
    });
  }

  const footerLinks = [
    { name: "Sitemap", url: "/sitemap", title: "Sitemap" },
    { name: "Shipping & Returns", url: "/shipping-returns", title: "Shipping & Returns" },
    { name: "Privacy Notice", url: "/privacy-policy", title: "Privacy policy" },
    { name: "Conditions of Use", url: "/conditions-of-use", title: "Conditions of use" },
    { name: "About us", url: "/about-us", title: "About Us" },
    { name: "Contact us", url: "/contactus", title: "Contact Us" },
    { name: "Search", url: "/search", title: "Search" },
    { name: "News", url: "/news", title: "News" },
    { name: "Blog", url: "/blog", title: "Blog" },
    {
      name: "Recently viewed products",
      url: "/recentlyviewedproducts",
      title: "Recently viewed products",
    },
    { name: "Compare products list", url: "/compareproducts", title: "Compare products" },
    { name: "New products", url: "/newproducts", title: "New products" },
    { name: "Shopping cart", url: "/cart", title: "Shopping cart" },
    { name: "Wishlist", url: "/wishlist", title: "Wishlist" },
  ];
  for (const { name, url, title } of footerLinks) {
    test(`Test Case 3 @navigation: footer link ${name}`, async ({
      page,
      app: { homePage, footer },
    }) => {
      await homePage.open();
      await footer.link(name).click();
      await expect(page).toHaveURL(url);
      await expect(page.locator("h1")).toHaveText(title);
    });
  }

  for (const name of ["My account", "Orders", "Addresses"]) {
    test(`Test Case 4 @security: footer link ${name} asks guest to log in`, async ({
      page,
      app: { homePage, footer, loginPage },
    }) => {
      await homePage.open();
      await footer.link(name).click();
      await expect(page).toHaveURL(/\/login\?ReturnUrl=/);
      await expect(loginPage.loginButton).toBeVisible();
    });
  }

  test("Test Case 5 @functional: subscribe to newsletter with invalid email", async ({
    app: { homePage, sidebar },
  }) => {
    await homePage.open();
    await sidebar.newsletterEmail.fill("invalidemail");
    await sidebar.subscribeButton.click();
    await expect(sidebar.newsletterResult).toHaveText("Enter valid email");
  });

  test("Test Case 6 @validation: vote in poll without answer", async ({
    page,
    app: { homePage, sidebar },
  }) => {
    await homePage.open();
    const dialogMessage = new Promise<string>((resolve) =>
      page.once("dialog", async (dialog) => {
        resolve(dialog.message());
        await dialog.accept();
      }),
    );
    await sidebar.pollVoteButton.click();
    expect(await dialogMessage).toBe("Please select an answer");
  });

  test("Test Case 7 @security: guest can not vote in poll", async ({
    app: { homePage, sidebar },
  }) => {
    await homePage.open();
    await sidebar.pollAnswer("Good").check();
    await sidebar.pollVoteButton.click();
    await expect(sidebar.pollError).toHaveText("Only registered users can vote.");
  });

  test("Test Case 8 @navigation: open manufacturer page", async ({
    page,
    app: { homePage, sidebar },
  }) => {
    await homePage.open();
    await sidebar.manufacturers.first().click();
    await expect(page).toHaveURL("/tricentis");
    await expect(page.locator("h1")).toHaveText("Tricentis");
  });

  test("Test Case 9 @navigation: logo opens home page", async ({ page, app: { homePage } }) => {
    await page.goto(pagesUrl.cart);
    await homePage.headerComponent.clickOnLogo();
  });
});

test.describe("Contact us: @contact", async () => {
  test.beforeEach(async ({ app: { formsPage } }) => {
    await formsPage.open("/contactus");
  });
  test("Test Case 10 @validation: send empty form", async ({ app: { formsPage } }) => {
    await formsPage.sendButton.click();
    await expect(formsPage.fieldErrors).toHaveText([
      "Enter your name",
      "Enter email",
      "Enter enquiry",
    ]);
  });
  test("Test Case 11 @validation: send form with invalid email", async ({ app: { formsPage } }) => {
    await formsPage.contactName.fill("Test");
    await formsPage.contactEmail.fill("invalidemail");
    await formsPage.contactEnquiry.fill("Test");
    await formsPage.sendButton.click();
    await expect(formsPage.fieldErrors).toHaveText(["Wrong email"]);
  });
});

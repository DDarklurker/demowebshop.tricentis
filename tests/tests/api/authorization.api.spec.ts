import { faker } from "@faker-js/faker";
import { APIRequestContext, expect } from "@playwright/test";
import { test } from "../../../src/fixture/fixturePage";
import { getVerificationToken } from "../../../src/helpers/parseHtml";
import pagesUrl from "../../../src/utils/pagesUrl";

const login = process.env.LOGIN as string;
const password = process.env.PASSWORD as string;
const unknownEmail = () => faker.internet.email({ provider: "example.com" });

async function hasAuthCookie(request: APIRequestContext) {
  const { cookies } = await request.storageState();
  return cookies.some((cookie) => cookie.name === "NOPCOMMERCE.AUTH");
}

async function register(request: APIRequestContext, data: Record<string, string>) {
  const registerPage = await request.get(pagesUrl.register);
  return request.post(pagesUrl.register, {
    form: {
      __RequestVerificationToken: getVerificationToken(await registerPage.text()),
      FirstName: "Test",
      LastName: "Test",
      Email: unknownEmail(),
      Password: "123456",
      ConfirmPassword: "123456",
      "register-button": "Register",
      ...data,
    },
  });
}

test.describe("Api login", () => {
  test("Api test login with correct credentials", async ({ request }) => {
    const response = await request.post(pagesUrl.login, {
      form: { Email: login, Password: password },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(302);
    expect(response.headers()["location"]).toBe(pagesUrl.home);
    expect(await hasAuthCookie(request)).toBe(true);
    const profile = await request.get(pagesUrl.profile, { maxRedirects: 0 });
    expect(profile.status()).toBe(200);
    expect((await profile.text()).includes(login)).toBe(true);
  });
  test("Api test login with incorrect password", async ({ request }) => {
    const response = await request.post(pagesUrl.login, {
      form: { Email: login, Password: "incorrect_password" },
    });
    await expect(response).toBeOK();
    expect(await response.text()).toContain("The credentials provided are incorrect");
    expect(await hasAuthCookie(request)).toBe(false);
  });
  test("Api test login with unknown email", async ({ request }) => {
    const response = await request.post(pagesUrl.login, {
      form: { Email: unknownEmail(), Password: "123456" },
    });
    await expect(response).toBeOK();
    expect(await response.text()).toContain("No customer account found");
    expect(await hasAuthCookie(request)).toBe(false);
  });
  test("Api test logout closes access to profile", async ({ request }) => {
    await request.post(pagesUrl.login, { form: { Email: login, Password: password } });
    expect(await hasAuthCookie(request)).toBe(true);
    await expect(await request.get("/logout")).toBeOK();
    expect(await hasAuthCookie(request)).toBe(false);
    const profile = await request.get(pagesUrl.profile, { maxRedirects: 0 });
    expect(profile.status()).toBe(302);
  });
  for (const url of ["/customer/info", "/customer/orders", "/customer/addresses"]) {
    test(`Api test guest is redirected to login from ${url}`, async ({ request }) => {
      const response = await request.get(url, { maxRedirects: 0 });
      expect(response.status()).toBe(302);
      const location = decodeURIComponent(response.headers()["location"]);
      expect(location).toBe(`${pagesUrl.login}?ReturnUrl=${url}`);
    });
  }
});

test.describe("Api register", () => {
  test("Api test register with empty fields", async ({ request }) => {
    const response = await register(request, {
      FirstName: "",
      LastName: "",
      Email: "",
      Password: "",
      ConfirmPassword: "",
    });
    await expect(response).toBeOK();
    const html = await response.text();
    expect(html).toContain("First name is required.");
    expect(html).toContain("Last name is required.");
    expect(html).toContain("Email is required.");
    expect(html).toContain("Password is required.");
  });
  const invalidData: { name: string; data: Record<string, string>; error: string }[] = [
    { name: "invalid email", data: { Email: "invalidemail" }, error: "Wrong email" },
    {
      name: "short password",
      data: { Password: "123", ConfirmPassword: "123" },
      error: "The password should have at least 6 characters.",
    },
    {
      name: "different passwords",
      data: { ConfirmPassword: "654321" },
      error: "The password and confirmation password do not match.",
    },
    {
      name: "existing email",
      data: { Email: login },
      error: "The specified email already exists",
    },
  ];
  for (const { name, data, error } of invalidData) {
    test(`Api test register with ${name}`, async ({ request }) => {
      const response = await register(request, data);
      await expect(response).toBeOK();
      expect(await response.text()).toContain(error);
      expect(await hasAuthCookie(request)).toBe(false);
    });
  }
});

test.describe("Api password recovery", () => {
  test("Api test recovery with unknown email", async ({ request }) => {
    const response = await request.post(pagesUrl.recover, {
      form: { Email: unknownEmail(), "send-email": "Recover" },
    });
    await expect(response).toBeOK();
    expect(await response.text()).toContain("Email not found.");
  });
  test("Api test recovery with empty email", async ({ request }) => {
    const response = await request.post(pagesUrl.recover, {
      form: { Email: "", "send-email": "Recover" },
    });
    await expect(response).toBeOK();
    expect(await response.text()).toContain("Enter your email");
  });
});

import { expect, test as setup } from "@playwright/test";
import pagesUrl from "../../../src/utils/pagesUrl";
setup("login and save session with api", async ({ request }) => {
  const response = await request.post(pagesUrl.login, {
    form: { Email: process.env.LOGIN as string, Password: process.env.PASSWORD as string },
  });
  await expect(response).toBeOK();
  const state = await request.storageState();
  const isLogged = state.cookies.map((s) => s.name).some((s) => s === "NOPCOMMERCE.AUTH");
  expect(isLogged).toBe(true);

  await request.storageState({ path: "storage/state.json" });
});

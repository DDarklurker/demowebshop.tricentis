/** Helpers for API tests: most pages of the shop return HTML instead of JSON. */

export function getPrices(html: string): number[] {
  return [...html.matchAll(/class="price actual-price">([\d.]+)</g)].map((match) =>
    Number(match[1]),
  );
}

export function getProductTitles(html: string): string[] {
  return [...html.matchAll(/class="product-title">\s*<a[^>]*>([^<]+)</g)].map((match) =>
    match[1].trim(),
  );
}

/** Ids of rows in the cart or in the wishlist. */
export function getItemIds(html: string): string[] {
  return [...html.matchAll(/name="itemquantity(\d+)"/g)].map((match) => match[1]);
}

/** Anti-forgery token: the register form is rejected without it. */
export function getVerificationToken(html: string): string {
  const token = html.match(/name="__RequestVerificationToken"[^>]*value="([^"]+)"/)?.[1];
  if (!token) throw new Error("Verification token is not found on the page");
  return token;
}

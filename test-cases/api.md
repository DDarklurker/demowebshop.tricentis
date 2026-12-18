# API

### _Prerequisites:_

1. Base URL is `https://demowebshop.tricentis.com/`
2. Every test starts as a new guest with an empty cart
3. `LOGIN` and `PASSWORD` of an existing account are set in `.env` (authorization tests)

Automated: Yes.

---

**Cart** (`cart.api.spec.ts`)

- Add one product, several products, quantity from the detail page
- Quantity boundaries: 0, -1, not a number, 10000 (allowed), 10001 (rejected)
- Nonexistent product, wrong HTTP method (GET)
- Product with attributes: redirect to the detail page, required attributes errors
- Gift card: required fields errors, valid data
- Empty cart, update quantity, remove product, checkout with empty cart
- Carts of two guests are isolated

**Catalog** (`catalog.api.spec.ts`)

- Sorting by price, filter by price, page size, pagination
- Product detail page
- Search with too short query
- Autocomplete: match, case-insensitive, no matches

**Authorization** (`authorization.api.spec.ts`)

- Login: correct credentials, incorrect password, unknown email, logout
- Guest is redirected to login from account pages
- Register: empty fields, invalid email, short password, different passwords, existing email
- Password recovery: unknown email, empty email

**Wishlist** (`wishlist.api.spec.ts`)

- Add product, product with disabled wishlist, empty wishlist, wishlist does not change cart

**Compare list** (`compare.api.spec.ts`)

- Empty list, add two products, clear list, nonexistent product

**Common** (`common.api.spec.ts`, `home.api.spec.ts`)

- Main and information pages, RSS feeds, 404 page
- States by country, newsletter with invalid email

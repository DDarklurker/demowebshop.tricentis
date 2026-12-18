# API

### _Prerequisites:_

1. Base URL is `https://demowebshop.tricentis.com/`
2. Every test starts as a new guest with an empty cart
3. `LOGIN` and `PASSWORD` of an existing account are set in `.env`

---

## Cart (`cart.api.spec.ts`)

**Test Case 1: add product to cart**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/1`.
   Result: Status is OK, `success` is true, message contains "The product has been added", cart counter is "(1)".

**Test Case 2: add several products to cart**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/1`.
2. Send POST `/addproducttocart/catalog/45/1/2`.
   Result: `success` is true, counter is "(3)", flyout cart contains "Computing and Internet" and "Fiction".

**Test Case 3: add maximum allowed quantity**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/10000`.
   Result: `success` is true, counter is "(10000)".

**Test Case 4: add more than maximum quantity**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/10001`.
   Result: `success` is false, message "The maximum quantity allowed for purchase is 10000."

**Test Case 5: add product with invalid quantity (-1, abc)**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/{quantity}`.
   Result: Status is 404.

**Test Case 6: add product with quantity 0 from detail page**
<br> Automated: Yes.

1. Send POST `/addproducttocart/details/13/1` with `addtocart_13.EnteredQuantity` = 0.
   Result: `success` is false, message "Quantity should be positive".

**Test Case 7: add product with quantity 3 from detail page**
<br> Automated: Yes.

1. Send POST `/addproducttocart/details/13/1` with `addtocart_13.EnteredQuantity` = 3.
   Result: `success` is true, counter is "(3)".

**Test Case 8: add nonexistent product**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/999999/1/1`.
   Result: `success` is false, message "No product found with the specified ID".

**Test Case 9: add to cart with GET method**
<br> Automated: Yes.

1. Send GET `/addproducttocart/catalog/13/1/1`.
   Result: Status is 404.

**Test Case 10: product with attributes redirects to detail page**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/72/1/1`.
   Result: Response is `{ redirect: "/build-your-cheap-own-computer" }`.

**Test Case 11: add product without required attributes**
<br> Automated: Yes.

1. Send POST `/addproducttocart/details/72/1`.
   Result: `success` is false, messages ask to select Processor, RAM and HDD.

**Test Case 12: add gift card without required fields**
<br> Automated: Yes.

1. Send POST `/addproducttocart/details/2/1`.
   Result: `success` is false, messages ask for valid recipient name and email, sender name and email.

**Test Case 13: add gift card with valid fields**
<br> Automated: Yes.

1. Send POST `/addproducttocart/details/2/1` with recipient name and email, sender name and email, message and quantity 1.
   Result: `success` is true, counter is "(1)".

**Test Case 14: empty cart**
<br> Automated: Yes.

1. Send GET `/cart`.
   Result: Page contains "Your Shopping Cart is empty!".

**Test Case 15: update quantity in cart**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/1`.
2. Get the item id from `/cart`.
3. Send POST `/cart` with quantity 3 and `updatecart`.
   Result: Sub-total is 30.00.

**Test Case 16: remove product from cart**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/1`.
2. Get the item id from `/cart`.
3. Send POST `/cart` with `removefromcart` = item id and `updatecart`.
   Result: Page contains "Your Shopping Cart is empty!".

**Test Case 17: carts of two guests are isolated**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/1/1`.
2. Open `/cart` as a second guest (new request context).
   Result: The second guest's cart is empty.

**Test Case 18: checkout with empty cart**
<br> Automated: Yes.

1. Send GET `/checkout`. Do not follow redirects.
   Result: Status is 302, location is `/cart`.

---

## Login (`authorization.api.spec.ts`)

**Test Case 19: login with correct credentials**
<br> Automated: Yes.

1. Send POST `/login` with `LOGIN` and `PASSWORD`. Do not follow redirects.
2. Send GET `/customer/info`.
   Result: Login returns 302 to `/`, auth cookie is set, profile returns 200 and contains the email.

**Test Case 20: login with incorrect password**
<br> Automated: Yes.

1. Send POST `/login` with `LOGIN` and a wrong password.
   Result: Message "The credentials provided are incorrect", no auth cookie.

**Test Case 21: login with unknown email**
<br> Automated: Yes.

1. Send POST `/login` with a random email.
   Result: Message "No customer account found", no auth cookie.

**Test Case 22: logout closes access to profile**
<br> Automated: Yes.

1. Log in with `LOGIN` and `PASSWORD`.
2. Send GET `/logout`.
3. Send GET `/customer/info`. Do not follow redirects.
   Result: Auth cookie is removed, profile returns 302.

**Test Case 23: guest is redirected to login**
<br> Automated: Yes.

1. Send GET `/customer/info`, `/customer/orders` or `/customer/addresses` as a guest. Do not follow redirects.
   Result: Status is 302, location is `/login?ReturnUrl={url}`.

---

## Register (`authorization.api.spec.ts`)

**Test Case 24: register with empty fields**
<br> Automated: Yes.

1. Get the verification token from `/register`.
2. Send POST `/register` with all fields empty.
   Result: Messages "First name is required.", "Last name is required.", "Email is required.", "Password is required."

**Test Case 25: register with invalid email**
<br> Automated: Yes.

1. Get the verification token from `/register`.
2. Send POST `/register` with valid data, but email "invalidemail".
   Result: Message "Wrong email", no auth cookie.

**Test Case 26: register with short password**
<br> Automated: Yes.

1. Get the verification token from `/register`.
2. Send POST `/register` with valid data, but password "123".
   Result: Message "The password should have at least 6 characters.", no auth cookie.

**Test Case 27: register with different passwords**
<br> Automated: Yes.

1. Get the verification token from `/register`.
2. Send POST `/register` with valid data, but a different confirm password.
   Result: Message "The password and confirmation password do not match.", no auth cookie.

**Test Case 28: register with existing email**
<br> Automated: Yes.

1. Get the verification token from `/register`.
2. Send POST `/register` with valid data, but the email from `LOGIN`.
   Result: Message "The specified email already exists", no auth cookie.

---

## Password recovery (`authorization.api.spec.ts`)

**Test Case 29: recovery with unknown email**
<br> Automated: Yes.

1. Send POST `/passwordrecovery` with a random email.
   Result: Message "Email not found."

**Test Case 30: recovery with empty email**
<br> Automated: Yes.

1. Send POST `/passwordrecovery` with an empty email.
   Result: Message "Enter your email".

---

## Catalog (`catalog.api.spec.ts`)

**Test Case 31: sort books by price: low to high**
<br> Automated: Yes.

1. Send GET `/books?orderby=10&pagesize=12`.
   Result: Prices are in ascending order.

**Test Case 32: sort books by price: high to low**
<br> Automated: Yes.

1. Send GET `/books?orderby=11&pagesize=12`.
   Result: Prices are in descending order.

**Test Case 33: filter books by price under 25**
<br> Automated: Yes.

1. Send GET `/books?price=-25`.
   Result: All prices are 25 or less, "Science" is not in the list.

**Test Case 34: filter books without matching products**
<br> Automated: Yes.

1. Send GET `/books?price=25-50`.
   Result: No products in the list.

**Test Case 35: page size limits number of books**
<br> Automated: Yes.

1. Send GET `/books?pagesize=4`.
   Result: 4 products in the list.

**Test Case 36: pages of books have different products**
<br> Automated: Yes.

1. Send GET `/books?pagesize=4&pagenumber=1`.
2. Send GET `/books?pagesize=4&pagenumber=2`.
   Result: The second page is not empty, no product is on both pages.

**Test Case 37: product detail page**
<br> Automated: Yes.

1. Send GET `/computing-and-internet`.
   Result: Title is "Demo Web Shop. Computing and Internet".

**Test Case 38: search with too short query (empty, ab)**
<br> Automated: Yes.

1. Send GET `/search?q={query}`.
   Result: Message contains "minimum length is 3 characters".

**Test Case 39: autocomplete returns matching product**
<br> Automated: Yes.

1. Send GET `/catalog/searchtermautocomplete?term=book`.
   Result: List contains "Health Book" with url `/health`.

**Test Case 40: autocomplete is case-insensitive**
<br> Automated: Yes.

1. Request autocomplete with term `computer`.
2. Request autocomplete with term `COMPUTER`.
   Result: Both lists are the same and not empty.

**Test Case 41: autocomplete without matches**
<br> Automated: Yes.

1. Send GET `/catalog/searchtermautocomplete?term=zzzqq`.
   Result: Response is an empty list.

---

## Wishlist (`wishlist.api.spec.ts`)

**Test Case 42: add product to wishlist**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/14/2/1`.
2. Send GET `/wishlist`.
   Result: `success` is true, message contains "wishlist", counter is "(1)", wishlist has one product.

**Test Case 43: add product with disabled wishlist**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/13/2/1`.
   Result: `success` is false, message "Wishlist is disabled for this product".

**Test Case 44: empty wishlist**
<br> Automated: Yes.

1. Send GET `/wishlist`.
   Result: Page contains "The wishlist is empty!".

**Test Case 45: wishlist does not change cart**
<br> Automated: Yes.

1. Send POST `/addproducttocart/catalog/14/2/1`.
2. Send GET `/cart`.
   Result: The cart is empty.

---

## Compare list (`compare.api.spec.ts`)

**Test Case 46: empty compare list**
<br> Automated: Yes.

1. Send GET `/compareproducts`.
   Result: Page contains "You have no items to compare."

**Test Case 47: add two products to compare list**
<br> Automated: Yes.

1. Send GET `/compareproducts/add/13`.
2. Send GET `/compareproducts/add/45`.
   Result: Compare page contains "Computing and Internet" and "Fiction".

**Test Case 48: clear compare list**
<br> Automated: Yes.

1. Send GET `/compareproducts/add/13`.
2. Send GET `/clearcomparelist`.
   Result: Page contains "You have no items to compare."

**Test Case 49: add nonexistent product to compare list**
<br> Automated: Yes.

1. Send GET `/compareproducts/add/999999`. Do not follow redirects.
   Result: Status is 302, location is `/`.

---

## Common (`common.api.spec.ts`)

**Test Case 50: states of USA**
<br> Automated: Yes.

1. Send GET `/country/getstatesbycountryid?countryId=1&addEmptyStateIfRequired=true`.
   Result: JSON list contains California (id 9), every state has a numeric id and a name.

**Test Case 51: country without states**
<br> Automated: Yes.

1. Send GET `/country/getstatesbycountryid?countryId=86&addEmptyStateIfRequired=true`.
   Result: Response is one item "Other (Non US)" with id 0.

**Test Case 52: subscribe to newsletter with invalid email**
<br> Automated: Yes.

1. Send POST `/subscribenewsletter` with email "invalidemail".
   Result: `Success` is false, `Result` is "Enter valid email".

**Test Case 53: information pages**
<br> Automated: Yes.

1. Send GET `/news`, `/blog`, `/contactus`, `/sitemap` or `/newproducts`.
   Result: Status is OK, content type is `text/html`.

**Test Case 54: RSS feeds**
<br> Automated: Yes.

1. Send GET `/newproducts/rss` or `/news/rss/1`.
   Result: Status is OK, content type is `application/rss+xml`, body contains `<rss`.

---

## Pages (`home.api.spec.ts`)

**Test Case 55: home page**
<br> Automated: Yes.

1. Send GET `/`.
   Result: Status is OK.

**Test Case 56: invalid page**
<br> Automated: Yes.

1. Send GET `/test`.
   Result: Status is 404.

**Test Case 57: login page**
<br> Automated: Yes.

1. Send GET `/login`.
   Result: Status is OK.

**Test Case 58: main pages**
<br> Automated: Yes.

1. Send GET to every url from `pagesUrl`.
   Result: Every status is OK.

**Test Case 59: search book**
<br> Automated: Yes.

1. Send GET `/search?q=book`.
   Result: Page contains "Health Book".

**Test Case 60: search no product**
<br> Automated: Yes.

1. Send GET `/search?q=TEST`.
   Result: Message "No products were found that matched your criteria.", no products.

**Test Case 61: pagination for book**
<br> Automated: Yes.

1. Send GET `/books?pagesize=4&pagenumber=2`.
   Result: Page contains "Health Book".

---

## Catalog: categories and pager (`catalog.api.spec.ts`)

**Test Case 62: category has products (every category with products)**
<br> Automated: Yes.

1. Send GET to the category url.
   Result: Status is OK, the header is the category name, at least one product is shown.

**Test Case 63: category page out of range is empty (every category with products)**
<br> Automated: Yes.

1. Send GET to the category url with `pagenumber=99`.
   Result: Status is OK, no products are shown.

**Test Case 64: category has only subcategories (Computers, Electronics)**
<br> Automated: Yes.

1. Send GET to the category url.
   Result: All subcategories are listed, no products are shown.

**Test Case 65: invalid page number opens first page (0, -1, abc)**
<br> Automated: Yes.

1. Send GET `/apparel-shoes`.
2. Send GET `/apparel-shoes?pagenumber={pagenumber}`.
   Result: Status is OK, products are the same as on the first page.

**Test Case 66: not allowed page size uses default size (0, -4, 5, 100)**
<br> Automated: Yes.

1. Send GET `/apparel-shoes?pagesize={pagesize}`.
   Result: Status is OK, 8 products are shown.

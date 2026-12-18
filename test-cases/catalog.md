# Catalog

### _Prerequisites:_

1. Launch browser
2. Navigate to `https://demowebshop.tricentis.com/`

Categories with products: Books, Desktops, Notebooks, Accessories, Camera photo, Cell phones, Apparel & Shoes, Digital downloads, Jewelry, Gift Cards.
Categories with subcategories only: Computers, Electronics.

---

**Test Case 1 @smoke: open category from menu (every category with products)**
<br> Automated: Yes.

1. Open the category from the left menu (open the parent category first for a subcategory).
   Result: Correct URL, title and breadcrumbs, at least one product is shown.

**Test Case 2 @smoke: category shows subcategories (Computers, Electronics)**
<br> Automated: Yes.

1. Open the category from the left menu.
   Result: Correct URL, title, breadcrumbs and list of subcategories, no products are shown.

**Test Case 3 @functional: sort products by price**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
2. Select "Price: Low to High", then "Price: High to Low".
   Result: Products are sorted by price in the selected order.

**Test Case 4 @functional: sort products by name**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
2. Select "Name: A to Z", then "Name: Z to A".
   Result: Products are sorted by name in the selected order.

**Test Case 5 @ui: switch between grid and list view**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
2. Select view "List", then "Grid".
   Result: Products are shown in the selected view.

## Pagination

**Test Case 6 @functional: display 4 / 8 / 12 products per page**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
2. Select the number of products per page.
   Result: The page shows exactly the selected number of products.

**Test Case 7 @navigation: go to next and previous page**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
2. Click "Next".
   Result: Page 2 is active, its products are not from page 1.
3. Click "Previous".
   Result: Page 1 is active with the same products as before.

**Test Case 8 @navigation: open page by its number**
<br> Automated: Yes.

1. Open `Apparel & Shoes`, display 4 products per page.
2. Click page number 3.
   Result: Page 3 is active and shows 4 products.

**Test Case 9 @ui: previous and next buttons on first and last page**
<br> Automated: Yes.

1. Open `Apparel & Shoes`.
   Result: There is no "Previous" button on the first page.
2. Go to the last page.
   Result: There is no "Next" button on the last page.

**Test Case 10 @functional: page size and sorting are kept on next page**
<br> Automated: Yes.

1. Open `Apparel & Shoes`, display 4 products per page, sort by "Price: Low to High".
2. Click "Next".
   Result: Page size and sorting are the same, prices continue in ascending order.

**Test Case 11 @ui: pager is hidden when all products fit on one page**
<br> Automated: Yes.

1. Open `Notebooks`.
   Result: Products are shown, there is no pager.

**Test Case 12 @functional: every product is shown once on all pages (every category with products)**
<br> Automated: Yes.

1. Open the category and go through all pages with the default page size.
2. Display 4 products per page and go through all pages.
   Result: No duplicates, the set of products is the same for both page sizes.

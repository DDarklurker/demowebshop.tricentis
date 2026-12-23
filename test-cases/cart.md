# Cart

### _Prerequisites:_

1. Launch browser
2. Navigate to `https://demowebshop.tricentis.com/`
3. Verify the home page is visible successfully

---

**Test Case 1 @smoke: add product to cart from category(Book - Computing and Internet)**
<br> Automated: Yes.

1. From the home page, open a category Book.
2. Click "Add to cart" on product "Computing and Internet".
   Result: Visible "The product has been added to your shopping cart" in header.
   Header shows "Shopping cart (1)".
3. Click "Shopping cart".
   Result: The cart contains "Computing and Internet" with quantity 1.

---

**Test Case 2 @smoke: add product to cart from detail product(Book - Computing and Internet)**
<br> Automated: Yes.

1. From the home page, open a category Book.
2. Click on name product "Computing and Internet".
3. Click "Add to cart".
   Result: Visible "The product has been added to your shopping cart" in header.
   Header shows "Shopping cart (1)".
4. Click "Shopping cart".
   Result: The cart contains "Computing and Internet" with quantity 1.

**Test Case 3 @smoke: remove one added product from cart**
<br> Automated: Yes.

1. From the home page, open a category Book.
2. Click on add to cart, name product "Computing and Internet".
   Result: Visible "The product has been added to your shopping cart" in header.
   Header shows "Shopping cart (1)".
3. Click "Shopping cart".
4. Click on Remove Checkbox.
5. Click on Update cart 
   Result:  product "Computing and Internet" doesn`t visible in cart.

**Test Case 4 @smoke: change product quantity in cart**
<br> Automated: Yes.

1. Add product "Computing and Internet" to cart.
2. Click "Shopping cart".
3. Change quantity to 3.
4. Click "Update shopping cart".
   Result: Quantity is 3, the cart contains 1 item row.

**Test Case 5 @mock: add product to cart with server error 500**
<br> Automated: Yes.

1. Open product detail page "Health Book".
2. Mock the add to cart request to return 500 error.
3. Click "Add to cart".
   Result: Alert "Failed to add the product to the cart. Please refresh the page and try one more time." is shown.
   Header shows "Shopping cart (0)".

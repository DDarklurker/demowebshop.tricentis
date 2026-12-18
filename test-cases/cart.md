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

---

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

---

**Test Case 4 @smoke: update quantity of one product in cart**
<br> Automated: Yes.

1. From the home page, open a category Book.
2. Click "Add to cart" on product "Computing and Internet".
   Result: Visible "The product has been added to your shopping cart" in header.
   Header shows "Shopping cart (1)".
3. Click "Shopping cart".
4. Change quantity to 3.
5. Click "Update cart".
   Result: The cart contains "Computing and Internet" with quantity 3.

---

**Test Case 5 @functional: item total and sub-total are updated after changing quantity**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" is in the cart.

1. Open the cart.
2. Change quantity from 1 to 3.
3. Click "Update shopping cart".
   Result: Quantity is 3. Item total and sub-total equal unit price × 3.

---

**Test Case 6 @boundary: product is removed when quantity is 0**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" is in the cart.

1. Open the cart.
2. Change quantity to 0.
3. Click "Update shopping cart".
   Result: The cart has no products, "Your Shopping Cart is empty!" is visible.

---

**Test Case 7 @functional: remove one of two products from cart**
<br> Automated: Yes.

Precondition: Products "Computing and Internet" and "Fiction" are in the cart.

1. Open the cart.
2. Select the "Remove" checkbox for "Fiction".
3. Click "Update shopping cart".
   Result: Only "Computing and Internet" is left in the cart.

---

**Test Case 8 @functional: sub-total is the sum of two different products**
<br> Automated: Yes.

Precondition: Products "Computing and Internet" and "Fiction" are in the cart.

1. Open the cart.
   Result: Header shows "Shopping cart (2)". Sub-total equals the sum of both item totals.

---

**Test Case 9 @functional: adding the same product twice increases its quantity**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" was added to the cart twice.

1. Open the cart.
   Result: The cart has one row "Computing and Internet" with quantity 2. Header shows "Shopping cart (2)".

---

**Test Case 10 @validation: checkout without accepting terms of service**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" is in the cart.

1. Open the cart.
2. Click "Checkout" without selecting the terms of service checkbox.
   Result: "Please accept the terms of service before the next step." is visible, user stays on the cart page.

---

**Test Case 11 @validation: apply invalid discount code**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" is in the cart.

1. Open the cart.
2. Enter "INVALID" in the discount code field.
3. Click "Apply coupon".
   Result: "The coupon code you entered couldn't be applied to your order" is visible in the discount block.

---

**Test Case 12 @validation: apply invalid gift card code**
<br> Automated: Yes.

Precondition: Product "Computing and Internet" is in the cart.

1. Open the cart.
2. Enter "INVALID" in the gift card field.
3. Click "Add gift card".
   Result: "The coupon code you entered couldn't be applied to your order" is visible in the gift card block.

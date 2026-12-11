# Aureliana Jewelry - Website Flowchart

## Simple User Journey Flow

```
                          WEBSITE ENTRY
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
            ┌──────────────┐       ┌──────────────┐
            │ New Visitor  │       │ Returning    │
            │ (Browse)     │       │ Customer     │
            └──────┬───────┘       └──────┬───────┘
                   │                      │
                   └──────────┬───────────┘
                              │
                    ┌─────────▼──────────┐
                    │   HOME PAGE        │
                    │  (Featured Items)  │
                    └────────┬───────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
    ┌─────────┐        ┌──────────┐        ┌──────────┐
    │ Browse  │        │ About    │        │ Contact  │
    │Products │        │ Page     │        │ Us       │
    └────┬────┘        └────┬─────┘        └────┬─────┘
         │                  │                   │
         │         ┌────────┴───────┐           │
         │         │                │           │
         │         ▼                ▼           ▼
         │    ┌────────┐      ┌──────────┐  ┌──────────┐
         │    │ Login/ │      │ Terms &  │  │ Send     │
         │    │Register│      │ Privacy  │  │ Message  │
         │    └────┬───┘      └──────────┘  └──────────┘
         │         │
         │         └─────────────┬────────────────┐
         │                       │                │
         │                  LOGGED IN?        NO  │
         │                       │                ▼
         │                      YES           ┌─────────┐
         │                       │            │ Login   │
         │                       │            │ Page    │
         │                       │            └────┬────┘
         │                       │                 │
         └───────────┬───────────┘                 │
                     │                             │
              ┌──────▼──────┐                      │
              │ View        │                      │
              │ Category    │◀─────────────────────┘
              └──────┬──────┘
                     │
            ┌────────▼─────────┐
            │ Select Product   │
            │ (View Details)   │
            └────────┬─────────┘
                     │
            ┌────────▼──────────┐
            │ Read Reviews      │
            │ Check Price       │
            │ View Images       │
            └────────┬──────────┘
                     │
             ┌───────▼────────┐
             │  Add to Cart?  │
             └───┬────────┬───┘
                 │        │
              YES│        │NO
                 │        └─────┐
                 ▼               ▼
          ┌─────────────┐    ┌──────────┐
          │ Add to Cart │    │ Continue │
          │ (Update     │    │ Shopping │
          │  Session)   │    └──────────┘
          └──────┬──────┘         │
                 │               │
                 └───────┬───────┘
                         │
                    ┌────▼────┐
                    │ View Cart
                    │ Items    │
                    └────┬─────┘
                         │
                ┌────────▼────────┐
                │  Continue Shop? │
                └────┬──────┬─────┘
                     │      │
                    YES     NO
                     │      │
        ┌────────────┘      └─────┐
        ▼                         ▼
    ┌────────┐            ┌──────────────┐
    │ Browse │            │ Proceed to   │
    │More    │            │ Checkout     │
    │Products│            └──────┬───────┘
    └────┬───┘                   │
         │                ┌──────▼────────────┐
         │                │ Enter/Confirm     │
         │                │ Shipping Address  │
         │                └──────┬────────────┘
         │                       │
         │                ┌──────▼────────────┐
         │                │ Select Payment    │
         │                │ Method            │
         │                │ (Credit Card/     │
         │                │  PayPal/GCash)    │
         │                └──────┬────────────┘
         │                       │
         │                ┌──────▼────────────┐
         │                │ Review Order      │
         │                │ Summary           │
         │                └──────┬────────────┘
         │                       │
         │                ┌──────▼─────────┐
         │                │ Confirm Order  │
         │                └──────┬─────────┘
         │                       │
         └───────────┬───────────┘
                     │
            ┌────────▼─────────┐
            │ Payment Process  │
            │ (Validate)       │
            └────────┬─────────┘
                     │
            ┌────────▼────────┐
            │ SUCCESS?        │
            └────┬────────┬───┘
                 │        │
              YES│        │NO
                 │        └─────────────┐
                 ▼                      ▼
         ┌──────────────┐        ┌─────────────┐
         │ Show Receipt │        │ Error Page  │
         │ Order ID     │        │ (Retry)     │
         │ Details      │        └────┬────────┘
         └──────┬───────┘             │
                │              ┌──────▼──────┐
                │              │ Return to   │
                │              │ Checkout    │
                │              └─────────────┘
                │
         ┌──────▼──────┐
         │ Order Stored│
         │ in Database │
         └──────┬──────┘
                │
         ┌──────▼──────────────────┐
         │ Emails & SMS Sent       │
         │ (Confirmation Messages) │
         └──────┬───────────────────┘
                │
         ┌──────▼─────────────┐
         │ Access My Account  │
         │ (View Orders)      │
         └──────┬──────────────┘
                │
         ┌──────▼──────┐
         │ My Orders   │
         │ - View      │
         │ - Track     │
         │ - Review    │
         └─────────────┘
```

---

## Quick Navigation Overview

```
                    HOME PAGE
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
    ┌────────┐    ┌──────────┐    ┌──────────┐
    │Products│    │ About    │    │ Account  │
    │        │    │ Contact  │    │ Login    │
    │ • Ring │    │ Privacy  │    │ Logout   │
    │ • Neck │    │ Terms    │    │ My Orders│
    │ • Brace│    │ Values   │    │ Settings │
    │ • Earri│    │          │    │          │
    └────────┘    └──────────┘    └──────────┘
        │               │               │
        │               │               │
        └───────────────┼───────────────┘
                        │
                  ┌─────▼─────┐
                  │   CART     │
                  │  & CHECKOUT│
                  └────────────┘
```

---

## Page Structure

```
PAGES:
├─ HOME (index.html)
├─ PRODUCTS
│  ├─ Rings (ringc.html)
│  ├─ Necklaces (necklacec.html)
│  ├─ Bracelets (braceletc.html)
│  ├─ Earrings (earringc.html)
│  └─ Individual Product Page
│
├─ ACCOUNT
│  ├─ Login (login.html)
│  ├─ Register (register.html)
│  ├─ Account Dashboard (account.html)
│  └─ Order History
│
├─ SHOPPING
│  ├─ Cart (cart.html)
│  └─ Checkout (checkout.html)
│
├─ INFO PAGES
│  ├─ About (about.html)
│  ├─ Contact (contact.html)
│  ├─ Our Values (our-values.html)
│  ├─ Terms (terms.html)
│  └─ Privacy (privacy.html)
│
└─ ADMIN
   └─ Admin Dashboard (admin.html)
```

---

## Action Flow Summary

```
VISITOR
  ├─▶ Browse Products
  │   └─ Add to Cart
  │
  ├─▶ View Product Details
  │   ├─ Read Reviews
  │   ├─ Check Stock
  │   └─ Add to Cart
  │
  ├─▶ Manage Cart
  │   ├─ View Items
  │   ├─ Update Quantity
  │   └─ Remove Items
  │
  ├─▶ Checkout
  │   ├─ Enter Address
  │   ├─ Choose Payment
  │   └─ Place Order
  │
  └─▶ Order Confirmation
      ├─ View Receipt
      ├─ Receive Email
      └─ Receive SMS


CUSTOMER (Logged In)
  ├─▶ View Account
  │   ├─ Profile Info
  │   ├─ Saved Address
  │   └─ Payment Methods
  │
  ├─▶ View Orders
  │   ├─ Order Status
  │   ├─ Order Details
  │   └─ Write Review
  │
  └─▶ Update Profile
      ├─ Edit Address
      ├─ Change Password
      └─ Update Info


ADMIN
  ├─▶ View Customers
  │   └─ Customer List
  │
  ├─▶ Manage Orders
  │   ├─ View All Orders
  │   ├─ Update Status
  │   └─ Process Payments
  │
  ├─▶ Manage Inventory
  │   ├─ View Stock
  │   ├─ Update Stock
  │   └─ View Logs
  │
  └─▶ View Messages
      ├─ Contact Form
      ├─ Customer Feedback
      └─ Mark as Read
```

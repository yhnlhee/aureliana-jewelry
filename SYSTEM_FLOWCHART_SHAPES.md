# Aureliana Jewelry System Flowchart with Shapes

## Legend
```
○ = START/END (Circle)
□ = PROCESS (Rectangle)
◇ = DECISION (Diamond)
▶ = FLOW DIRECTION
```

---

## System Flowchart

```
                              ○
                            START
                              │
                              ▼
                    ┌─────────────────┐
                    │  USER VISITS    │
                    │    WEBSITE      │
                    └────────┬────────┘
                             │
                             ▼
                    ◇─────────────────◇
                   /                   \
                  /                     \
            LOGGED IN?              NEW USER?
               /                         \
              ○                           ○
             YES                         YES
              │                           │
              ▼                           ▼
    ┌──────────────────┐    ┌─────────────────────┐
    │ SHOW USER DATA   │    │ SHOW REGISTER PAGE  │
    │ (NAME, ADDRESS)  │    │ OR LOGIN PAGE       │
    └────────┬─────────┘    └──────────┬──────────┘
             │                         │
             └─────────────┬───────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ BROWSE PRODUCTS │
                  │  BY CATEGORY    │
                  └────────┬────────┘
                           │
                           ▼
                  ◇─────────────────◇
                 /                   \
                /                     \
          SELECT A               CONTINUE
          PRODUCT?               BROWSING?
             /                       \
            ○                         ○
           YES                       YES
            │                         │
            ▼                         │
    ┌───────────────────┐           │
    │ VIEW PRODUCT      │           │
    │ DETAILS, REVIEWS, │           │
    │ PRICE, IMAGES     │           │
    └────────┬──────────┘           │
             │                      │
             ▼                      │
    ◇─────────────────◇             │
   /                   \            │
  /                     \           │
ADD TO CART?       VIEW MORE?       │
   /                     \          │
  ○                       ○         │
 YES                     YES        │
  │                       │         │
  ▼                       └─────────┘
┌──────────────────┐
│ ADD ITEM TO CART │
│ (SESSION STORE)  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  CONTINUE SHOP?  │
└────────┬─────────┘
         │
    ◇────┴──────◇
   /            \
  /              \
YES             NO
 │               │
 │               ▼
 │      ┌─────────────────┐
 │      │  VIEW CART      │
 │      │  ITEMS & TOTALS │
 │      └────────┬────────┘
 │               │
 │               ▼
 │      ◇─────────────────◇
 │     /                   \
 │    /                     \
 │  PROCEED TO          MODIFY
 │  CHECKOUT?           CART?
 │   /                       \
 │  ○                         ○
 │ YES                       YES
 │  │                         │
 └──┘                         │
    │                         │
    │       ┌─────────────────┘
    │       │
    ▼       ▼
  ┌──────────────────┐
  │  ENTER SHIPPING  │
  │  ADDRESS & CITY  │
  └────────┬─────────┘
           │
           ▼
  ┌──────────────────┐
  │  SELECT PAYMENT  │
  │     METHOD       │
  │ (Credit/PayPal)  │
  └────────┬─────────┘
           │
           ▼
  ┌──────────────────┐
  │ REVIEW ORDER     │
  │ SUMMARY          │
  └────────┬─────────┘
           │
           ▼
  ┌──────────────────┐
  │ CONFIRM ORDER    │
  │ (PLACE ORDER)    │
  └────────┬─────────┘
           │
           ▼
  ┌──────────────────┐
  │ PROCESS PAYMENT  │
  │ VALIDATION       │
  └────────┬─────────┘
           │
           ▼
  ◇─────────────────◇
 /                   \
/                     \
PAYMENT           PAYMENT
SUCCESS?          FAILED?
  /                     \
 ○                       ○
YES                     YES
 │                       │
 ▼                       ▼
┌──────────────────┐   ┌──────────────┐
│ DEDUCT INVENTORY │   │ ERROR PAGE   │
│ LOG CHANGE       │   │ (RETRY)      │
└────────┬─────────┘   └──────┬───────┘
         │                    │
         ▼                    │
┌──────────────────┐          │
│ CREATE ORDER     │          │
│ IN DATABASE      │          │
└────────┬─────────┘          │
         │                    │
         ▼                    │
┌──────────────────┐          │
│ TRIGGER SERVICES │          │
│ • EMAIL (20pts)  │          │
│ • SMS (20pts)    │          │
│ • AI (20pts)     │          │
│ • PAYPAL (20pts) │          │
│ • API (22pts)    │          │
└────────┬─────────┘          │
         │                    │
         ▼                    │
┌──────────────────┐          │
│ SHOW RECEIPT     │          │
│ PAGE             │          │
│ (Order ID)       │          │
└────────┬─────────┘          │
         │                    │
         └──────┬─────────────┘
                │
                ▼
       ┌─────────────────┐
       │ VIEW MY ACCOUNT │
       │ (ORDER HISTORY) │
       └────────┬────────┘
                │
                ▼
                ○
              END
```

---

## Database Operations Flowchart

```
        SYSTEM REQUEST
             │
             ▼
    ┌──────────────────┐
    │ REQUEST RECEIVED │
    │ FROM USER        │
    └────────┬─────────┘
             │
             ▼
    ◇────────────────────◇
   /                      \
  /                        \
REQUIRES          NO       JUST
DATABASE?         ─────▶  DISPLAY
  │
  YES
  │
  ▼
┌────────────────┐
│ GET DB CONNECTION
│ (SQLite)        │
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ ACQUIRE DB LOCK
│ (Thread Safe)  │
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ EXECUTE QUERY  │
│ • SELECT       │
│ • INSERT       │
│ • UPDATE       │
│ • DELETE       │
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ SUCCESS?       │
└────────┬───────┘
         │
    ◇────┴──────◇
   /            \
  /              \
YES             NO
 │               │
 ▼               ▼
┌────────────┐  ┌──────────────┐
│ COMMIT     │  │ ROLLBACK     │
│ TRANSACTION│  │ TRANSACTION  │
└────────┬───┘  └────────┬─────┘
         │               │
         ▼               ▼
    ┌────────────┐  ┌─────────────┐
    │ RELEASE    │  │ RELEASE     │
    │ DB LOCK    │  │ DB LOCK     │
    │ & CLOSE    │  │ & CLOSE     │
    └────────┬───┘  └────────┬────┘
             │               │
             └───────┬───────┘
                     │
                     ▼
            ┌─────────────────┐
            │ LOG RESULT      │
            │ (Success/Error) │
            └────────┬────────┘
                     │
                     ▼
            ┌─────────────────┐
            │ RETURN RESPONSE │
            │ TO USER         │
            └────────┬────────┘
                     │
                     ▼
                     ○
                   END
```

---

## Integration Services Flowchart

```
           ORDER PLACED
                │
                ▼
    ┌──────────────────────┐
    │ ORDER CONFIRMED IN   │
    │ DATABASE             │
    └────────┬─────────────┘
             │
             ▼
    ┌──────────────────────┐
    │ START INTEGRATION    │
    │ SERVICES             │
    └─────┬──────┬──────┬──────┬────┐
          │      │      │      │    │
          ▼      ▼      ▼      ▼    ▼
        ┌──┐  ┌──┐  ┌──┐  ┌──┐  ┌───┐
        │1.│  │2.│  │3.│  │4.│  │5. │
        │  │  │  │  │  │  │  │  │   │
        └──┘  └──┘  └──┘  └──┘  └───┘
         │      │      │      │      │
         ▼      ▼      ▼      ▼      ▼
       ┌────┐┌───┐┌────┐┌────┐┌────┐
       │EMAIL││SMS││ AI ││PAY ││REST│
       │     ││   ││    ││PAL ││API │
       └─┬──┘└─┬─┘└─┬──┘└─┬──┘└─┬──┘
         │    │    │    │    │
    ┌────▼────▼────▼────▼────▼────┐
    │ VALIDATE INPUT DATA          │
    └────┬─────────────────────────┘
         │
         ▼
    ┌─────────────────────────────┐
    │ SEND TO EXTERNAL SERVICE    │
    └────┬───────────────────────┘
         │
         ▼
    ◇─────────────────────◇
   /                       \
  /                         \
RESPONSE                   RESPONSE
RECEIVED?                  TIMEOUT?
  /                           \
 ○                             ○
YES                           YES
 │                             │
 ▼                             ▼
┌──────────────────┐   ┌────────────────┐
│ VALIDATE         │   │ RETRY LOGIC    │
│ RESPONSE         │   │ (3 attempts)   │
└────────┬─────────┘   └────────┬───────┘
         │                      │
         ▼                      │
┌────────────────────┐          │
│ SUCCESS?           │          │
└────────┬───────────┘          │
         │                      │
    ◇────┴──────────┬───────────┘
   /               \
  /                 \
YES                 NO
 │                   │
 ▼                   ▼
┌────────────────┐ ┌──────────────┐
│ LOG SUCCESS    │ │ LOG FAILURE  │
│ STORE RESPONSE │ │ SEND ALERT   │
│ IN DATABASE    │ │ FALLBACK     │
└────────┬───────┘ └──────┬───────┘
         │                │
         └────────┬───────┘
                  │
                  ▼
         ┌────────────────┐
         │ ALL SERVICES   │
         │ COMPLETE?      │
         └────────┬───────┘
                  │
                  ▼
         ◇────────────────◇
        /                  \
       /                    \
      YES                   NO
       │                     │
       ▼                     ▼
    ┌─────────┐         ┌─────────────┐
    │SHOW     │         │SHOW ERROR & │
    │RECEIPT  │         │CONTACT ADMIN│
    │SUCCESS  │         │RETRY LATER  │
    └────┬────┘         └─────┬───────┘
         │                    │
         └──────────┬─────────┘
                    │
                    ▼
                    ○
                  END
```

---

## Authentication Flowchart

```
            USER VISITS
                │
                ▼
    ◇──────────────────────◇
   /                        \
  /                          \
ALREADY            NO        TRY TO LOGIN
LOGGED IN?         ─────▶    OR REGISTER
  │
  YES
  │
  ▼
┌─────────────┐         ┌──────────────┐
│ LOAD USER   │         │ SHOW AUTH    │
│ DATA FROM   │         │ FORM         │
│ SESSION     │         │              │
└────┬────────┘         └───────┬──────┘
     │                          │
     │                          ▼
     │                  ◇────────────────◇
     │                 /                  \
     │                /                    \
     │         LOGIN              REGISTER?
     │          /                         \
     │         ○                           ○
     │        YES                         YES
     │         │                           │
     │         ▼                           ▼
     │   ┌──────────────┐        ┌─────────────────┐
     │   │ CHECK EMAIL &│        │ VALIDATE INPUT  │
     │   │ PASSWORD     │        │ (Email, Pass)   │
     │   └───────┬──────┘        └────────┬────────┘
     │           │                        │
     │           ▼                        ▼
     │   ◇─────────────────◇      ┌──────────────┐
     │  /                   \     │ EMAIL ALREADY │
     │ /                     \    │ EXISTS?       │
     │CREDENTIALS     NO      │    └────┬─────────┘
     │CORRECT?        ─────── │         │
     │   /                \   │    ◇────┴──────◇
     │  ○                  ○  │   /            \
     │ YES                YES │  /              \
     │  │                  │  │ YES             NO
     │  │          ┌───────┘  │  │               │
     │  │          ▼          │  ▼               ▼
     │  │   ┌──────────────┐  │┌────────────┐┌──────────────┐
     │  │   │ SHOW ERROR   │  ││SHOW ERROR  ││HASH PASSWORD │
     │  │   │ INVALID CRED │  ││EMAIL EXISTS││CREATE ACCOUNT│
     │  │   └──────┬───────┘  │└─────┬──────┘└──────┬───────┘
     │  │          │          │      │              │
     │  │          └──────────┼──────┘              │
     │  │                     │                     │
     │  └─────────────┬───────┴──────────┬──────────┘
     │                │                  │
     │                ▼                  ▼
     │        ┌──────────────────┐
     │        │ SET SESSION USER_ID
     │        │ SET ROLE (admin/user)
     │        │ STORE IN COOKIES
     │        └────────┬─────────┘
     │                 │
     └─────────────┬───┘
                   │
                   ▼
        ┌──────────────────┐
        │ REDIRECT HOME    │
        │ PAGE             │
        └────────┬─────────┘
                 │
                 ▼
                 ○
               END
```

---

## Admin Dashboard Flowchart

```
              ADMIN LOGIN
                  │
                  ▼
    ┌────────────────────────┐
    │ VERIFY ADMIN ROLE      │
    │ IN SESSION             │
    └────────┬───────────────┘
             │
             ▼
    ◇────────────────────◇
   /                      \
  /                        \
IS ADMIN?              NO  (SHOW ERROR)
  │
  YES
  │
  ▼
┌────────────────────────────┐
│ LOAD ADMIN DASHBOARD       │
│ ┌──────────────────────┐   │
│ │ • Customer List      │   │
│ │ • Order Management   │   │
│ │ • Inventory Control  │   │
│ │ • Contact Messages   │   │
│ │ • Analytics          │   │
│ └──────────────────────┘   │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────┐
│ SELECT FUNCTION        │
└────┬────┬────┬────┬────┘
     │    │    │    │
     ▼    ▼    ▼    ▼
   ┌──┐┌──┐┌──┐┌──┐┌──┐
   │1.││2.││3.││4.││5.│
   └──┘└──┘└──┘└──┘└──┘
    │    │    │    │    │
    ▼    ▼    ▼    ▼    ▼
  ┌───┐┌───┐┌────┐┌───┐┌───┐
  │OD ││Ord││Inve││Msg││Ana│
  │ERS││Upd││NTRY││ &F││LYZ│
  │   ││ATE││UPD ││EED││ERS│
  │   ││   ││ATE ││   ││   │
  └─┬─┘└─┬─┘└─┬──┘└─┬─┘└─┬─┘
    │    │    │    │    │
    ▼    ▼    ▼    ▼    ▼
  ┌──────────────────────────┐
  │ PERFORM ACTION           │
  │ (View/Update/Delete)     │
  └────────┬─────────────────┘
           │
           ▼
  ┌──────────────────────────┐
  │ UPDATE DATABASE          │
  │ LOG ALL CHANGES          │
  │ AUDIT TRAIL              │
  └────────┬─────────────────┘
           │
           ▼
  ◇────────────────────────◇
 /                          \
/                            \
UPDATE                   LOG
SUCCESSFUL?              CHANGE
   /                         \
  ○                           ○
 YES                         YES
  │                           │
  ▼                           ▼
┌──────────────┐         ┌─────────────┐
│ RELOAD DATA  │         │ AUDIT LOG   │
│ REFRESH VIEW │         │ UPDATED     │
└────┬─────────┘         └─────┬───────┘
     │                         │
     └─────────────┬───────────┘
                   │
                   ▼
        ┌──────────────────┐
        │ SHOW SUCCESS MSG │
        │ BACK TO DASHBOARD
        └────────┬─────────┘
                 │
                 ▼
                 ○
               END
```

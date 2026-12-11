# Aureliana Jewelry System Architecture & Integration Flowchart

---

## 1. Overall System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    AURELIANA JEWELRY E-COMMERCE PLATFORM                    │
│                     Flask Backend + SQLite + Frontend                        │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
        ┌─────────────────────────────┼─────────────────────────────┐
        │                             │                             │
        ▼                             ▼                             ▼
    ┌──────────┐              ┌──────────────┐            ┌──────────────┐
    │ Frontend │              │  Flask App   │            │   Database   │
    │  (HTML/  │◄────────────►│  (app.py)    │◄──────────►│  (SQLite)    │
    │ CSS/JS)  │              │              │            │              │
    └──────────┘              └──────┬───────┘            └──────────────┘
                                     │
                ┌────────────────────┼────────────────────┐
                │                    │                    │
                ▼                    ▼                    ▼
           ┌─────────┐         ┌──────────┐        ┌──────────────┐
           │ WebSocket          │ REST API │        │  3rd-Party   │
           │(Real-time)│        │Endpoints │        │ Integrations │
           └─────────┘         └──────────┘        └──────────────┘
                │                    │
        ┌───────┴────────┐   ┌───────┴───────────────────────────────┐
        │                │   │                                       │
        ▼                ▼   ▼                                       ▼
   ┌──────────┐    ┌────────────────────────────────────────────────────┐
   │  Admin   │    │          5 INTEGRATION MODULES                     │
   │Dashboard │    │  ┌──────────────────────────────────────────────┐  │
   └──────────┘    │  │ [1] EMAIL    [2] SMS    [3] AI               │  │
                   │  │ [4] PAYPAL   [5] RESTful API                 │  │
                   │  └──────────────────────────────────────────────┘  │
                   └────────────────────────────────────────────────────┘
```

---

## 2. Core System Modules with Integrations

```
                        USER INTERACTION LAYER
                                │
                ┌───────────────┼───────────────┐
                │               │               │
                ▼               ▼               ▼
            ┌────────┐     ┌────────┐     ┌────────┐
            │Customer│     │ Admin  │     │ Guest  │
            │ Portal │     │Panel   │     │ Browser│
            └────┬───┘     └────┬───┘     └────┬───┘
                 │              │              │
                 └──────────────┼──────────────┘
                                │
                    ┌───────────▼───────────┐
                    │   Flask Application   │
                    │    (app.py)           │
                    └───────────┬───────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
        ▼                       ▼                       ▼
    ┌──────────┐          ┌──────────┐          ┌──────────┐
    │  ROUTES  │          │DATABASE  │          │UTILITIES │
    │  Layer   │          │  Layer   │          │  Layer   │
    └────┬─────┘          └────┬─────┘          └────┬─────┘
         │                     │                     │
    ┌────┴────────┐     ┌──────┴──────┐      ┌──────┴───────┐
    │             │     │             │      │              │
    ▼             ▼     ▼             ▼      ▼              ▼
┌─────────┐ ┌─────────┐┌─────────┐┌──────┐┌────────┐┌───────────┐
│/login   │ │/orders  ││/products││SQLite││Session ││Validation │
│/register│ │/checkout││/reviews ││Tables││Manager ││& Security │
│/account │ │/cart    ││/inventory││      ││        │└───────────┘
│/admin   │ │/api     ││/search  ││      ││        │
└─────────┘ └─────────┘└─────────┘└──────┘└────────┘
    │           │           │
    └───────────┼───────────┘
                │
    ┌───────────▼──────────────────────────────────┐
    │      5 INTEGRATED SERVICES (PHASE 2)         │
    │                                              │
    │  ┌────────┐  ┌────────┐  ┌────────┐        │
    │  │ EMAIL  │  │  SMS   │  │  AI    │        │
    │  │SERVICE │  │SERVICE │  │SERVICE │        │
    │  └────┬───┘  └────┬───┘  └────┬───┘        │
    │       │           │           │            │
    │  ┌────┴─────────┬─┴──────┬────┴──────┐    │
    │  │              │        │           │     │
    │  ▼              ▼        ▼           ▼     │
    │┌─────────┐┌───────────┐┌──────────┐┌──────┐│
    ││ PAYPAL  ││ RESTful   ││LOGGING & ││RETRY ││
    ││SERVICE  ││ API       ││ERROR    ││LOGIC ││
    ││         ││HANDLERS   ││HANDLING ││      ││
    │└────┬────┘└─────┬─────┘└────┬─────┘└──┬───┘│
    │     │           │           │         │    │
    └─────┼───────────┼───────────┼─────────┼────┘
          │           │           │         │
          └───────────┴───────────┴─────────┘
                      │
            ┌─────────▼──────────┐
            │  External APIs &   │
            │  Services          │
            └────────────────────┘
```

---

## 3. Data Flow Diagram - Customer Journey

```
                          CUSTOMER STARTS
                                │
                    ┌───────────┴────────────┐
                    │                        │
                    ▼                        ▼
            ┌──────────────┐        ┌──────────────┐
            │  Login/Signup│        │Browse Products
            └──────┬───────┘        └──────┬───────┘
                   │                       │
                   └───────────┬───────────┘
                               │
                        ┌──────▼──────┐
                        │ Browse Items │
                        └──────┬───────┘
                               │
                        ┌──────▼──────────┐
                        │  Add to Cart     │
                        │ (Session Store)  │
                        └──────┬───────────┘
                               │
                        ┌──────▼──────────┐
                        │  Proceed to      │
                        │  Checkout        │
                        └──────┬───────────┘
                               │
            ┌──────────────────┼──────────────────┐
            │                  │                  │
            ▼                  ▼                  ▼
      ┌─────────────┐   ┌──────────────┐   ┌──────────┐
      │ Enter       │   │ Select       │   │ Address  │
      │ Address     │   │ Payment      │   │ Region   │
      │ Details     │   │ Method       │   │ City     │
      └──────┬──────┘   └────┬─────────┘   └────┬─────┘
             │               │                  │
             └───────────────┼──────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Place Order     │
                    │  (Validated)     │
                    └────────┬─────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
    ┌─────────────┐  ┌──────────────┐ ┌──────────────┐
    │ Deduct      │  │  Create      │ │ PAYMENT      │
    │ Inventory   │  │  Order       │ │ PROCESSING   │
    │ (Log Change)│  │  Record      │ │              │
    └─────────────┘  └──────────────┘ └────────┬─────┘
            │              │                   │
            └──────────────┼───────────────────┘
                           │
        ┌──────────────────▼──────────────────┐
        │                                     │
        ├─▶ [1] EMAIL SERVICE                 │
        │   Send Order Confirmation           │
        │                                     │
        ├─▶ [2] SMS SERVICE                   │
        │   Send Order Status Alert           │
        │                                     │
        ├─▶ [3] PAYPAL INTEGRATION            │
        │   Process Payment                   │
        │                                     │
        ├─▶ [4] AI SERVICE                    │
        │   Analyze order & recommend         │
        │                                     │
        └─▶ [5] RESTFUL API                   │
            Make partner request              │
                           │
                    ┌──────▼──────┐
                    │Show Receipt &│
                    │Order Details │
                    └──────┬───────┘
                           │
                    ┌──────▼──────────┐
                    │ Order Complete  │
                    │ & Stored        │
                    └─────────────────┘
```

---

## 4. Integration Flow Diagram

```
                    AURELIANA SYSTEM (CORE)
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
   ┌─────────┐         ┌──────────┐         ┌──────────┐
   │ Orders  │         │ Customer │         │Inventory │
   │ Module  │         │ Module   │         │ Module   │
   └────┬────┘         └────┬─────┘         └─────┬────┘
        │                   │                     │
        │   ┌───────────────┼───────────────┐    │
        │   │               │               │    │
        ▼   ▼               ▼               ▼    ▼
   ┌─────────────────────────────────────────────────┐
   │          INTEGRATION ROUTER                     │
   │    (Decides which services to trigger)         │
   └──────────────┬──────────────────────────────────┘
                  │
        ┌─────────┴────────────────────────────┐
        │                                      │
        ▼                                      ▼
   ┌─────────────────────────┐      ┌─────────────────────────┐
   │  COMMUNICATION SERVICES │      │  PROCESSING SERVICES    │
   └────┬────────────────────┘      └────┬────────────────────┘
        │                                 │
        ├─ [1] EMAIL SERVICE              ├─ [3] AI SERVICE
        │   ├─ User Notification          │   ├─ Analyze Orders
        │   ├─ Order Confirmation         │   ├─ Product Rec
        │   ├─ Password Reset             │   ├─ Fraud Detection
        │   ├─ Marketing Emails           │   └─ Sentiment Analysis
        │   └─ Admin Alerts               │
        │                                 ├─ [4] PAYPAL SERVICE
        ├─ [2] SMS SERVICE                │   ├─ Create Payment
        │   ├─ OTP Verification           │   ├─ Process Trans
        │   ├─ Order Updates              │   ├─ Verify Payment
        │   ├─ Shipping Alerts            │   ├─ Webhook Handler
        │   └─ Delivery Notification      │   └─ IPN Handler
        │                                 │
        │                                 └─ [5] RESTful API
        │                                     ├─ Partner Integration
        │                                     ├─ Data Exchange
        │                                     ├─ Webhook Handler
        │                                     └─ API Documentation
        │
        └─────────────┬──────────────────────────────────┐
                      │                                  │
        ┌─────────────▼──────────────────────────────────▼──────┐
        │         EXTERNAL SERVICES & APIS                      │
        │                                                       │
        │  ┌──────────┐  ┌──────────┐  ┌───────────────┐       │
        │  │ SendGrid/│  │  Twilio/ │  │ OpenAI/      │       │
        │  │ Mailgun  │  │  AWS SNS │  │ Claude AI    │       │
        │  └──────────┘  └──────────┘  └───────────────┘       │
        │                                                       │
        │  ┌──────────────┐  ┌──────────────────────────┐       │
        │  │ PayPal API   │  │ Partner APIs             │       │
        │  │ - Production │  │ - Inventory Management   │       │
        │  │ - Sandbox    │  │ - Fulfillment Services   │       │
        │  │ - REST/SDK   │  │ - Shipping Integration   │       │
        │  └──────────────┘  └──────────────────────────┘       │
        │                                                       │
        └───────────────────────────────────────────────────────┘
```

---

## 5. Detailed Integration Points

```
┌─────────────────────────────────────────────────────────────────────┐
│                    EMAIL INTEGRATION (20 pts)                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  TRIGGERS:                                                          │
│  ├─ User Registration ──▶ Welcome Email                            │
│  ├─ Order Placed ──▶ Order Confirmation Email                      │
│  ├─ Order Shipped ──▶ Shipping Notification Email                  │
│  ├─ Password Reset ──▶ Reset Link Email                            │
│  ├─ Contact Form ──▶ Admin Notification Email                      │
│  └─ Admin Actions ──▶ Alert Email                                  │
│                                                                     │
│  ERROR HANDLING:                                                    │
│  ├─ Retry Logic (3x with exponential backoff)                      │
│  ├─ Fallback Queue (for delivery failure)                          │
│  ├─ Logging (all sent/failed emails)                               │
│  └─ Validation (email format, deliverability)                      │
│                                                                     │
│  EXTERNAL SERVICE: SendGrid / Mailgun / AWS SES                    │
│  API: REST Endpoint                                                │
│  Auth: API Keys                                                    │
│  Response: Status & Message ID                                     │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     SMS INTEGRATION (20 pts)                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  TRIGGERS:                                                          │
│  ├─ OTP Generation ──▶ Send OTP via SMS                            │
│  ├─ Order Confirmation ──▶ Order ID & Status                       │
│  ├─ Shipping Update ──▶ Tracking & Delivery Info                   │
│  ├─ Payment Alert ──▶ Transaction Confirmation                     │
│  ├─ Review Request ──▶ Customer Feedback Request                   │
│  └─ Admin Alert ──▶ Critical Action Notification                   │
│                                                                     │
│  ERROR HANDLING:                                                    │
│  ├─ Retry Logic (automatic resend)                                 │
│  ├─ Delivery Report (DR tracking)                                  │
│  ├─ Comprehensive Logging                                          │
│  └─ Phone Number Validation                                        │
│                                                                     │
│  EXTERNAL SERVICE: Twilio / AWS SNS / Nexmo                        │
│  API: REST Endpoint                                                │
│  Auth: API Keys & Account SID                                      │
│  Response: Message SID & Status                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    AI INTEGRATION (20 pts)                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  USE CASES:                                                         │
│  ├─ Product Recommendations ──▶ Based on history                   │
│  ├─ Fraud Detection ──▶ Anomaly analysis                           │
│  ├─ Sentiment Analysis ──▶ Review analysis                         │
│  ├─ Customer Support ──▶ Auto-responses                            │
│  ├─ Price Optimization ──▶ Dynamic pricing                         │
│  └─ Inventory Prediction ──▶ Demand forecasting                    │
│                                                                     │
│  INPUT PREPARATION:                                                │
│  ├─ Data Validation & Cleaning                                     │
│  ├─ Feature Engineering                                            │
│  ├─ Structured Format (JSON/XML)                                   │
│  └─ Rate Limiting                                                  │
│                                                                     │
│  EXTERNAL SERVICE: OpenAI / Claude / Anthropic                     │
│  API: REST Endpoint                                                │
│  Auth: API Keys                                                    │
│  Response: Generated Content / Classification                      │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│              PAYPAL INTEGRATION (20 pts)                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  PAYMENT FLOW:                                                      │
│  ├─ Create Payment ──▶ Generate payment link                       │
│  ├─ Redirect to PayPal ──▶ User completes payment                  │
│  ├─ Execute Payment ──▶ Process transaction                        │
│  ├─ Verify Payment ──▶ Confirm successful                          │
│  ├─ Webhook Handler ──▶ Listen for IPN events                      │
│  └─ Update Order ──▶ Mark as paid                                  │
│                                                                     │
│  SECURITY:                                                          │
│  ├─ HTTPS Only                                                     │
│  ├─ IPN Verification (Message authentication)                      │
│  ├─ CSRF Protection                                                │
│  ├─ Webhook Validation                                             │
│  └─ Error Handling & Rollback                                      │
│                                                                     │
│  EXTERNAL SERVICE: PayPal (Production & Sandbox)                   │
│  API: REST SDK                                                     │
│  Auth: Client ID & Secret                                          │
│  Response: Payment Status & Transaction ID                         │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│          RESTFUL API IMPLEMENTATION (22 pts)                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  CORE ENDPOINTS:                                                    │
│  ├─ GET /api/products ──▶ Retrieve product list                    │
│  ├─ POST /api/orders ──▶ Create new order                          │
│  ├─ PUT /api/orders/{id} ──▶ Update order status                   │
│  ├─ DELETE /api/cart/{id} ──▶ Remove cart item                     │
│  ├─ GET /api/inventory ──▶ Get stock levels                        │
│  └─ POST /api/reviews ──▶ Submit product review                    │
│                                                                     │
│  PARTNER INTEGRATION:                                              │
│  ├─ Inventory Sync ──▶ Share stock with partners                   │
│  ├─ Order Exchange ──▶ Send orders to fulfillment                  │
│  ├─ Data Sync ──▶ Bidirectional updates                            │
│  └─ Webhook Events ──▶ Real-time notifications                     │
│                                                                     │
│  DOCUMENTATION:                                                     │
│  ├─ Swagger/OpenAPI spec                                           │
│  ├─ Postman collection                                             │
│  ├─ Code examples                                                  │
│  └─ Error codes reference                                          │
│                                                                     │
│  VALIDATION & SECURITY:                                            │
│  ├─ Input Validation (type, range, format)                         │
│  ├─ Rate Limiting                                                  │
│  ├─ Authentication (API Keys / JWT)                                │
│  └─ CORS & Security Headers                                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 6. System Integration Architecture

```
                        CUSTOMER INTERACTION
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
            ┌──────────────┐       ┌──────────────┐
            │ Web Browser  │       │Mobile Browser│
            └──────┬───────┘       └──────┬───────┘
                   │                      │
                   └──────────┬───────────┘
                              │
                    ┌─────────▼──────────┐
                    │  Flask App Server  │
                    │   app.py (Route    │
                    │   Handlers)        │
                    └────┬───────────┬───┘
                         │           │
            ┌────────────┼───────────┼────────────┐
            │            │           │            │
            ▼            ▼           ▼            ▼
        ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
        │Auth    │  │Product │  │Order   │  │Inventory
        │Module  │  │Module  │  │Module  │  │Module
        └────┬───┘  └────┬───┘  └────┬───┘  └────┬───┘
             │           │           │           │
             └───────────┼───────────┴───────────┘
                         │
                    ┌────▼─────────────────────────┐
                    │  DATABASE (SQLite)           │
                    │  ├─ Clients Table            │
                    │  ├─ Orders Table             │
                    │  ├─ Inventory Table          │
                    │  ├─ Feedback Table           │
                    │  └─ Reviews Table            │
                    └────┬─────────────────────────┘
                         │
        ┌────────────────┼──────────────────────────────────────┐
        │                │                                      │
        ▼                ▼                                      ▼
    ┌───────────┐  ┌────────────────────┐  ┌──────────────────┐
    │Logging &  │  │ INTEGRATION LAYER  │  │  EXTERNAL APIS   │
    │Error      │  │                    │  │                  │
    │Handling   │  │ [1] EMAIL SERVICE  │  │ ┌──────────────┐ │
    │           │  │ [2] SMS SERVICE    │──▶│ Email Provider │ │
    │           │  │ [3] AI SERVICE     │  │ ├──────────────┤ │
    │           │  │ [4] PAYPAL SERVICE │──▶│ SMS Provider   │ │
    │           │  │ [5] API HANDLERS   │  │ ├──────────────┤ │
    │           │  │                    │  │ │ AI Provider    │ │
    │           │  │ Validation         │  │ ├──────────────┤ │
    │           │  │ Error Handling     │  │ │ PayPal API     │ │
    │           │  │ Retry Logic        │  │ ├──────────────┤ │
    │           │  │ Rate Limiting      │  │ │ Partner APIs   │ │
    │           │  └────────────────────┘  │ └──────────────┘ │
    └───────────┘                          └──────────────────┘
        │
        └───────────────────┬───────────────────┐
                            │                   │
                    ┌──────▼─────────┐  ┌──────▼──────┐
                    │Monitoring &    │  │Admin Panel  │
                    │Analytics       │  │& Dashboard  │
                    │                │  │             │
                    │• Logs          │  │• Metrics    │
                    │• Errors        │  │• Reports    │
                    │• Performance   │  │• Settings   │
                    └────────────────┘  └─────────────┘
```

---

## 7. Integration Sequencing

```
PHASE 2 IMPLEMENTATION SEQUENCE (Months 3-4)

WEEK 1-2: SETUP & FOUNDATION
└─ Setup integration infrastructure
└─ Configure environment variables (.env)
└─ Setup logging framework
└─ Setup error handling middleware
└─ Setup database for integration logs

WEEK 2-3: EMAIL INTEGRATION [20 pts]
└─ Select Email Provider (SendGrid/Mailgun)
└─ Create email_service.py
└─ Implement sending logic
└─ Add retry & fallback
└─ Add error handling
└─ Test email workflows
└─ Deploy & monitor

WEEK 3-4: SMS INTEGRATION [20 pts]
└─ Select SMS Provider (Twilio/AWS SNS)
└─ Create sms_service.py
└─ Implement sending logic
└─ Add delivery tracking
└─ Add error handling
└─ Test SMS workflows
└─ Deploy & monitor

WEEK 4-5: AI INTEGRATION [20 pts]
└─ Select AI Provider (OpenAI/Claude)
└─ Create ai_service.py
└─ Implement API calls
└─ Prepare input data
└─ Handle responses
└─ Add error handling
└─ Test AI workflows
└─ Deploy & monitor

WEEK 5-6: PAYPAL INTEGRATION [20 pts]
└─ Setup PayPal Developer Account
└─ Create payment_service.py
└─ Implement payment creation
└─ Setup webhook handlers (IPN)
└─ Implement verification
└─ Add security checks
└─ Test payment flow
└─ Deploy & monitor

WEEK 6-8: RESTFUL API [22 pts]
└─ Design API endpoints
└─ Create api_routes.py
└─ Implement GET/POST/PUT/DELETE
└─ Add validation & error handling
└─ Create API documentation
└─ Add authentication
└─ Create Swagger/Postman docs
└─ Test & deploy

WEEK 8: INTEGRATION & TESTING
└─ Integration testing
└─ End-to-end testing
└─ Performance testing
└─ Security testing
└─ User acceptance testing
└─ Bug fixes & optimization

COMPLETION: 122 POINTS TOTAL
```

---

## 8. Error Handling & Retry Flow

```
REQUEST TO EXTERNAL SERVICE
        │
        ▼
    ┌─────────┐
    │ SUCCESS │ ──▶ RESPONSE
    └─────────┘
        │
        ▼ (if FAIL)
    ┌──────────┐
    │ Check    │ 
    │ Retry    │
    │ Count    │
    └─────┬────┘
          │
    ┌─────┴──────────────┐
    │ < 3 ATTEMPTS?      │
    │                    │
    YES                  NO
    │                    │
    ▼                    ▼
┌─────────────────┐  ┌──────────────┐
│Wait & Retry     │  │Log Failure   │
│(Exponential     │  │Fallback      │
│ backoff)        │  │Queue/Notify  │
│                 │  │Admin         │
│Attempt: 1..2..3 │  │              │
└────────┬────────┘  └──────┬───────┘
         │                  │
         ▼                  ▼
    ┌─────────┐        ┌──────────┐
    │ Retry   │        │ FINAL    │
    │ Request │        │ FAILURE  │
    └────┬────┘        │ (Alert)  │
         │             └──────────┘
         │
    ┌────┴────────┐
    │SUCCESS?     │
    │             │
    YES           NO
    │             │
    ▼             ▼
┌────────┐   ┌──────────┐
│Response│   │Fallback  │
│Handler │   │Handler   │
└────────┘   │Queue Msg │
             │Send Alert│
             └──────────┘
```

---

## 9. Complete Request-Response Flow with All 5 Integrations

```
CUSTOMER PLACES ORDER (Checkout Page)
    │
    ▼
VALIDATION ✓
    │
    ▼
ORDER CREATED IN DATABASE
    │
    ├─ client_ID, order_number, total_amount
    ├─ shipping_address, payment_method
    └─ created_at timestamp
    │
    ▼
INVENTORY DEDUCTED
    │
    ├─ Update current_stock
    └─ Log inventory change
    │
    ┌───────────────────────────────────────┐
    │ TRIGGER INTEGRATIONS (5 Services)    │
    │                                       │
    ├─▶ [1] EMAIL SERVICE                  │
    │   ├─ Input: Customer email, Order ID │
    │   ├─ Validate email format           │
    │   ├─ Send confirmation email         │
    │   ├─ Retry (3x if fail)              │
    │   └─ Log result in database          │
    │                                       │
    ├─▶ [2] SMS SERVICE                    │
    │   ├─ Input: Phone number, Order ID   │
    │   ├─ Validate phone format           │
    │   ├─ Send SMS notification           │
    │   ├─ Retry (3x if fail)              │
    │   └─ Log result in database          │
    │                                       │
    ├─▶ [3] AI SERVICE                     │
    │   ├─ Input: Order data, Customer hist│
    │   ├─ Analyze order pattern           │
    │   ├─ Generate recommendations        │
    │   ├─ Store recommendations           │
    │   └─ Log result in database          │
    │                                       │
    ├─▶ [4] PAYPAL SERVICE                 │
    │   ├─ Input: Order amount, details    │
    │   ├─ Create payment request          │
    │   ├─ Generate payment URL            │
    │   ├─ Redirect user to PayPal         │
    │   ├─ Verify webhook response         │
    │   └─ Update order payment status     │
    │                                       │
    └─▶ [5] RESTFUL API                    │
        ├─ Input: Order data               │
        ├─ Validate request format         │
        ├─ Send to partner systems         │
        ├─ Receive response (XML/JSON)    │
        ├─ Parse & validate response       │
        └─ Log interaction in database     │
    │
    ▼
ALL SERVICES COMPLETE
    │
    ├─ All services triggered
    ├─ All responses logged
    └─ Order fully processed
    │
    ▼
SHOW RECEIPT PAGE
    │
    └─ Display order summary
    └─ Show order ID
    └─ Confirmation message
```

This comprehensive flowchart shows your complete system architecture with all 5 integrations!

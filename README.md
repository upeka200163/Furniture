# Modern Living — Furniture E-Commerce (React + Node + MongoDB)

## Features
- React/Vite storefront, product catalogue and details, cart and wishlist.
- Customer authentication and protected customer/admin routes.
- MongoDB-backed products, orders and stock reservation.
- Checkout with Cash on Delivery or PayHere hosted checkout.
- PayHere server-to-server notification signature verification before marking orders Paid.
- Email password reset with one-time 6-digit code (10-minute expiry).
- Admin product/order management.

## Requirements
Node.js 18+ (20 LTS recommended), npm, MongoDB local or Atlas.

## Setup
1. Extract the ZIP and open the `Furniture-FullStack` folder in VS Code.
2. Run `npm install` from the project root.
3. Copy `server/.env.example` to `server/.env`.
4. Set `MONGO_URI` and a long random `JWT_SECRET`.
5. Configure SMTP values to enable password reset email.
6. Configure PayHere sandbox Merchant ID and Merchant Secret.
7. Run `npm run dev`; open `http://localhost:5173`.

## PayHere setup
- Create/use a PayHere merchant account and enable Sandbox testing.
- In PayHere Integrations, register the exact public website domain and obtain the Merchant Secret for that domain.
- Set `PAYHERE_MERCHANT_ID`, `PAYHERE_MERCHANT_SECRET`, `PAYHERE_SANDBOX=true`.
- Deploy the API to a publicly reachable HTTPS URL and set `SERVER_PUBLIC_URL` to that API origin. PayHere cannot call a localhost notify URL.
- Set `CLIENT_URL` to the public frontend URL (comma-separated allowed origins are supported by the API).
- The callback endpoint is `POST /api/orders/payhere/notify`.
- After verified callback status code `2` and amount/currency checks, the order becomes Paid. Do not mark paid from the browser return URL.
- For live payments, change `PAYHERE_SANDBOX=false` only after PayHere approves the production domain and you install the live Merchant Secret.

## Password reset email
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM`. For Gmail, use an App Password (not your normal account password) and enable 2-step verification. Reset codes expire in 10 minutes and are stored hashed.

## Admin account
Register a normal account, then have a trusted database administrator change its `role` to `admin` in MongoDB. Sign out and sign in again. Never expose public admin registration.

## Important notes
- This is a development starter, not a production-certified store. Configure real credentials, HTTPS, public callback URL and test in PayHere Sandbox before accepting real payments.
- PayHere callback requires a publicly accessible API; it will not reach localhost.
- Payment/order flows should receive full end-to-end tests in a deployed staging environment. Failed-payment stock restoration and order lifecycle should be monitored.
- Never commit `server/.env`; it is excluded from this ZIP and ignored by Git.

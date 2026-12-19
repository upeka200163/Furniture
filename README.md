# Modern Living – Furniture E-Commerce Platform

A modern, full-stack furniture e-commerce platform built with **React, Node.js, Express.js, and MongoDB**. Modern Living provides customers with a seamless online shopping experience, secure authentication, convenient checkout options, and an intuitive product browsing interface.

The platform also includes an administrative dashboard for managing products, orders, and inventory.

---

## Project Overview

**Modern Living** is designed to simplify online furniture shopping through a responsive storefront and a robust backend architecture.

Customers can explore furniture collections, manage their shopping carts and wishlists, create accounts, and place orders using Cash on Delivery or PayHere online payments.

Administrators can manage products, monitor orders, and maintain inventory through protected administrative functionality.

## Key Features

### Customer Features
- User registration and secure login.
- Protected customer accounts and authentication.
- Browse and explore furniture collections.
- View detailed product information.
- Add products to shopping cart.
- Manage wishlist items.
- Secure checkout process.
- Cash on Delivery (COD) payment option.
- PayHere online payment integration.
- Email-based password reset.
- Order and stock management.

### Admin Features
- Protected administrator access.
- Product management.
- Order management.
- Inventory and stock management.
- Customer order monitoring.

### Payment & Security
- PayHere hosted checkout integration.
- PayHere server-to-server payment notification verification.
- Payment signature validation.
- Order amount and currency verification.
- JWT-based authentication.
- Protected customer and admin routes.
- Password reset using a one-time 6-digit verification code.
- Password reset codes expire after 10 minutes.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| Payments | PayHere Payment Gateway |
| Email Service | SMTP / Nodemailer |
| Package Manager | npm |
| Development Tools | Visual Studio Code, Git, GitHub |

---

## Project Structure

```text
Furniture-FullStack/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env.example
│   ├── package.json
│   └── ...
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## System Requirements

Before running the project, ensure that you have installed:

- Node.js 18 or later (Node.js 20 LTS recommended).
- npm (included with Node.js).
- MongoDB Community Server or MongoDB Atlas.
- Visual Studio Code (recommended).
- Git (optional).

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Alternatively, download and extract the project ZIP file.

### 2. Open the Project

Open the main `Furniture-FullStack` directory in Visual Studio Code.

### 3. Install Root Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

### 5. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 6. Configure Environment Variables

Navigate to the `server` directory.

Copy `.env.example` and create a new file named `.env`.

Configure the required environment variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/modern_living

JWT_SECRET=YOUR_LONG_RANDOM_SECRET

CLIENT_URL=http://localhost:5173
SERVER_PUBLIC_URL=https://your-public-api-domain.com
```

Add your actual SMTP and PayHere sandbox credentials when configuring those services.

**Important:** Never upload your `.env` file or private credentials to GitHub.

### 7. Start MongoDB

Ensure that your MongoDB Community Server is installed and running.

The default local database connection is:

```text
mongodb://127.0.0.1:27017/modern_living
```

### 8. Run the Application

Return to the project root directory:

```bash
cd ..
```

Start the development servers:

```bash
npm run dev
```

Open the frontend in your browser:

**Frontend:** http://localhost:5173

**Backend:** http://localhost:5000

---

## Populate the Product Catalogue

The included catalogue contains **30 sample products** across seven categories:

| Category | Products |
|---|---:|
| Living | 5 |
| Seating | 5 |
| Tables | 4 |
| Bedroom | 4 |
| Storage | 4 |
| Lighting | 4 |
| Decor | 4 |

After configuring `server/.env` and starting MongoDB, run this command once from the project root:

```bash
npm run seed
```

The seed command adds missing sample products and updates matching products by name. It does not delete the rest of your product collection. Product images use local assets or image URLs; an image fallback is shown if an external image cannot load.

## PayHere Payment Gateway Configuration

Modern Living supports online payments through the PayHere hosted checkout system.

### Sandbox Configuration

1. Create or access a PayHere merchant account.
2. Enable Sandbox testing.
3. Register the appropriate website domain.
4. Obtain the Sandbox Merchant ID and Merchant Secret.
5. Configure the following environment variables:

```env
PAYHERE_MERCHANT_ID=YOUR_MERCHANT_ID
PAYHERE_MERCHANT_SECRET=YOUR_MERCHANT_SECRET
PAYHERE_SANDBOX=true
```

### Payment Notification

The backend uses the following notification endpoint:

```text
POST /api/orders/payhere/notify
```

PayHere requires a publicly accessible HTTPS API endpoint to deliver payment notifications.

**Note:** PayHere cannot send notifications directly to a localhost API URL.

The system verifies the payment notification signature, payment status, amount, and currency before marking an order as paid.

The browser return URL alone is never treated as proof of successful payment.

---

## Email Password Reset Configuration

The application supports password recovery through email verification.

Configure the following SMTP environment variables:

```env
SMTP_HOST=YOUR_SMTP_HOST
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=YOUR_EMAIL_ADDRESS
SMTP_PASS=YOUR_EMAIL_APP_PASSWORD
SMTP_FROM=YOUR_EMAIL_ADDRESS
```

For Gmail:
- Enable 2-Step Verification.
- Generate a Google App Password.
- Use the App Password instead of your regular Gmail password.

Password reset codes are:
- Six digits long.
- Valid for 10 minutes.
- Stored in hashed form.

---

## Administrator Account Setup

For security reasons, public administrator registration is not enabled.

To create an administrator account:

1. Register a normal customer account.
2. Ask a trusted database administrator to update the account's `role` field to `admin` in MongoDB.
3. Sign out of the application.
4. Sign in again to access the administrator functionality.

Never expose administrator registration or database credentials publicly.

---

## Security Considerations

- Keep all environment variables private.
- Use a strong, randomly generated JWT secret.
- Never commit `.env` files to GitHub.
- Use HTTPS in deployed environments.
- Validate and verify PayHere payment notifications on the backend.
- Protect administrator routes.
- Use PayHere Sandbox for testing before enabling live payments.
- Configure secure SMTP credentials.

---

## Testing & Deployment

This repository is a development starter project and is not yet production-certified.

Before production deployment:

- Test customer registration and authentication.
- Test product browsing and cart operations.
- Test checkout and order creation.
- Verify successful and failed PayHere Sandbox payments.
- Test stock reservation and restoration.
- Test password reset email delivery.
- Validate administrator permissions.
- Deploy the backend with a publicly accessible HTTPS URL.
- Configure the frontend and backend production environment variables.

Monitor payment notifications and order lifecycle events after deployment.

---

## Future Enhancements

Potential improvements include:

- Product reviews and ratings.
- Advanced product filtering and search.
- Customer order tracking.
- Online payment history.
- Discount codes and promotional offers.
- Enhanced admin analytics dashboard.
- Product recommendations.
- Improved mobile shopping experience.

---

## License

This project is developed for educational and development purposes.

A suitable open-source license can be added before public distribution.

---

## Developer

**Modern Living – Furniture E-Commerce Platform**

Full-Stack Web Application Development

**Technologies:** React.js | Node.js | Express.js | MongoDB | PayHere

**Repository:** YOUR_GITHUB_REPOSITORY_URL
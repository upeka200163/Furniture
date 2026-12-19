# MODERN LIVING
### Furniture & Home Décor E-Commerce Platform

<div align="center">

**Transform Your Space. Elevate Your Lifestyle.**

A modern full-stack furniture e-commerce platform designed to deliver a seamless, secure, and user-friendly online shopping experience.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-2F6F62?style=for-the-badge)](https://modernlivin.netlify.app/)
[![Backend API](https://img.shields.io/badge/Backend%20API-Visit%20API-2563EB?style=for-the-badge)](https://furniture-sxhp.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/upeka200163/Furniture)

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)

</div>

---

## 🌐 Project Links

| Resource | Link |
|---|---|
| **Live Website** | https://modernlivin.netlify.app/ |
| **Backend API** | https://furniture-sxhp.vercel.app/ |
| **GitHub Repository** | https://github.com/upeka200163/Furniture |

---

## 📌 About the Project

**Modern Living** is a full-stack furniture and home décor e-commerce web application developed to provide customers with a convenient and seamless online shopping experience.

The platform enables customers to explore furniture collections, browse product categories, view detailed product information, manage shopping carts and wishlists, and place orders using convenient payment options.

Built using **React.js, Node.js, Express.js, and MongoDB**, the application combines a responsive frontend with backend services, secure authentication, order processing, and online payment integration.

It also includes administrative functionality for managing products, customer orders, and inventory.

## ✨ Key Features

### 🛍️ Customer Features

- Customer registration and secure login.
- Protected customer accounts.
- Browse furniture collections and categories.
- View detailed product information and images.
- Add products to the shopping cart.
- Manage wishlist items.
- Secure checkout process.
- Cash on Delivery (COD).
- PayHere online payment integration.
- Email-based password recovery.
- Order and stock management functionality.

### ⚙️ Admin Features

- Protected administrator access.
- Add and manage furniture products.
- Product and category management.
- Customer order management.
- Monitor customer orders.
- Inventory and stock management.

### 🔐 Security & Payment Features

- JWT-based authentication.
- Protected customer and administrator routes.
- PayHere hosted checkout integration.
- Server-to-server payment notification verification.
- Payment signature validation.
- Payment amount and currency verification.
- Six-digit password reset verification code.
- Password reset code expiration after 10 minutes.
- Hashed password reset codes.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| Payment Gateway | PayHere |
| Email Service | SMTP, Nodemailer |
| Package Manager | npm |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| Frontend Hosting | Netlify |
| Backend Hosting | Vercel |

---

## 📂 Project Structure

```text
Furniture/
│
├── .github/
│   └── workflows/
│
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

Follow these instructions to run Modern Living on your local machine.

### 1. Prerequisites

Make sure you have installed:

- Node.js 18 or later (Node.js 20 LTS recommended).
- npm.
- MongoDB Community Server or MongoDB Atlas.
- Git.
- Visual Studio Code (recommended).

### 2. Clone the Repository

```bash
git clone https://github.com/upeka200163/Furniture.git
```

Navigate to the project directory:

```bash
cd Furniture
```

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

Return to the project root directory:

```bash
cd ..
```

### 6. Configure Environment Variables

Navigate to the `server` folder.

Copy the `.env.example` file and create a new file named `.env`.

Configure the required environment variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/modern_living

JWT_SECRET=YOUR_LONG_RANDOM_SECRET

CLIENT_URL=http://localhost:5173
SERVER_PUBLIC_URL=https://your-public-api-domain.com
```

Add the required SMTP and PayHere configuration when setting up those services.

**Important:** Never upload your `.env` file, passwords, JWT secrets, or payment credentials to GitHub.

### 7. Start MongoDB

Make sure MongoDB Community Server is installed and running.

Default local MongoDB connection:

```text
mongodb://127.0.0.1:27017/modern_living
```

You can also use MongoDB Atlas by configuring the appropriate connection string in your `.env` file.

### 8. Populate the Product Catalogue

The project includes 30 sample furniture products across 7 categories.

Run the following command from the project root:

```bash
npm run seed
```

The seed script adds missing sample products and updates matching products by name without deleting the rest of the product collection.

### 9. Run the Application

Start the development servers:

```bash
npm run dev
```

Open the application in your browser:

| Service | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

## 🌍 Deployment

Modern Living is deployed using separate frontend and backend hosting services.

| Component | Platform | URL |
|---|---|---|
| Frontend | Netlify | https://modernlivin.netlify.app/ |
| Backend API | Vercel | https://furniture-sxhp.vercel.app/ |
| Source Code | GitHub | https://github.com/upeka200163/Furniture |

**Deployment Configuration:**

- Configure the frontend to communicate with the deployed backend API.
- Set the correct production API URL in the frontend environment configuration.
- Configure MongoDB Atlas or another reachable MongoDB database for the deployed backend.
- Set the required production environment variables in the hosting platforms.
- Configure CORS to allow the deployed frontend domain.
- Use HTTPS for deployed services.

Backend-dependent functionality requires a reachable backend, a properly configured database, and valid production environment variables.

---

## 💳 PayHere Payment Gateway Integration

Modern Living supports online payments through the PayHere hosted checkout system.

### Sandbox Configuration

1. Create or access a PayHere merchant account.
2. Enable Sandbox testing.
3. Obtain your Sandbox Merchant ID and Merchant Secret.
4. Configure the following variables inside `server/.env`.

```env
PAYHERE_MERCHANT_ID=YOUR_MERCHANT_ID
PAYHERE_MERCHANT_SECRET=YOUR_MERCHANT_SECRET
PAYHERE_SANDBOX=true
```

### Payment Notification Endpoint

```text
POST /api/orders/payhere/notify
```

PayHere requires a publicly accessible HTTPS backend endpoint to deliver payment notifications.

A localhost API URL cannot receive PayHere server-to-server notifications.

The backend verifies payment notification signatures, payment status, amount, and currency before an order is marked as paid.

**Note:** Use PayHere Sandbox for testing before configuring live payments.

---

## 📧 Email Password Reset Configuration

The application supports email-based password recovery using a one-time verification code.

Configure the following SMTP environment variables:

```env
SMTP_HOST=YOUR_SMTP_HOST
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=YOUR_EMAIL_ADDRESS
SMTP_PASS=YOUR_EMAIL_APP_PASSWORD
SMTP_FROM=YOUR_EMAIL_ADDRESS
```

### Gmail Configuration

1. Enable Google 2-Step Verification.
2. Generate a Google App Password.
3. Configure the App Password in `SMTP_PASS`.
4. Never use or expose your regular Gmail password.

### Password Reset Security

- Six-digit verification code.
- 10-minute expiration time.
- Verification codes stored in hashed form.

---

## 👨‍💻 Administrator Account Setup

For security reasons, public administrator registration is disabled.

To create an administrator account:

1. Register a normal customer account.
2. Ask an authorized database administrator to update the account's `role` field to `admin` in MongoDB.
3. Sign out of the application.
4. Sign in again to access administrator functionality.

Never expose administrator registration or database credentials publicly.

---

## 🔒 Security Considerations

- Keep all environment variables private.
- Use a strong and unique JWT secret.
- Never commit `.env` files to GitHub.
- Use HTTPS in deployed environments.
- Verify PayHere payment notifications on the backend.
- Protect administrator routes.
- Keep PayHere Sandbox enabled during testing.
- Configure secure SMTP credentials.

---

## 🧪 Testing & Deployment Readiness

This repository is a development implementation and is not yet production-certified.

Before production deployment, perform end-to-end testing of:

- Customer registration and login.
- Authentication and protected routes.
- Product browsing and product details.
- Cart and wishlist functionality.
- Checkout and order creation.
- Successful, failed, and cancelled PayHere Sandbox payments.
- Payment notification verification.
- Stock reservation and restoration.
- Password reset email delivery.
- Administrator permissions.
- Product and order management.
- Production frontend and backend configuration.

---

## 🔮 Future Enhancements

Potential improvements for future development:

- Product reviews and ratings.
- Advanced product search and filtering.
- Customer order tracking.
- Payment history.
- Discount codes and promotional campaigns.
- Enhanced administrator analytics dashboard.
- Personalized product recommendations.
- Improved mobile shopping experience.

---

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome.

For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

This project is developed for educational and development purposes.

No open-source license has currently been specified.

---

## 👩‍💻 Developer

**Modern Living – Furniture & Home Décor E-Commerce Platform**

Full-Stack Web Application Development

**Technologies:** React.js | Node.js | Express.js | MongoDB | PayHere

**GitHub Repository:**  
https://github.com/upeka200163/Furniture

**Live Website:**  
https://modernlivin.netlify.app/

**Backend API:**  
https://furniture-sxhp.vercel.app/

---

<div align="center">

### 🏡 MODERN LIVING

**Transform Your Space. Elevate Your Lifestyle.**

Thank you for visiting Modern Living!

</div>
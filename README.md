<div align="center">

# MODERN LIVING
### Furniture & Home Décor E-Commerce Platform

**Transform Your Space. Elevate Your Lifestyle.**

A modern full-stack furniture e-commerce platform designed to deliver a seamless, secure, and user-friendly online shopping experience.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-2F6F62?style=for-the-badge)](https://modernlivin.netlify.app/)
[![Backend API](https://img.shields.io/badge/Backend%20API-Visit%20API-2563EB?style=for-the-badge)](https://furniture-sxhp.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/upeka200163/Furniture)

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/API-Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

[About](#-about-the-project) • [Features](#-key-features) • [Tech Stack](#%EF%B8%8F-technology-stack) • [Setup](#-installation--setup) • [Deployment](#-deployment) • [PayHere](#-payhere-payment-gateway-integration)

</div>

---

## 🌐 Project Links

| Resource | URL |
| :--- | :--- |
| **Live Website** | [https://modernlivin.netlify.app/](https://modernlivin.netlify.app/) |
| **Backend API** | [https://furniture-sxhp.vercel.app/](https://furniture-sxhp.vercel.app/) |
| **GitHub Repository** | [https://github.com/upeka200163/Furniture](https://github.com/upeka200163/Furniture) |

---

## 📌 About the Project

**Modern Living** is a full-stack furniture and home décor e-commerce web application built to provide customers with a convenient, responsive, and reliable online shopping experience.

Customers can explore furniture collections, browse product categories, inspect detailed product information, manage shopping carts and wishlists, and place orders using flexible payment options. Built with **React.js, Node.js, Express.js, and MongoDB**, the platform combines a clean frontend with secure authentication, order processing, online payment integration, and an administrative interface for managing products, orders, and inventory.

---

## ✨ Key Features

| Category | Capabilities |
| :--- | :--- |
| **🛍️ Customer Experience** | Customer registration & secure login • Protected customer accounts • Browse collections & categories • Detailed product views & imagery • Shopping cart & wishlist management • Secure checkout • Cash on Delivery (COD) • PayHere online payments • Email-based password recovery • Order & stock management |
| **⚙️ Admin Capabilities** | Protected administrator access • Add & manage furniture products • Product & category management • Monitor & manage customer orders • Inventory & stock management |
| **🔐 Security & Payments** | JWT-based authentication • Protected customer & admin routes • PayHere hosted checkout • Server-to-server payment notification verification • Signature, amount & currency validation • 6-digit password reset code (hashed, 10-minute expiry) |

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Vite |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Authentication** | JSON Web Token (JWT) |
| **Payment Gateway** | PayHere |
| **Email Service** | SMTP, Nodemailer |
| **Tooling** | npm, Git, GitHub, Visual Studio Code |
| **Hosting** | Netlify (Frontend), Vercel (Backend) |

---

## 📂 Project Structure

```text
Furniture/
├── .github/
│   └── workflows/
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── package.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** 18 or later (Node.js 20 LTS recommended)
- **npm**
- **MongoDB** Community Server or MongoDB Atlas
- **Git**
- **Visual Studio Code** (recommended)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/upeka200163/Furniture.git
cd Furniture

# Install root, backend, and frontend dependencies
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

### 2. Configure Environment Variables

Navigate to `server/`, copy `.env.example` to a new file named `.env`, and configure your values:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/modern_living
JWT_SECRET=YOUR_LONG_RANDOM_SECRET

CLIENT_URL=http://localhost:5173
SERVER_PUBLIC_URL=https://your-public-api-domain.com
```

> **Important:** Never commit your `.env` file, passwords, JWT secrets, or payment credentials to GitHub. Add SMTP and PayHere variables when configuring those services.

### 3. Start MongoDB & Seed the Catalogue

Ensure MongoDB Community Server is running locally (default: `mongodb://127.0.0.1:27017/modern_living`), or provide a MongoDB Atlas connection string in `server/.env`.

Populate the database with the **30 sample furniture products across 7 categories**:

```bash
npm run seed
```

*The seed script inserts missing sample products and updates matching ones by name without deleting other items in the collection.*

### 4. Run the Application

```bash
npm run dev
```

| Service | Local URL |
| :--- | :--- |
| **Frontend** | `http://localhost:5173` |
| **Backend API** | `http://localhost:5000` |

---

## 🌍 Deployment

Modern Living is deployed with decoupled frontend and backend hosting:

| Component | Platform | Production URL |
| :--- | :--- | :--- |
| **Frontend** | Netlify | [https://modernlivin.netlify.app/](https://modernlivin.netlify.app/) |
| **Backend API** | Vercel | [https://furniture-sxhp.vercel.app/](https://furniture-sxhp.vercel.app/) |
| **Source Code** | GitHub | [https://github.com/upeka200163/Furniture](https://github.com/upeka200163/Furniture) |

**Deployment Checklist:**
- Point the frontend to the production backend API URL via environment configuration.
- Configure MongoDB Atlas (or another reachable MongoDB instance) for the deployed backend.
- Add all required production environment variables in Netlify and Vercel.
- Configure CORS on the backend to allow the deployed Netlify domain.
- Serve all deployed services over HTTPS.

---

## 💳 PayHere Payment Gateway Integration

Modern Living integrates **PayHere** hosted checkout for online payments.

### Sandbox Configuration

1. Create or access a PayHere merchant account and enable **Sandbox** mode.
2. Retrieve your Sandbox **Merchant ID** and **Merchant Secret**.
3. Add them to `server/.env` (and your Vercel environment variables):

```env
PAYHERE_MERCHANT_ID=YOUR_MERCHANT_ID
PAYHERE_MERCHANT_SECRET=YOUR_MERCHANT_SECRET
PAYHERE_SANDBOX=true
```

### Payment Notification Endpoint

```text
POST /api/orders/payhere/notify
```

> PayHere requires a publicly accessible **HTTPS** backend endpoint to deliver server-to-server notifications (localhost cannot receive them). The backend verifies the notification signature, payment status, amount, and currency before marking an order as paid. Always test with Sandbox before switching to live payments.

---

## 📧 Email Password Reset Configuration

Configure SMTP credentials in `server/.env` for one-time verification code delivery:

```env
SMTP_HOST=YOUR_SMTP_HOST
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=YOUR_EMAIL_ADDRESS
SMTP_PASS=YOUR_EMAIL_APP_PASSWORD
SMTP_FROM=YOUR_EMAIL_ADDRESS
```

- **Gmail Setup:** Enable Google 2-Step Verification, generate an **App Password**, and place it in `SMTP_PASS` (never use your regular Gmail password).
- **Reset Security:** 6-digit verification codes expire after **10 minutes** and are stored in hashed form.

---

## 👨‍💻 Administrator Account Setup

Public administrator registration is disabled for security. To grant admin access:

1. Register a standard customer account.
2. Update that user's `role` field to `admin` directly in MongoDB (via an authorized database administrator).
3. Sign out and sign back in to access administrator routes.

---

## 🔒 Security Considerations

- Keep all environment variables private and never commit `.env` files.
- Use a strong, unique `JWT_SECRET`.
- Enforce HTTPS in all deployed environments.
- Validate PayHere payment notifications server-side before fulfilling orders.
- Keep administrator routes protected and PayHere Sandbox enabled during testing.

---

## 🧪 Testing & Deployment Readiness

This repository is a development implementation and is not yet production-certified. Before full production launch, verify:

- [ ] Customer registration, login, authentication, and protected routes
- [ ] Product browsing, product details, cart, and wishlist flows
- [ ] Checkout, order creation, and stock reservation/restoration
- [ ] PayHere Sandbox payments (success, failure, cancellation) & notification verification
- [ ] Password reset email delivery & code expiration
- [ ] Administrator permissions, product management, and order management
- [ ] Production frontend/backend environment configuration

---

## 🔮 Future Enhancements

- Product reviews and ratings
- Advanced product search and filtering
- Customer order tracking and payment history
- Discount codes and promotional campaigns
- Enhanced administrator analytics dashboard
- Personalized product recommendations
- Improved mobile shopping experience

---

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is developed for educational and development purposes. No open-source license has currently been specified.

---

## 👩‍💻 Developer

**Modern Living – Furniture & Home Décor E-Commerce Platform**

Full-Stack Web Application Development

**Technologies:** React.js | Node.js | Express.js | MongoDB | PayHere

[![GitHub](https://img.shields.io/badge/GitHub-upeka200163-181717?style=flat-square&logo=github)](https://github.com/upeka200163)

[![Live Demo](https://img.shields.io/badge/Live-modernlivin.netlify.app-2F6F62?style=flat-square)](https://modernlivin.netlify.app/)

[![API](https://img.shields.io/badge/API-furniture--sxhp.vercel.app-2563EB?style=flat-square)](https://furniture-sxhp.vercel.app/)

---

<div align="center">

### 🏡 MODERN LIVING

**Transform Your Space. Elevate Your Lifestyle.**

Thank you for visiting Modern Living!

</div>

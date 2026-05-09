# 🌿 Celestial Ayurveda | Luxury Ayurvedic E-commerce

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/atlas)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **Experience the synergy of ancient wisdom and modern technology.** Celestial Ayurveda is a premium, high-conversion e-commerce platform designed for luxury Ayurvedic wellness brands.

---

## ✨ Project Overview

Celestial Ayurveda is built with a focus on **aesthetic excellence**, **performance**, and **user trust**. Inspired by world-class luxury brands like Forest Essentials and Kama Ayurveda, this platform delivers a seamless, high-end shopping experience powered by the latest web technologies.

### 🌟 Key Features

- **💎 Luxury UI/UX**: Immersive design with fluid animations using Framer Motion.
- **📱 Responsive Excellence**: Mobile-first architecture optimized for all devices.
- **⚡ Performance First**: Powered by Next.js 16 with Turbopack for ultra-fast load times.
- **🔐 Secure Authentication**: Integrated NextAuth for secure, multi-provider login (Email/Credentials & Google).
- **💳 Payment Integration**: Secure checkout flow with Razorpay integration.
- **📊 Admin Ecosystem**: A comprehensive, dark-themed SaaS-style dashboard for managing the entire sanctuary.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Auth**: [NextAuth.js](https://next-auth.js.org/)
- **Payments**: [Razorpay](https://razorpay.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)

---

## 🏗️ Core Modules

### 🛡️ Authentication & Authorization
- **Role-Based Access Control (RBAC)**: Distinct permissions for `admin` and `user`.
- **JWT Session Handling**: Secure, long-lived sessions with role propagation.
- **Protected Routes**: Middleware/Proxy-level protection for sensitive areas.

### 👑 Admin Sanctuary
- **Celestial Insights**: Real-time analytics dashboard with interactive charts.
- **Inventory Rituals**: Full CRUD for products, categories, and variants.
- **Order Journeys**: Track and manage orders from pending to delivered.
- **Wisdom Management**: Comprehensive user and SEO management tools.

### 🛍️ Storefront Experience
- **Luxury Product Pages**: High-conversion PDPs with ingredient highlights and usage rituals.
- **Dynamic Cart**: Persistent, synchronized cart across devices.
- **Checkout Ritual**: Streamlined multi-step checkout with address management.

---

## 🚀 Getting Started

### 1️⃣ Prerequisites
- Node.js (v20 or higher)
- MongoDB Atlas Account
- Razorpay API Keys

### 2️⃣ Installation
```bash
git clone https://github.com/SantoshKrP512/celestial-ayurveda.git
cd celestial-ayurveda
npm install
```

### 3️⃣ Environment Setup
Create a `.env.local` file in the root directory:
```env
# Database
MONGODB_URI=your_mongodb_atlas_uri

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

# OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_id
GOOGLE_CLIENT_SECRET=your_google_secret

# Payments
RAZORPAY_KEY_ID=your_razorpay_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### 4️⃣ Database Seeding
Run the following command to create the default admin account:
```bash
npm run seed
```
- **Admin Email**: `admin@ayurveda.com`
- **Admin Password**: `Admin@123`

### 5️⃣ Run Locally
```bash
npm run dev
```

---

## 📸 Screenshots


| Home Page | Shop Page | Admin Dashboard | Footer |
| :---: | :---: | :---: | :---: |
| ![Home](./screenshots/home.png) | ![Shop](./screenshots/shop.png) | ![Admin](./screenshots/admin.png) | ![Footer](./screenshots/footer.png) |

---

## 🔮 Future Improvements

- [ ] AI-powered Ayurvedic Dosha Quiz for personalized recommendations.
- [ ] PWA integration for offline accessibility.
- [ ] Multi-currency and International shipping modules.
- [ ] Advanced subscription-based "Ritual Boxes".

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Developed with ❤️ by [Santosh Kumar Paswan](https://github.com/SantoshKrP512)

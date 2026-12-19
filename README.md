<div align="center">

# 🛒 Matural

### A full-stack e-commerce store, live with real customers.
**1,000+ monthly users · Lighthouse SEO 72 → 91 · Razorpay payments**

[![Live Store](https://img.shields.io/badge/🛍️_Live_Store-matural.shop-16a34a?style=for-the-badge)](https://matural.shop/)
[![Vercel](https://img.shields.io/badge/Vercel_URL-maturalshop.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://maturalshop.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=flat-square&logo=razorpay&logoColor=white)

</div>

---

## 🛍️ E-commerce Features

| Area | What's included |
|---|---|
| **🔎 Shopping** | Product catalog, product detail pages, responsive mobile-first layouts |
| **🧺 Cart** | Add, remove and manage items, with cart state kept across the shopping flow |
| **👤 Accounts** | User registration and login with JWT authentication |
| **💳 Checkout & Payments** | Streamlined checkout with Razorpay payment integration |
| **📦 Orders** | Order placement, plus customers can view and manage their orders |
| **⭐ Reviews** | Customer ratings and reviews on products |
| **🚀 Performance & SEO** | Lighthouse SEO raised from 72 to 91, with LCP and CLS optimized |

---

## 🧠 Tech Stack

| Layer | Tools |
|---|---|
| **Frontend** | React · Vite · JavaScript · Tailwind CSS · React Router · Axios · React Icons |
| **Backend** | Node.js · Express (separate repo) |
| **Database** | MongoDB |
| **Auth** | JWT |
| **Payments** | Razorpay |
| **Media** | Cloudinary |
| **Hosting** | Vercel |

```
Browser ─► React (Vite) ─► Axios ─► Express API ─► MongoDB
                                        ├─► Razorpay (payments)
                                        └─► Cloudinary (images)
```

---

## 🚀 Run Locally

**Needs:** Node.js 18+ and npm. This repo is the **frontend**, so run the backend separately.

```bash
git clone https://github.com/ManishMandrai/frontend.git
cd frontend
npm install
```

Create `.env`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

```bash
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the build
```

## ☁️ Deploy

Deploys on Vercel with the **Vite** preset: build command `npm run build`, output directory `dist`. Set `VITE_BACKEND_URL` to your production API in Vercel's environment variables.

## 📁 Structure

```
frontend/
├── public/
└── src/
    ├── assets/
    ├── components/
    ├── pages/
    └── context/
```

---

<div align="center">

Built by **Manish Kumar** · [Portfolio](https://devmanishhh.vercel.app/) · [GitHub](https://github.com/ManishMandrai) · [LinkedIn](https://www.linkedin.com/in/manish-mandrai/)

</div>

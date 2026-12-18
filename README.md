# Matural — E-commerce Store

A modern, responsive e-commerce storefront built with React. Matural brings a clean shopping experience with product discovery, cart management, user authentication, and a streamlined checkout flow.

## Overview

Matural is an online shopping platform designed to deliver a smooth and intuitive shopping experience across desktop and mobile devices.

## Features

- **Responsive UI** — Mobile-first design that works across screen sizes.
- **Product Catalog** — Browse products and explore product details.
- **Shopping Cart** — Add, remove, and manage cart items.
- **User Authentication** — User registration and login.
- **Checkout** — Streamlined order placement experience.
- **Order Management** — View and manage customer orders.
- **Payment Integration** — Razorpay payment integration.
- **Product Reviews** — Customer ratings and reviews.

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Axios
- React Icons

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── context/
│   └── ...
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/ManishMandrai/frontend.git
cd frontend
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Use the variable name expected by your existing API configuration if it differs.

### Run Locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Backend

The frontend communicates with a separate Node.js and Express backend.

Backend repository and deployment details can be configured independently.

## Deployment

The frontend is configured for deployment on [Vercel](https://vercel.com).

Recommended build settings:

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Configure the production backend URL through Vercel Environment Variables.

## Author

**Manish Kumar**

- GitHub: [@ManishMandrai](https://github.com/ManishMandrai)

---

Built with React and a passion for creating better shopping experiences.

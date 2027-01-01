# 🛒 Reda Online Store — React.js E-Commerce Platform

A modern, responsive, and feature-rich e-commerce Single Page Application (SPA) built with **React.js**, **Vite**, and the **DummyJSON REST API**. Designed with clean client-side state management, route-based code splitting, and full browser persistence.

---

## ✨ Key Features

### 🛍️ Storefront & Product Discovery
- **Dynamic Home Experience:** Interactive Hero slider and category-based product carousels powered by Swiper.js.
- **Live Search & Filtering:** Instant search bar with live product suggestions, category filtering, and sorting options.
- **Enhanced Browsing UX:** Quick View modal for fast inspection, Recently Viewed products tracker, and a side-by-side **Product Comparison** table (up to 3 items).
- **Customer Reviews:** Interactive star-rating and review system stored per product.

### 💳 Smart Cart, Checkout & Pricing
- **Slide-Out Mini Cart Drawer:** Real-time cart updates without leaving the current page.
- **Free Shipping Progress Bar:** Dynamic threshold indicator (`$100+` for free shipping).
- **Promo Code Engine:** Built-in discount validation supporting `SAVE10`, `WELCOME15`, and `REDA20`.
- **Multi-Currency Switcher:** Instant price conversion between `USD`, `EUR`, and `SYP`.
- **Printable PDF Invoices:** Clean, formatted order receipts ready for printing or saving as PDF.

### 🔐 Account, Admin & Performance
- **Authentication & Orders:** LocalStorage-based user sign-in/sign-up flow with full order history tracking.
- **Mini Admin Dashboard (`/admin`):** Manage order statuses (`Confirmed` → `Shipped` → `Delivered`), view contact form messages, and track newsletter subscribers.
- **Performance Optimization:** Route-based code splitting with `React.lazy` & `Suspense`, Framer Motion page transitions, Dark/Light theme persistence, and SPA deployment routing (`vercel.json`).
- **Integrated Developer Page (`/developer`):** Built-in CV showcase with one-click email copy and downloadable PDF resume.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | `React.js` `Vite` `JavaScript (ES6+)` `HTML5` `CSS3` |
| **Routing & State** | `React Router DOM` `React Context API` `LocalStorage` |
| **UI & Animation** | `Framer Motion` `Swiper.js` `React Icons` `React Hot Toast` |
| **Data Source** | `DummyJSON REST API` |
| **Deployment Ready** | `Vercel (vercel.json)` `SPA Fallback Routing` |

---

## 💻 Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/moufk-rabat/reda-online-store.git](https://github.com/moufk-rabat/reda-online-store.git)

# 2. Navigate to the project directory
cd reda-online-store

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Build for production
npm run build
```

---

## 🧪 Quick Test Credentials & Routes

- **Promo Codes to try at checkout:** `SAVE10` (10% off), `WELCOME15` (15% off), `REDA20` (20% off)
- **Admin Dashboard:** Navigate to `/admin`
- **Developer Portfolio & CV:** Navigate to `/developer`

---

## 👨‍💻 Author

**Moufk Rabat** — Junior Full-Stack Developer  
📍 Damascus, Syria  
📧 Email: [moufkrabatdev@gmail.com](mailto:moufkrabatdev@gmail.com)  
💼 LinkedIn: [linkedin.com/in/moufk-rabat-dev](https://linkedin.com/in/moufk-rabat-dev)  
💻 GitHub: [github.com/moufk-rabat](https://github.com/moufk-rabat)
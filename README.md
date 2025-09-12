***Zaptro****
<<<<LIVE DEMO: https://zaptro-project.vercel.app/>>>>>>
Zaptro — a modern, responsive React + Vite frontend project built as a product/catalog e-commerce demo with authentication, state-managed cart, and rich UI interactions.

🚀 Project Overview

Zaptro is a frontend web application showcasing a product listing/catalog with features commonly found in e-commerce sites:

Product listing and category views

Single product detail pages

Shopping cart with add/remove functionality

User authentication (Clerk) integration

Smooth UI interactions and micro-animations (Lottie, React Slick carousel)

Toast notifications for user feedback (React-Toastify)

Responsive design powered by Tailwind CSS

This repository is intended as a frontend demo or starter template for building an e-commerce UI.

🛠️ Tech Stack

React 19 (Vite)

Tailwind CSS

Clerk Authentication — @clerk/clerk-react

Routing: react-router-dom

HTTP: axios

UI helpers: react-icons, lucide-react

Carousel: react-slick + slick-carousel

Animations: lottie-react

Notifications: react-toastify

Dev tooling: ESLint, Vite plugin for React

**📁 Project Structure**
/src/
  /assets/            # images & videos used by the UI
  /components/        # NavBar, ProtectedRoute, ResponsiveMenu, etc.
  /context/           # CartContext, DataContext (global state)
  /pages/             # Home, Products, SingleProduct, Cart, About, Contact, etc.
  App.jsx
  main.jsx
  index.css
package.json
vite.config.js


**Key pages & components include:**

Pages: Home.jsx, Products.jsx, SingleProduct.jsx, Cart.jsx, CategoryProduct.jsx, About.jsx, Contact.jsx

Context: CartContext.jsx, DataContext.jsx

Components: NavBar.jsx, ProtectedRoute.jsx, ResponsiveMenu.jsx plus other UI components

**🔧 Getting Started**
Requirements

Node.js (v16+ recommended)

npm or yarn

Steps

Clone the repo:

git clone https://github.com/your-username/zaptro.git
cd zaptro


Install dependencies:

npm install
# or
yarn


Start development server:

npm run dev
# or
yarn dev


Build for production:

npm run build
# or
yarn build


Preview production build:

npm run preview
# or
yarn preview

**⚙️ Environment & Configuration**

**Clerk Authentication:**
Register a Clerk app and add credentials. For Vite, add environment variables in a .env file:

VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=https://api.yourbackend.com


**API Endpoints:**
The project fetches product data via local JSON or an API. Update API URLs in src/context/DataContext.jsx as needed.

Tip: Never commit real API keys. Use .gitignore and environment variables.

🔎** How the App Works**

DataContext provides product data and methods to query/filter products.

CartContext manages cart state (add/remove, quantity).

ProtectedRoute wraps routes that require authentication via Clerk.

react-slick used for carousels; lottie-react for vector animations.

react-toastify shows success/error notifications for user actions.

📐 **Styling & Tailwind**

Tailwind CSS is used throughout the project.

Global styles and Tailwind imports are in src/index.css.

To customize Tailwind (colors, breakpoints), edit tailwind.config.js and restart the dev server.

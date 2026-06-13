# Neo Nexus - Tech Product Showcase

A premium, interactive React showcase application built with **React** and **Vite**. This application highlights five high-performance cybernetic and futuristic gadgets inside custom glassmorphic product cards, complete with responsive layouts, neon accent colors, dynamic status badges, and interactive hover effects.

---

## 🚀 Key Features

* **Reusable ProductCard Component**: Accepts and dynamically renders `name`, `price`, `category`, `image`, and `stock` props.
* **Smart Stock Badges**:
  * 🟢 **In Stock**: Displayed for items with plenty of stock.
  * 🟡 **Low Stock**: Showcases exactly how many items are left (when stock is $\le$ 3).
  * 🔴 **Out of Stock**: Displayed when stock is `0`. The card's CTA button gets disabled, the text updates to "Unavailable", and a smooth translucent overlay is applied.
* **Modern Design System**: Designed with a sleek dark theme, custom typography (Google Fonts *Outfit* & *Plus Jakarta Sans*), smooth radial gradients, hover translations, scale-up image zooms, and glow shadows.
* **No Placeholders**: Leverages beautiful, high-quality generated tech illustrations.

---

## 🛠️ Project Setup & Run Instructions

To run this project locally, make sure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

### 1. Install Dependencies
Run the following command in the project root folder to install all required packages:
```bash
npm install
```

### 2. Run the Development Server
Launch the local development server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the application.

### 3. Production Build
To build the application for production:
```bash
npm run build
```

---

## 📁 Project Structure

```text
product-card-app/
├── public/
├── src/
│   ├── assets/              # Premium tech product images
│   │   ├── headphones.png
│   │   ├── keyboard.png
│   │   ├── mouse.png
│   │   ├── smartwatch.png
│   │   └── vr_headset.png
│   ├── components/
│   │   └── ProductCard.jsx  # Reusable ProductCard component
│   ├── App.jsx              # Product list storage and mapping
│   ├── index.css            # Custom CSS styles, fonts, and dark mode tokens
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

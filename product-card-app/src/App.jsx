import React from 'react';
import ProductCard from './components/ProductCard';

// Import local product images
import headphonesImg from './assets/headphones.png';
import smartwatchImg from './assets/smartwatch.png';
import mouseImg from './assets/mouse.png';
import keyboardImg from './assets/keyboard.png';
import vrHeadsetImg from './assets/vr_headset.png';

const products = [
  {
    id: 1,
    name: 'Cybernetic Headphones',
    price: 299.99,
    category: 'Audio',
    image: headphonesImg,
    stock: 5,
  },
  {
    id: 2,
    name: 'Holographic Smartwatch',
    price: 199.99,
    category: 'Wearables',
    image: smartwatchImg,
    stock: 0, // Out of Stock!
  },
  {
    id: 3,
    name: 'Quantum Gaming Mouse',
    price: 89.99,
    category: 'Accessories',
    image: mouseImg,
    stock: 12,
  },
  {
    id: 4,
    name: 'Aurora Mechanical Keyboard',
    price: 149.99,
    category: 'Accessories',
    image: keyboardImg,
    stock: 3, // Low stock!
  },
  {
    id: 5,
    name: 'Nebula VR Headset',
    price: 599.99,
    category: 'Virtual Reality',
    image: vrHeadsetImg,
    stock: 0, // Out of Stock!
  },
];

function App() {
  return (
    <>
      <header className="app-header">
        <h1 className="app-title">NEO NEXUS</h1>
        <p className="app-subtitle">
          Discover our curated selection of high-performance gear. Handcrafted with cutting-edge tech aesthetics and glassmorphism styling.
        </p>
      </header>

      <main className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            stock={product.stock}
          />
        ))}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Neo Nexus Tech Inc. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;


import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('greenbasket-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart data whenever cartItems changes
  useEffect(() => {
    localStorage.setItem(
      'greenbasket-cart',
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product to cart
  function addToCart(plant) {
    const existingPlant = cartItems.find(
      item => item.id === plant.id
    );

    if (existingPlant) {
      setCartItems(cartItems.map(item =>
        item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...plant, quantity: 1 }]);
    }
  }

  // Increase quantity
  function increaseQuantity(id) {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  }

  // Decrease quantity
  function decreaseQuantity(id) {
    setCartItems(cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  }

  // Remove product
  function removeItem(id) {
    setCartItems(cartItems.filter(item => item.id !== id));
  }

  // Clear entire cart
  function clearCart() {
    setCartItems([]);
  }

  // Calculate cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} />}
        />

        <Route
          path="/shop"
          element={<Shop addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeItem={removeItem}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              clearCart={clearCart}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

       <Route
            path="/product/:id"
            element={<ProductDetails addToCart={addToCart} />}
       />

      </Routes>

      <Footer />
    </>
  );
}

export default App;

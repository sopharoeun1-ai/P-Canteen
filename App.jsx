import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import FoodDetail from "./Pages/FoodDetail";
import Cart from "./Pages/Cart";
export default function App() {
  const [cart, setCart] = useState([]);

  // Task 2.1: Add to cart or increment qty (no direct mutation)
  const addToCart = (item) => {
    if (!item || item.available === false) {
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  };

  // Task 2.2: Decrease quantity, remove if it reaches 0
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  // Task 2.2: Remove item completely
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((i) => i.id !== id));
  };

  // Task 3.6: Clear cart after valid order
  const clearCart = () => {
    setCart([]);
  };

  // Derived value for Navbar badge (Task 3.2)
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app">
      <Navbar totalItems={totalItems} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} />} />
          <Route
            path="/menu/:id"
            element={<FoodDetail addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                addToCart={addToCart}
                decreaseQty={decreaseQty}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}
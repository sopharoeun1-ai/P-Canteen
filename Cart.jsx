import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cart({
  cart,
  addToCart,
  decreaseQty,
  removeFromCart,
  clearCart,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [errors, setErrors] = useState({});
  const [orderInfo, setOrderInfo] = useState(null);

  // Task 2.3: Calculate total directly from cart (not separate state)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Task 3.5: Validation
    if (name.trim() === "") {
      newErrors.name = "Name is required.";
    }
    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = "Phone must be 9 to 10 digits.";
    }
    if (pickupTime === "") {
      newErrors.pickupTime = "Please choose a pickup time.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Task 3.6: Valid order
    setErrors({});
    setOrderInfo({ name: name.trim(), time: pickupTime });
    clearCart();
  };

  // Hint 3.6: Check for successful order BEFORE checking for empty cart
  if (orderInfo) {
    return (
      <section className="order-success">
        <h2>Order Confirmed</h2>
        <p>
          Thank you, {orderInfo.name}! Your order will be ready at{" "}
          {orderInfo.time}.
        </p>
        <Link to="/menu">Order more</Link>
      </section>
    );
  }

  // Task 3.3: Empty cart state
  if (cart.length === 0) {
    return (
      <section className="empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/menu">Browse Menu</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Your Cart</h2>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <span>{item.icon}</span> <strong>{item.name}</strong> ($
              {item.price.toFixed(2)})
            </div>

            <div className="cart-controls">
              <button onClick={() => decreaseQty(item.id)}>−</button>
              <span className="qty">{item.qty}</span>
              <button onClick={() => addToCart(item)}>+</button>
              <span className="subtotal">
                ${(item.price * item.qty).toFixed(2)}
              </span>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="cart-total">Total: ${totalPrice.toFixed(2)}</h3>

      <form onSubmit={handleSubmit} className="order-form">
        <h3>Place Your Order</h3>

        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="012345678"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Pickup Time:</label>
          <select
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && <p className="error">{errors.pickupTime}</p>}
        </div>

        <button type="submit" className="primary-btn">
          Place Order
        </button>
      </form>
    </section>
  );
}
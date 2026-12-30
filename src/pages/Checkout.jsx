import { useState, useRef } from 'react';

function Checkout({ cartItems, clearCart }) {

  const nameRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery'
  });

  const [submitted, setSubmitted] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
  e.preventDefault();

  if (cartItems.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  if (!/^\d{10}$/.test(formData.phone)) {
    alert('Please enter a valid 10-digit phone number.');
    return;
  }

  setSubmitted(true);
  clearCart();
}

  if (submitted) {
    return (
      <div className="success-message">
        <h1>Order Placed Successfully! 🌿</h1>
        <p>Thank you for shopping with GreenBasket.</p>
        <h3>Order Total: ₹{totalPrice}</h3>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label>

        <input
          ref={nameRef}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label>Email Address</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Phone Number</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter 10-digit phone number"
          required
        />

        <label>Delivery Address</label>

        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter your address"
          required
        />

        <label>Payment Method</label>

        <select
          name="payment"
          value={formData.payment}
          onChange={handleChange}
        >
          <option>Cash on Delivery</option>
          <option>UPI</option>
          <option>Card</option>
        </select>

        <h3>Total Amount: ₹{totalPrice}</h3>

        <button type="submit">
          Place Order
        </button>

      </form>

    </div>
  );
}

export default Checkout;
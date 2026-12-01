import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/Checkout.css";

import axios from "axios";

function Checkout() {
  const { cartItems } = useCart();

  const API_URL = process.env.API_URL;

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    paymentMethod: "Cash on Delivery",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cartItems.length > 0 ? 300 : 0;

  const total = subtotal + deliveryFee;

  // Handle input changes and update the form data
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const orderData = {
        customer: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
        },

        items: cartItems,

        paymentMethod: formData.paymentMethod,

        subtotal,
        deliveryFee,
        total,
      };

      const response = await axios.post(
        `${API_URL}/api/orders`,
        orderData,
      );

      console.log("Order created: ", response.data);

      setFormData({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        paymentMethod: "Cash on Delivery",
      });

      alert("Order placed successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to place order");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add some delicious food before checkout.</p>

        <Link to="/menu">Go to Menu</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        {/* Header */}
        <div className="checkout-header">
          <span>FINAL STEP</span>

          <h1>Checkout</h1>

          <p>Enter your delivery details and complete your order.</p>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit}>
          {/* Customer Details */}
          <div className="checkout-form">
            <div className="checkout-card">
              <div className="checkout-card-header">
                <h2>Delivery Information</h2>

                <p>Where should we deliver your order?</p>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="07X XXX XXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Delivery Address</label>

                  <textarea
                    name="address"
                    placeholder="House number, street name..."
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group full-width">
                  <label>City</label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Colombo"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="checkout-card">
              <div className="checkout-card-header">
                <h2>Payment Method</h2>

                <p>Select your preferred payment method.</p>
              </div>

              <div className="payment-options">
                <label
                  className={
                    formData.paymentMethod === "Cash on Delivery"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={formData.paymentMethod === "Cash on Delivery"}
                    onChange={handleChange}
                  />

                  <div>
                    <strong>Cash on Delivery</strong>

                    <span>Pay when your order arrives.</span>
                  </div>
                </label>

                <label
                  className={
                    formData.paymentMethod === "Card Payment"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card Payment"
                    checked={formData.paymentMethod === "Card Payment"}
                    onChange={handleChange}
                  />

                  <div>
                    <strong>Card Payment</strong>

                    <span>Pay securely using your card.</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="checkout-items">
              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <div className="checkout-item-image">
                    <img
                      src={`${API_URL}${item.image}`}
                      alt={item.name}
                    />
                  </div>

                  <div className="checkout-item-info">
                    <h3>{item.name}</h3>

                    <span>Qty: {item.quantity}</span>
                  </div>

                  <strong>
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-summary-line">
              <span>Subtotal</span>

              <strong>Rs. {subtotal.toLocaleString()}</strong>
            </div>

            <div className="checkout-summary-line">
              <span>Delivery</span>

              <strong>Rs. {deliveryFee.toLocaleString()}</strong>
            </div>

            <div className="checkout-divider"></div>

            <div className="checkout-total">
              <span>Total</span>

              <strong>Rs. {total.toLocaleString()}</strong>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;

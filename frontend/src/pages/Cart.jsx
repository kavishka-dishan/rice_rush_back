import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";
import { Link } from "react-router-dom";

function Cart() {
  const { cartItems, setCartItems } = useCart();

  const API_URL = process.env.API_URL;

  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cartItems.length > 0 ? 300 : 0;

  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Page Header */}
        <div className="cart-header">
          <div>
            <span className="cart-tag">YOUR ORDER</span>

            <h1>Your Cart</h1>

            <p>Review your items before placing your order.</p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <FiShoppingBag />
            </div>

            <h2>Your cart is empty</h2>

            <p>Looks like you haven't added anything to your cart yet.</p>

            <Link to="/menu" className="continue-shopping">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items-section">
              <div className="cart-items-header">
                <h2>Cart Items</h2>

                <span>
                  {cartItems.length} item
                  {cartItems.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-item-image">
                      <img src={`${API_URL}${item.image}`} alt={item.name} />
                    </div>

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>

                      <p>{item.category}</p>

                      <strong>Rs. {item.price.toLocaleString()}</strong>
                    </div>

                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          <FiMinus />
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => increaseQuantity(item.id)}>
                          <FiPlus />
                        </button>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeItem(item.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>

                <strong>Rs. {subtotal.toLocaleString()}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>

                <strong>Rs. {deliveryFee.toLocaleString()}</strong>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Total</span>

                <strong>Rs. {total.toLocaleString()}</strong>
              </div>

              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>

              <Link to="/menu" className="continue-menu">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;

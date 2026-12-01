const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) {
    return null;
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="order-modal-overlay" onClick={onClose}>
      <div
        className="order-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="order-modal-header">
          <div>
            <span className="modal-order-label">Order</span>
            <h2>
              #{order._id.slice(-6).toUpperCase()}
            </h2>
          </div>

          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close order details"
          >
            ×
          </button>
        </div>

        <div className="order-modal-body">
          <div className="order-section">
            <h3>Customer Information</h3>

            <div className="customer-details-grid">
              <div>
                <span>Name</span>
                <strong>{order.customer.fullName}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{order.customer.phone}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{order.customer.email}</strong>
              </div>

              <div>
                <span>City</span>
                <strong>{order.customer.city}</strong>
              </div>

              <div className="full-width">
                <span>Delivery Address</span>
                <strong>{order.customer.address}</strong>
              </div>
            </div>
          </div>

          <div className="order-section">
            <h3>Order Items</h3>

            <div className="order-items">
              {order.items.map((item) => (
                <div className="order-item" key={item.id}>
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                  />

                  <div className="order-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      Rs. {item.price.toLocaleString()} ×{" "}
                      {item.quantity}
                    </span>
                  </div>

                  <strong>
                    Rs.{" "}
                    {(item.price * item.quantity).toLocaleString()}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          <div className="order-summary">
            <div>
              <span>Subtotal</span>
              <strong>
                Rs. {order.subtotal.toLocaleString()}
              </strong>
            </div>

            <div>
              <span>Delivery Fee</span>
              <strong>
                Rs. {order.deliveryFee.toLocaleString()}
              </strong>
            </div>

            <div className="order-total">
              <span>Total</span>
              <strong>
                Rs. {order.total.toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="order-meta">
            <div>
              <span>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>

            <div>
              <span>Order Date</span>
              <strong>{formatDate(order.createdAt)}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong className="modal-status">
                {order.status}
              </strong>
            </div>
          </div>
        </div>

        <div className="order-modal-footer">
          <button
            className="modal-secondary-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
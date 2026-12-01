const AdminOrdersTable = ({
  orders,
  onView,
  onStatusUpdate,
  loading,
}) => {
  const statuses = [
    "Pending",
    "Confirmed",
    "Preparing",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ];

  return (
    <div className="orders-table-wrapper">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>
                <strong>
                  #{order._id.slice(-6).toUpperCase()}
                </strong>
              </td>

              <td>
                <div className="customer-info">
                  <strong>
                    {order.customer.fullName}
                  </strong>

                  <span>{order.customer.phone}</span>
                </div>
              </td>

              <td>{order.items.length}</td>

              <td>
                <strong>
                  Rs. {order.total.toLocaleString()}
                </strong>
              </td>

              <td>{order.paymentMethod}</td>

              <td>
                {new Date(
                  order.createdAt
                ).toLocaleDateString()}
              </td>

              <td>
                <select
                  value={order.status}
                  disabled={loading}
                  onChange={(event) =>
                    onStatusUpdate(
                      order._id,
                      event.target.value
                    )
                  }
                  className="order-status-select"
                >
                  {statuses.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}
                </select>
              </td>

              <td>
                <button
                  type="button"
                  className="view-order-btn"
                  onClick={() => onView(order)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrdersTable;
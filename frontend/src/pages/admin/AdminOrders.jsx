import { useEffect, useMemo, useState } from "react";

import {
  getOrders,
  updateOrderStatus,
} from "../../services/orderService";

import AdminOrdersTable from "../../components/admin/AdminOrdersTable";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal";

import "../../styles/adminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error("Fetch orders error:", error);
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        order._id.toLowerCase().includes(searchValue) ||
        order.customer.fullName
          .toLowerCase()
          .includes(searchValue) ||
        order.customer.phone.includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      setActionLoading(true);
      setError("");

      const updatedOrder = await updateOrderStatus(
        orderId,
        status
      );

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === updatedOrder._id
            ? updatedOrder
            : order
        )
      );

      setSelectedOrder((currentOrder) =>
        currentOrder &&
        currentOrder._id === updatedOrder._id
          ? updatedOrder
          : currentOrder
      );
    } catch (error) {
      console.error("Update order status error:", error);
      setError("Failed to update order status.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const handleCloseModal = () => {
    if (actionLoading) return;

    setSelectedOrder(null);
  };

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-header">
        <div>
          <h1>Orders</h1>
          <p>Manage and track customer orders.</p>
        </div>
      </div>

      <div className="orders-toolbar">
        <input
          type="text"
          placeholder="Search by order ID, customer or phone..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Preparing">Preparing</option>
          <option value="Out for Delivery">
            Out for Delivery
          </option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {error && (
        <div className="order-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="order-loading">
          Loading orders...
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="order-empty">
          <h3>No orders found</h3>
          <p>
            Try changing your search or status filter.
          </p>
        </div>
      ) : (
        <AdminOrdersTable
          orders={filteredOrders}
          onView={handleViewOrder}
          onStatusUpdate={handleStatusUpdate}
          loading={actionLoading}
        />
      )}

      <OrderDetailsModal
        isOpen={Boolean(selectedOrder)}
        order={selectedOrder}
        onClose={handleCloseModal}
        onStatusUpdate={handleStatusUpdate}
        loading={actionLoading}
      />
    </div>
  );
};

export default AdminOrders;
import { useEffect, useState } from "react";
import { ShoppingCart, CircleDollarSign, Clock3, Utensils } from "lucide-react";

import { getOrders } from "../../services/orderService";
import { getFoods } from "../../services/foodService";

import "../../styles/adminDashboard.css";

const AdminDashboard = () => {

  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {

      try {
        const [ordersData, foodsData] = await Promise.all([
          getOrders(),
          getFoods(),
        ]);

        setOrders(ordersData);
        setFoods(foodsData);
        
      } catch (error) {
        console.error("Dashboard loading error:", error);
        
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const availableFoods = foods.filter(
    (food) => food.available
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + order.total, 0);

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your Rice Rush business.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <div className="dashboard-card-icon"><ShoppingCart size={25}/></div>

          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon"><Clock3 size={25} /></div>

          <div>
            <span>Pending Orders</span>
            <h2>{pendingOrders}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon"><Utensils size={25}/></div>

          <div>
            <span>Available Foods</span>
            <h2>{availableFoods}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon"><CircleDollarSign size={25}/></div>

          <div>
            <span>Total Revenue</span>
            <h2>
              Rs. {totalRevenue.toLocaleString()}
            </h2>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Orders</h2>
          </div>

          {orders.length === 0 ? (
            <div className="dashboard-empty">
              No orders available.
            </div>
          ) : (
            <div className="recent-orders">
              {orders.slice(0, 5).map((order) => (
                <div
                  className="recent-order"
                  key={order._id}
                >
                  <div className="order-info">
                    <strong>
                      #{order._id.slice(-6).toUpperCase()}
                    </strong>

                    <span>
                      {order.customer.fullName}
                    </span>
                  </div>

                  <div className="order-meta">
                    <strong>
                      Rs. {order.total.toLocaleString()}
                    </strong>

                    <span className="order-status">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Order Summary</h2>
          </div>

          <div className="order-summary">
            <div className="summary-row">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>

            <div className="summary-row">
              <span>Pending</span>
              <strong>{pendingOrders}</strong>
            </div>

            <div className="summary-row">
              <span>Delivered</span>
              <strong>{deliveredOrders}</strong>
            </div>

            <div className="summary-row">
              <span>Cancelled</span>
              <strong>
                {
                  orders.filter(
                    (order) =>
                      order.status === "Cancelled"
                  ).length
                }
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
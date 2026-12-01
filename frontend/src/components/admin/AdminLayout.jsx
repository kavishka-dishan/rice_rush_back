import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/adminLayout.css";
import {LayoutDashboard, ClipboardList, UserRoundCog, Mail, Utensils, LogOut, Store  } from "lucide-react";

function AdminLayout({ children }) {
  const location = useLocation();

  const { user, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>Rice Rush</h2>
          <span>Admin Panel</span>
        </div>

        <nav className="admin-nav">
          <Link to="/admin" className={isActive("/admin") ? "active" : ""}>
            <span><LayoutDashboard size={24}/></span>
            Dashboard
          </Link>

          <Link
            to="/admin/orders"
            className={isActive("/admin/orders") ? "active" : ""}
          >
            <span><ClipboardList size={24}/></span>
            Orders
          </Link>

          {user?.role === "Admin" && (
            <Link
              to="/admin/foods"
              className={isActive("/admin/foods") ? "active" : ""}
            >
              <span><Utensils size={24}/></span>
              Food Management
            </Link>
          )}

          {user?.role === "Admin" && (
            <Link
              to="/admin/staff"
              className={isActive("/admin/staff") ? "active" : ""}
            >
              <span><UserRoundCog size={24}/></span>
              Staff Management
            </Link>
          )}

          {user?.role === "Admin" && (
            <Link
              to="/admin/contacts"
              className={isActive("/admin/contacts") ? "active" : ""}
            >
              <span><Mail size={24}/></span>
              Contact Messages
            </Link>
          )}
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="view-store">
            <span><Store size={24}/></span>
            View Store
          </Link>

          <button type="button" className="admin-logout" onClick={logout}>
            <span><LogOut size={24}/></span>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-content">{children}</main>
    </div>
  );
}

export default AdminLayout;

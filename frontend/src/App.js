import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import AdminLayout from "./components/admin/AdminLayout";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminStaff from "./components/admin/AdminStaff";

import AdminOrders from "./pages/admin/AdminOrders";
import AdminFoods from "./pages/admin/AdminFoods";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminContacts from "./pages/admin/AdminContacts";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import RoleRoute from "./components/RoleRoute";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Routes>
                </Layout>
              }
            />

            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Routes>
                      <Route
                        path=""
                        element={
                          <RoleRoute allowedRoles={["Admin", "Staff"]}>
                            <AdminDashboard />
                          </RoleRoute>
                        }
                      />

                      <Route
                        path="orders"
                        element={
                          <RoleRoute allowedRoles={["Admin", "Staff"]}>
                            <AdminOrders />
                          </RoleRoute>
                        }
                      />

                      <Route
                        path="foods"
                        element={
                          <RoleRoute allowedRoles={["Admin"]}>
                            <AdminFoods />
                          </RoleRoute>
                        }
                      />

                      <Route
                        path="staff"
                        element={
                          <RoleRoute allowedRoles={["Admin"]}>
                            <AdminStaff />
                          </RoleRoute>
                        }
                      />

                      <Route
                        path="contacts"
                        element={
                          <RoleRoute allowedRoles={["Admin"]}>
                            <AdminContacts />
                          </RoleRoute>
                        }
                      />
                      
                    </Routes>
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

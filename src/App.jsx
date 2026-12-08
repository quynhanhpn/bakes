import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import { Header } from "./components/layout/Header/Header.js";
import { HomePage } from "./page/Home/HomePage";
import { Products } from "./page/ShowProducts/Products.jsx";
import { ROUTES } from "./constant";
import { Footer } from "./components/layout/Footer/Footer";
import { Cart } from "./page/Cart/Cart.js";
import { Blog } from "./page/BlogPage/Blog.js";
import { Login } from "./feature/auth/components/Login/LoginForm.jsx";
import { Register } from "./feature/auth/components/Register/Register.jsx";
import { About } from "./page/AboutPage/About.js";
import { ProductDetail } from "./page/ProductDetail/ProductDetail.jsx";

// Phân quyền Admin
import { AdminRoute } from "./feature/auth/components/AdminRoute.jsx";

// Các trang Admin
import { Dashboard } from "./page/AdminPage/Dashboard.jsx";
import { AdminPage } from "./page/AdminPage/AdminPage.jsx";
import { AdminOrders } from "./page/AdminPage/AdminOrders.jsx";
import { AdminProduct } from "./page/AdminPage/AdminProduct.jsx";
import { AdminUser } from "./page/AdminPage/AdminUser.jsx";
import { AdminBlog } from "./page/AdminPage/AdminBlog";

function App() {
  const location = useLocation();

  // Tự động cuộn lên đầu trang khi chuyển trang
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  // Kiểm tra người dùng có đang ở trang Admin không
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div>
      {/* Header website khách hàng */}
      {!isAdmin && <Header />}

      <Routes>
        {/* WEBSITE KHÁCH HÀNG */}
        <Route path={ROUTES.HOME} element={<HomePage />} />

        <Route path={ROUTES.PRODUCT} element={<Products />} />

        <Route path={ROUTES.BLOG} element={<Blog />} />

        <Route path={ROUTES.ABOUT} element={<About />} />

        <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />

        <Route path={ROUTES.LOGIN} element={<Login />} />

        <Route path={ROUTES.REGISTER} element={<Register />} />

        <Route path={ROUTES.CART} element={<Cart />} />

        {/* WEBSITE ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        >
          {/* Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Quản lý sản phẩm */}
          <Route path="products" element={<AdminProduct />} />

          {/* Quản lý đơn hàng */}
          <Route path="orders" element={<AdminOrders />} />

          {/* Quản lý người dùng */}
          <Route path="user" element={<AdminUser />} />

          {/* Quản lý tin tức */}
          <Route path="blog" element={<AdminBlog />} />
        </Route>
      </Routes>

      {/* Footer website khách hàng */}
      {!isAdmin && <Footer />}
    </div>
  );
}

export default App;

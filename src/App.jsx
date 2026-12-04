import React from "react";
import { Routes, Route } from "react-router-dom";

import { Header } from "./components/layout/Header/Header.js";
import { HomePage } from "./page/Home/HomePage";
import { Products } from "./page/ShowProducts/Products.jsx";
import { ROUTES } from "./constant";
import { Footer } from "./components/layout/Footer/Footer";
import { Cart } from "./page/Cart/Cart.js";
import {Blog } from "./page/BlogPage/Blog.js" ;
import { Login } from "./feature/auth/components/Login/LoginForm.jsx";
import { Register } from "./feature/auth/components/Register/Register.jsx";

// Import phân quyền ADMIN
import { AdminRoute } from "./feature/auth/components/AdminRoute.jsx";

// Import trang quản lý
import {AdminPage} from "./page/AdminPage/AdminPage.jsx";

function App() {
  return (
    <div>
      <Header />

      <Routes>
        {/* Trang khách hàng */}
        <Route path={ROUTES.HOME} element={<HomePage />} />

        <Route path={ROUTES.PRODUCT} element={<Products />} />

        <Route path={ROUTES.BLOG} element={<Blog />} />

        <Route path={ROUTES.LOGIN} element={<Login />} />

        <Route path={ROUTES.REGISTER} element={<Register />} />

        <Route path={ROUTES.CART} element={<Cart />} />

        {/* Trang quản lý - Chỉ ADMIN được vào */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;

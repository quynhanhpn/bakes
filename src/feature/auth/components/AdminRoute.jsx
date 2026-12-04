import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/components/AuthContext";

export function AdminRoute({ children }) {
  const { user, role, loading } = useAuth();

  if (loading) {
    return <p>Đang kiểm tra quyền truy cập...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

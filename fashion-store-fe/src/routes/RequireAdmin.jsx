import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RequireAdmin = () => {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if ((user?.role || "").toUpperCase() !== "ADMIN")
    return <Navigate to="/" replace />;

  return <Outlet />;
};

export default RequireAdmin;

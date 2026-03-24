import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../partials/AdminSidebar";
import "../../../styles/admin/admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;

import React from "react";
import { Link } from "react-router-dom";

const ForbiddenPage = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-2">403 - Forbidden</h1>
      <p className="text-muted">Bạn không có quyền truy cập trang này.</p>
      <Link to="/" className="btn btn-main">
        Về trang chủ
      </Link>
    </div>
  );
};

export default ForbiddenPage;

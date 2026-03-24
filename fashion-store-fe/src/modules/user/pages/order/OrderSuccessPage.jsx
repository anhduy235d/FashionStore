import React from "react";
import { Link, useParams } from "react-router-dom";
import "../../../../styles/checkout.css";

const OrderSuccessPage = () => {
  const { id } = useParams();

  return (
    <div className="checkout-wrapper">
      <div className="container">
        <div className="card-soft text-center py-5 mt-4">
          <div className="success-icon mb-3">
            <i className="bi bi-check-circle-fill"></i>
          </div>

          <h4 className="mb-2">Đặt hàng thành công 🎉</h4>
          <p className="text-muted mb-1">
            Mã đơn hàng của bạn: <b>#{id}</b>
          </p>
          <p className="text-muted small mb-4">
            Bạn có thể theo dõi trạng thái đơn hàng trong trang cá nhân.
          </p>

          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <Link to="/shop" className="btn btn-main">
              Tiếp tục mua sắm
            </Link>
            <Link to="/profile" className="btn btn-outline-secondary">
              Xem tài khoản
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;

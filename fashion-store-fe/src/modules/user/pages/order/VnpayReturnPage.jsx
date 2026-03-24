import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axiosClient from "../../../../api/axiosClient";

const VnpayReturnPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const payload = {
      vnp_ResponseCode: params.get("vnp_ResponseCode"),
      vnp_TxnRef: params.get("vnp_TxnRef"),
    };

    axiosClient
      .post("/payments/vnpay/confirm", payload)
      .then(() => {
        if (payload.vnp_ResponseCode === "00") {
          navigate(`/order-success/${payload.vnp_TxnRef}`, { replace: true });
        } else {
          navigate("/profile", { replace: true });
        }
      })
      .catch(() => {
        navigate("/profile", { replace: true });
      });
  }, [params, navigate]);

  return <p>Đang xử lý thanh toán VNPAY...</p>;
};

export default VnpayReturnPage;

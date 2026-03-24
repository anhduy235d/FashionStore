import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axiosClient from "../../../../api/axiosClient";

const MomoReturnPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const run = async () => {
      const resultCode = params.get("resultCode");
      const momoOrderId = params.get("orderId"); // FS_67_...

      if (!momoOrderId) return navigate("/cart");

      const realOrderId = momoOrderId.split("_")[1];

      if (resultCode === "0") {
        await axiosClient.post("/payments/momo/confirm", {
          orderId: momoOrderId,
          resultCode,
        });

        navigate(`/my-orders/${realOrderId}`);
      } else {
        navigate("/cart");
      }
    };

    run();
  }, [params, navigate]);

  return <p className="text-center mt-5">Đang xử lý thanh toán MoMo...</p>;
};

export default MomoReturnPage;

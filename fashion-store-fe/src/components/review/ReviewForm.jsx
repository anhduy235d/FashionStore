import React, { useState } from "react";
import reviewApi from "../../api/reviewApi";
import StarRating from "./StarRating";

const ReviewForm = ({ orderItem }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      setLoading(true);
      await reviewApi.create({
        orderItemId: orderItem.orderItemId,
        productId: orderItem.productId,
        rating,
        comment,
        image,
      });
      setMsg("Đánh giá thành công!");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Không thể gửi đánh giá");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded p-3 mt-2">
      <h6>Đánh giá sản phẩm</h6>

      <StarRating value={rating} onChange={setRating} />

      <textarea
        className="form-control mt-2"
        rows={3}
        placeholder="Nhận xét của bạn..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="Link ảnh (nếu có)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button
        className="btn btn-dark btn-sm mt-2"
        onClick={submit}
        disabled={loading}
      >
        {loading ? "Đang gửi..." : "Gửi đánh giá"}
      </button>

      {msg && <div className="text-muted mt-2">{msg}</div>}
    </div>
  );
};

export default ReviewForm;

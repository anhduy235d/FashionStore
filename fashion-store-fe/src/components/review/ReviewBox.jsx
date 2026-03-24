import React, { useState } from "react";
import reviewApi from "../../api/reviewApi";
import StarRating from "./StarRating";

const ReviewBox = ({ item, canReview }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!canReview) return null;

  const submit = async () => {
    if (!rating) return alert("Vui lòng chọn số sao");

    try {
      setLoading(true);

      const form = new FormData();
      form.append("orderItemId", item.orderItemId);
      form.append("productId", item.productId);
      form.append("rating", rating);
      form.append("comment", comment);
      if (imageFile) form.append("image", imageFile);

      await reviewApi.createMultipart(form);

      alert("Đánh giá thành công");
    } catch (e) {
      alert(e?.response?.data?.message || "Không gửi được đánh giá");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3 p-3 border rounded bg-light">
      <div className="fw-semibold mb-1">Đánh giá sản phẩm</div>

      <StarRating value={rating} onChange={setRating} />

      <textarea
        className="form-control mt-2"
        rows={3}
        placeholder="Nhận xét của bạn..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <input
        type="file"
        className="form-control mt-2"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files[0])}
      />

      <button
        className="btn btn-dark btn-sm mt-2"
        onClick={submit}
        disabled={loading}
      >
        {loading ? "Đang gửi..." : "Gửi đánh giá"}
      </button>
    </div>
  );
};

export default ReviewBox;

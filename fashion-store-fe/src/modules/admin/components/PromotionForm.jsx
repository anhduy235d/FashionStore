import React, { useMemo } from "react";

const PromotionForm = ({
  value,
  onChange,
  onSubmit,
  submitting,
  submitText,
}) => {
  const v = value || {};

  const isPercent = useMemo(
    () => (v.discountType || "PERCENT") === "PERCENT",
    [v.discountType]
  );

  const setField = (field, val) => {
    onChange({ ...v, [field]: val });
  };

  return (
    <form onSubmit={onSubmit} className="card p-3">
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Tên khuyến mãi</label>
          <input
            className="form-control"
            value={v.name || ""}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Ví dụ: SALE NOEL 2025"
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Trạng thái</label>
          <select
            className="form-select"
            value={v.status || "INACTIVE"}
            onChange={(e) => setField("status", e.target.value)}
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
            <option value="EXPIRED">EXPIRED</option>
          </select>
        </div>

        <div className="col-md-12">
          <label className="form-label">Mô tả</label>
          <input
            className="form-control"
            value={v.description || ""}
            onChange={(e) => setField("description", e.target.value)}
            placeholder="Mô tả ngắn..."
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Hình thức giảm</label>
          <select
            className="form-select"
            value={v.discountType || "PERCENT"}
            onChange={(e) => setField("discountType", e.target.value)}
          >
            <option value="PERCENT">PERCENT (%)</option>
            <option value="AMOUNT">AMOUNT (VNĐ)</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Loại khuyến mãi</label>
          <select
            className="form-select"
            value={v.promotionType || "PRODUCT"}
            onChange={(e) => setField("promotionType", e.target.value)}
          >
            <option value="PRODUCT">PRODUCT</option>
            <option value="ORDER">ORDER</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">
            Giá trị giảm {isPercent ? "(%)" : "(VNĐ)"}
          </label>
          <input
            type="number"
            className="form-control"
            value={v.discountValue ?? ""}
            onChange={(e) => setField("discountValue", Number(e.target.value))}
            min={1}
            step={1}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Ngày bắt đầu</label>
          <input
            type="datetime-local"
            className="form-control"
            value={v.startAt || ""}
            onChange={(e) => setField("startAt", e.target.value)}
          />
          <div className="form-text">Gửi lên BE: yyyy-MM-ddTHH:mm</div>
        </div>

        <div className="col-md-6">
          <label className="form-label">Ngày kết thúc</label>
          <input
            type="datetime-local"
            className="form-control"
            value={v.endAt || ""}
            onChange={(e) => setField("endAt", e.target.value)}
          />
        </div>

        <div className="col-12 d-flex justify-content-end gap-2 mt-2">
          <button className="btn btn-dark" disabled={submitting} type="submit">
            {submitting ? "Đang lưu..." : submitText}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PromotionForm;

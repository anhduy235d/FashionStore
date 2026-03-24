import React from "react";

const mapStatus = (status) => {
  const s = (status || "").toUpperCase();

  if (s === "CHO_XAC_NHAN")
    return { label: "Chờ xác nhận", cls: "bg-warning text-dark" };
  if (s === "DA_DUYET") return { label: "Đã duyệt", cls: "bg-success" };
  if (s === "DA_HUY") return { label: "Đã hủy", cls: "bg-secondary" };
  if (s === "TU_CHOI") return { label: "Từ chối", cls: "bg-danger" };
  if (s === "DANG_XU_LY")
    return { label: "Đang xử lý", cls: "bg-info text-dark" };
  if (s === "HOAN_TAT") return { label: "Hoàn tất", cls: "bg-primary" };

  return { label: status || "-", cls: "bg-light text-dark border" };
};

const ReturnStatusBadge = ({ status }) => {
  const { label, cls } = mapStatus(status);
  return (
    <span
      className={`badge ${cls}`}
      style={{ borderRadius: 999, padding: "6px 10px" }}
    >
      {label}
    </span>
  );
};

export default ReturnStatusBadge;

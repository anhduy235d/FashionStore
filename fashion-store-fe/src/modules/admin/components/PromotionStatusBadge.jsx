import React from "react";

const PromotionStatusBadge = ({ status }) => {
  const s = (status || "INACTIVE").toUpperCase();

  let cls = "badge bg-secondary";
  if (s === "ACTIVE") cls = "badge bg-success";
  if (s === "INACTIVE") cls = "badge bg-secondary";
  if (s === "EXPIRED") cls = "badge bg-danger";

  return <span className={cls}>{s}</span>;
};

export default PromotionStatusBadge;

import React from "react";

const AdminCard = ({ title, subtitle, right, children, className = "" }) => {
  return (
    <div className={`admin-card ${className}`}>
      {(title || right) && (
        <div className="admin-card-head">
          <div>
            {title && <div className="admin-card-title">{title}</div>}
            {subtitle && <div className="admin-card-subtitle">{subtitle}</div>}
          </div>
          {right && <div>{right}</div>}
        </div>
      )}
      <div className="admin-card-body">{children}</div>
    </div>
  );
};

export default AdminCard;

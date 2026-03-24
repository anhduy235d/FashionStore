import React from "react";

const AdminToolbar = ({
  title,
  left,
  right,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Tìm kiếm...",
}) => {
  return (
    <div className="admin-toolbar">
      <div className="admin-toolbar-left">
        <h2 className="admin-page-title mb-0">{title}</h2>
        {left}
      </div>

      <div className="admin-toolbar-right">
        {onSearchChange && (
          <div className="admin-search">
            <i className="bi bi-search"></i>
            <input
              className="form-control"
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        )}
        {right}
      </div>
    </div>
  );
};

export default AdminToolbar;

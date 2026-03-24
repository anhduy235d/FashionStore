import React from "react";
import AdminModal from "./AdminModal";

const ConfirmDialog = ({
  open,
  title = "Xác nhận",
  message = "Bạn chắc chắn muốn thực hiện thao tác này?",
  confirmText = "Xác nhận",
  cancelText = "Huỷ",
  onConfirm,
  onCancel,
}) => {
  return (
    <AdminModal
      open={open}
      title={title}
      onClose={onCancel}
      footer={
        <div className="d-flex gap-2 justify-content-end">
          <button className="btn btn-light" onClick={onCancel}>
            {cancelText}
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      }
    >
      <div className="text-muted">{message}</div>
    </AdminModal>
  );
};

export default ConfirmDialog;

import React from "react";

const ReturnItemTable = ({ items }) => {
  const list = items || [];

  return (
    <div className="table-responsive">
      <table className="table table-sm align-middle">
        <thead>
          <tr>
            <th style={{ width: 90 }}>ReturnItemId</th>
            <th style={{ width: 90 }}>OrderItemId</th>
            <th>Sản phẩm</th>
            <th style={{ width: 130 }}>Phân loại</th>
            <th style={{ width: 90 }}>SL</th>
            <th style={{ width: 240 }}>Lý do</th>
            <th style={{ width: 180 }}>Ảnh minh chứng</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-muted">
                Không có sản phẩm trong phiếu.
              </td>
            </tr>
          ) : (
            list.map((it) => (
              <tr key={it.id}>
                <td className="text-muted">{it.id}</td>
                <td className="text-muted">{it.orderItemId}</td>
                <td>
                  <div className="fw-semibold">{it.productName || "-"}</div>
                </td>
                <td className="text-muted">
                  {(it.colorName || "-") + " / " + (it.sizeName || "-")}
                </td>
                <td className="fw-semibold">{it.quantity}</td>
                <td>{it.reason || <span className="text-muted">-</span>}</td>
                <td>
                  {it.evidenceImageUrl ? (
                    <a
                      href={it.evidenceImageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="d-inline-flex align-items-center gap-2"
                      title="Mở ảnh"
                    >
                      <img
                        src={it.evidenceImageUrl}
                        alt="evidence"
                        style={{
                          width: 44,
                          height: 44,
                          objectFit: "cover",
                          borderRadius: 8,
                          border: "1px solid #eee",
                        }}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="small">Xem ảnh</span>
                    </a>
                  ) : (
                    <span className="text-muted">Không có</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReturnItemTable;

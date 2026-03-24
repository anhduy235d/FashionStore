import React, { useMemo } from "react";

const Pagination = ({ page = 1, pageSize = 10, total = 0, onChange }) => {
  const totalPages = Math.max(1, Math.ceil((total || 0) / pageSize));

  const pages = useMemo(() => {
    // Hiển thị dạng: 1 ... (page-1) page (page+1) ... last
    const result = [];
    const add = (x) => result.push(x);

    const current = Math.min(Math.max(1, page), totalPages);
    const show = new Set([1, totalPages, current - 1, current, current + 1]);

    const list = Array.from(show)
      .filter((x) => x >= 1 && x <= totalPages)
      .sort((a, b) => a - b);

    let prev = 0;
    for (const p of list) {
      if (prev && p - prev > 1) add("...");
      add(p);
      prev = p;
    }
    return result;
  }, [page, totalPages]);

  if (!total || totalPages <= 1) return null;

  const go = (p) => {
    if (!onChange) return;
    const next = Math.min(Math.max(1, p), totalPages);
    if (next !== page) onChange(next);
  };

  return (
    <div className="d-flex align-items-center justify-content-between mt-3 flex-wrap gap-2">
      <div className="text-muted small">
        Trang <b>{page}</b> / {totalPages} • Tổng <b>{total}</b> sản phẩm
      </div>

      <div className="btn-group">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => go(page - 1)}
          disabled={page <= 1}
        >
          « Trước
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <button
              key={`dots-${idx}`}
              className="btn btn-outline-secondary btn-sm"
              disabled
            >
              ...
            </button>
          ) : (
            <button
              key={p}
              className={`btn btn-sm ${
                p === page ? "btn-dark" : "btn-outline-secondary"
              }`}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ),
        )}

        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => go(page + 1)}
          disabled={page >= totalPages}
        >
          Sau »
        </button>
      </div>
    </div>
  );
};

export default Pagination;

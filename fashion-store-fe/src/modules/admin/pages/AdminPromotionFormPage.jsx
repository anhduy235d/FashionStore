import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminToolbar from "../components/AdminToolbar";
import adminPromotionApi from "../../../api/admin/adminPromotionApi";
import PromotionForm from "../components/PromotionForm";

const toDatetimeLocal = (iso) => {
  if (!iso) return "";
  return String(iso).length >= 16 ? String(iso).slice(0, 16) : String(iso);
};

const AdminPromotionFormPage = () => {
  const { id } = useParams(); // id hoặc "new"
  const isCreate = useMemo(() => id === "new" || !id, [id]);

  const navigate = useNavigate();

  const [value, setValue] = useState({
    name: "",
    description: "",
    discountType: "PERCENT",
    promotionType: "PRODUCT",
    discountValue: 1,
    startAt: "",
    endAt: "",
    status: "INACTIVE",
  });

  const [loading, setLoading] = useState(!isCreate);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const loadDetail = async () => {
      if (isCreate) return;
      try {
        setLoading(true);
        setErr("");
        const res = await adminPromotionApi.detail(id);
        const data = res.data;
        setValue({
          ...data,
          startAt: toDatetimeLocal(data.startAt),
          endAt: toDatetimeLocal(data.endAt),
        });
      } catch (e) {
        setErr(
          e?.response?.data?.message || "Không tải được chi tiết khuyến mãi"
        );
      } finally {
        setLoading(false);
      }
    };

    loadDetail();
  }, [id, isCreate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErr("");

      const payload = {
        ...value,
        startAt: value.startAt || null,
        endAt: value.endAt || null,
      };

      if (isCreate) await adminPromotionApi.create(payload);
      else await adminPromotionApi.update(id, payload);

      navigate("/admin/promotions");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Lưu khuyến mãi thất bại");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-page">
      <AdminToolbar
        title={isCreate ? "Thêm khuyến mãi" : `Cập nhật khuyến mãi #${id}`}
        right={
          <button
            className="btn btn-outline-dark"
            onClick={() => navigate("/admin/promotions")}
          >
            Quay lại
          </button>
        }
      />

      {loading && <div className="p-3">Đang tải...</div>}
      {err && <div className="alert alert-danger">{err}</div>}

      {!loading && (
        <PromotionForm
          value={value}
          onChange={setValue}
          onSubmit={onSubmit}
          submitting={submitting}
          submitText={isCreate ? "Tạo khuyến mãi" : "Lưu thay đổi"}
        />
      )}
    </div>
  );
};

export default AdminPromotionFormPage;

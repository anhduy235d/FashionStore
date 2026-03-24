import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import productApi from "../../../../api/productApi";
import cartApi from "../../../../api/cartApi";
import { useAuth } from "../../../../context/AuthContext";
import "../../../../styles/product-detail.css";
import reviewApi from "../../../../api/reviewApi";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [qty, setQty] = useState(1);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // ✅ state để chống loop onError
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setErr("");
        setImageError(false); // reset lỗi ảnh khi load sản phẩm mới

        const res = await productApi.getProductById(id);
        const data = res.data;
        setProduct(data);

        if (data.colors && data.colors.length > 0) {
          const firstColor = data.colors[0];
          setSelectedColorId(firstColor.colorId);
          if (firstColor.sizes && firstColor.sizes.length > 0) {
            setSelectedSizeId(firstColor.sizes[0].sizeId);
          }
        }
      } catch (error) {
        console.error("Lỗi load chi tiết sản phẩm: ", error);
        setErr(
          error.response?.data?.message || "Không tải được thông tin sản phẩm.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  //review
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        const res = await reviewApi.getByProduct(id);
        setReviews(res.data || []);
      } catch (e) {
        console.error("Lỗi load review:", e);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, [id]);
  const renderStars = (rating) => {
    return (
      <div className="review-stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <i
            key={i}
            className={`bi ${
              i < rating ? "bi-star-fill text-warning" : "bi-star text-muted"
            }`}
          />
        ))}
      </div>
    );
  };

  const formatPrice = (price) => {
    if (price == null) return "";
    return price.toLocaleString("vi-VN") + "₫";
  };

  const handleDecreaseQty = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncreaseQty = () => {
    setQty((prev) => prev + 1);
  };

  const handleChangeColor = (colorId) => {
    if (!product || !product.colors) return;

    setSelectedColorId(colorId);
    setImageError(false); // chọn màu mới → cho phép load lại ảnh

    const color = product.colors.find((c) => c.colorId === colorId);
    if (color && color.sizes && color.sizes.length > 0) {
      setSelectedSizeId(color.sizes[0].sizeId);
    } else {
      setSelectedSizeId(null);
    }
  };

  const handleChangeSize = (sizeId) => {
    setSelectedSizeId(sizeId);
    setImageError(false);
  };

  // ✅ helper: map tên màu → mã màu nếu colorCode null
  const resolveColorCode = (color) => {
    if (!color) return "#eee";
    if (color.colorCode) return color.colorCode;

    const name = (color.colorName || "").toLowerCase();

    if (name.includes("đen")) return "#000000";
    if (name.includes("trắng")) return "#f5f5f5";
    if (name.includes("đỏ")) return "#ff4b4b";
    if (name.includes("xanh dương")) return "#1e88e5";
    if (name.includes("xanh")) return "#4caf50";
    if (name.includes("hồng")) return "#f48fb1";
    if (name.includes("nâu")) return "#795548";

    return "#eee";
  };

  // ✅ Thêm giỏ hàng: chỉ gọi BE khi đã login
  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    if (!selectedColorId || !selectedSizeId) {
      alert("Vui lòng chọn đầy đủ màu và size trước khi thêm giỏ hàng.");
      return;
    }

    const color = product.colors.find((c) => c.colorId === selectedColorId);
    const size = color?.sizes.find((s) => s.sizeId === selectedSizeId);

    if (!size) {
      alert("Không tìm thấy biến thể sản phẩm.");
      return;
    }

    const payload = {
      variantId: size.variantId,
      quantity: qty,
    };

    try {
      const res = await cartApi.addItem(payload);
      // console.log("Cart after add: ", res.data);
      alert("Đã thêm sản phẩm vào giỏ hàng.");
    } catch (error) {
      console.error("Lỗi thêm giỏ hàng: ", error);
      alert(error.response?.data?.message || "Thêm giỏ hàng thất bại.");
    }
  };

  if (loading) {
    return (
      <div className="product-detail-wrapper">
        <div className="container">
          <p className="text-muted mt-3">Đang tải chi tiết sản phẩm...</p>
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="product-detail-wrapper">
        <div className="container">
          <div className="alert alert-danger mt-3">{err}</div>
          <Link to="/shop" className="btn btn-main mt-2">
            Quay lại cửa hàng
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-wrapper">
        <div className="container">
          <p>Không tìm thấy sản phẩm.</p>
          <Link to="/shop" className="btn btn-main">
            Quay lại cửa hàng
          </Link>
        </div>
      </div>
    );
  }

  const selectedColor = product.colors?.find(
    (c) => c.colorId === selectedColorId,
  );
  const sizeList = selectedColor?.sizes || [];
  const selectedSize =
    sizeList.find((s) => s.sizeId === selectedSizeId) || null;

  const displayPrice =
    selectedSize?.finalPrice != null
      ? selectedSize.finalPrice
      : product.basePrice;

  // ✅ Logic ảnh chính: ưu tiên ảnh theo màu, có state imageError chống loop
  const safeUrl = (url) =>
    url && String(url).trim() !== "" ? String(url).trim() : null;

  const mainImage = imageError
    ? "/fallback-product.png"
    : selectedSize?.imageUrl ||
      selectedColor?.imageUrl ||
      product.imageUrl ||
      "/fallback-product.png";
  return (
    <div className="product-detail-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <div className="product-detail-breadcrumb">
          <Link to="/" className="bd-link">
            Trang chủ
          </Link>
          <span> / </span>
          <Link to="/shop" className="bd-link">
            Cửa hàng
          </Link>
          <span> / </span>
          <span className="current">{product.name}</span>
        </div>

        <div className="product-detail-card card border-0 shadow-sm">
          <div className="row g-0">
            {/* Cột ảnh */}
            <div className="col-md-6">
              <div className="product-detail-image-wrap">
                <img
                  src={mainImage}
                  alt={product.name}
                  className="product-detail-image"
                  onError={() => {
                    // chỉ set 1 lần, tránh loop
                    if (!imageError) {
                      setImageError(true);
                    }
                  }}
                />
                <div className="product-detail-tag">
                  Bestseller • Xĩn Fashion
                </div>
              </div>
            </div>

            {/* Cột info */}
            <div className="col-md-6">
              <div className="product-detail-info">
                <h2 className="pd-title">{product.name}</h2>

                <div className="pd-meta mb-2">
                  {product.categoryName && (
                    <span className="pd-chip">{product.categoryName}</span>
                  )}
                  {product.gender && (
                    <span className="pd-chip pastel">{product.gender}</span>
                  )}
                  <span className="pd-chip light">New arrival</span>
                </div>

                <div className="pd-price-block mb-3">
                  <div className="pd-price-main">
                    {formatPrice(displayPrice)}
                  </div>
                  <div className="pd-price-sub">
                    Giá đã bao gồm VAT, chưa bao gồm phí vận chuyển.
                  </div>
                </div>

                {/* Màu sắc */}
                {product.colors && product.colors.length > 0 && (
                  <div className="pd-section mb-3">
                    <div className="pd-section-title">Màu sắc</div>
                    <div className="pd-color-list">
                      {product.colors.map((c) => (
                        <button
                          key={c.colorId}
                          type="button"
                          className={`pd-color-item ${
                            selectedColorId === c.colorId ? "active" : ""
                          }`}
                          onClick={() => handleChangeColor(c.colorId)}
                        >
                          <span
                            className="pd-color-dot"
                            style={{
                              backgroundColor: resolveColorCode(c),
                            }}
                          />
                          <span className="pd-color-name">
                            {c.colorName || "Màu"}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size */}
                {sizeList.length > 0 && (
                  <div className="pd-section mb-3">
                    <div className="pd-section-title">Kích cỡ</div>
                    <div className="pd-size-list">
                      {sizeList.map((s) => (
                        <button
                          key={s.sizeId}
                          type="button"
                          className={`pd-size-item ${
                            selectedSizeId === s.sizeId ? "active" : ""
                          } ${s.stock === 0 ? "disabled" : ""}`}
                          onClick={() =>
                            s.stock > 0 && handleChangeSize(s.sizeId)
                          }
                        >
                          <span>{s.sizeName}</span>
                          {s.stock === 0 && (
                            <small className="pd-size-out">Hết</small>
                          )}
                        </button>
                      ))}
                    </div>
                    {selectedSize && selectedSize.stock != null && (
                      <div className="pd-stock-hint">
                        Còn lại khoảng <strong>{selectedSize.stock}</strong> sản
                        phẩm cho size này.
                      </div>
                    )}
                  </div>
                )}

                {/* Mô tả */}
                <div className="pd-section mb-3">
                  <div className="pd-section-title">Mô tả sản phẩm</div>
                  <p className="pd-desc">
                    {product.description ||
                      "Thiết kế đơn giản, dễ phối đồ với nhiều phong cách khác nhau. Chất liệu thoải mái, phù hợp dùng hằng ngày hoặc đi chơi, đi làm."}
                  </p>
                </div>

                {/* Qty + Add to cart */}
                <div className="pd-section d-flex align-items-center mb-3 flex-wrap gap-2">
                  <div>
                    <div className="pd-section-title mb-1">Số lượng</div>
                    <div className="pd-qty-control">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={handleDecreaseQty}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        className="qty-input"
                        value={qty}
                        readOnly
                      />
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={handleIncreaseQty}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-main pd-add-cart-btn"
                    onClick={handleAddToCart}
                  >
                    <i className="bi bi-bag-heart me-1" />
                    Thêm vào giỏ
                  </button>
                </div>

                {/* Cam kết */}
                <div className="pd-guarantee">
                  <div>
                    <i className="bi bi-truck me-1" />
                    Giao nhanh 2–5 ngày toàn quốc.
                  </div>
                  <div>
                    <i className="bi bi-arrow-repeat me-1" />
                    Đổi trả trong 7 ngày nếu sản phẩm lỗi.
                  </div>
                  <div>
                    <i className="bi bi-shield-check me-1" />
                    Hỗ trợ chăm sóc khách hàng 24/7.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== REVIEW SECTION ===== */}
        <div className="card mt-4 shadow-sm">
          <div className="card-body">
            <h4 className="mb-3">Đánh giá sản phẩm</h4>

            {loadingReviews && (
              <div className="text-muted">Đang tải đánh giá...</div>
            )}

            {!loadingReviews && reviews.length === 0 && (
              <div className="text-muted">
                Chưa có đánh giá nào cho sản phẩm này.
              </div>
            )}

            {!loadingReviews &&
              reviews.map((r) => (
                <div key={r.id} className="border-bottom pb-3 mb-3">
                  <div className="d-flex align-items-center mb-1">
                    <strong className="me-2">
                      {r.customerName || "Khách hàng"}
                    </strong>
                    {renderStars(r.rating)}
                  </div>

                  <div className="text-muted small mb-1">
                    {new Date(r.createdAt).toLocaleDateString("vi-VN")}
                  </div>

                  <div className="mb-2">{r.comment}</div>

                  {r.image && (
                    <img
                      src={r.image}
                      alt="review"
                      style={{
                        width: 120,
                        height: 120,
                        objectFit: "cover",
                        borderRadius: 8,
                        border: "1px solid #eee",
                      }}
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

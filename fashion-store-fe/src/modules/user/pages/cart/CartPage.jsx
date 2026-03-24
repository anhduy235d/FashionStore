import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import cartApi from "../../../../api/cartApi";
import { useAuth } from "../../../../context/AuthContext";
import "../../../../styles/cartPage.css";

const CartPage = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState({
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  //fortmatPrice
  const formatPrice = (price) => {
    if (price == null) return "";
    return price.toLocaleString("vi-VN") + "₫";
  };

  // Chỉ fetch cart nếu ĐÃ LOGIN
  const fetchCart = async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await cartApi.getCart();
      console.log("Cart data:", res.data);
      if (res.data?.items) {
        res.data.items.forEach((item, idx) => {
          if (!item.itemId) {
            console.warn(`Item ${idx} thiếu itemId:`, item);
          }
        });
      }
      setCart(res.data);
    } catch (error) {
      console.error("Lỗi load cart: ", error);
      setErr("Không tải được giỏ hàng.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchCart();
    } else {
      setCart({
        items: [],
        totalQuantity: 0,
        totalAmount: 0,
      });
    }
  }, [isLoggedIn]);

  // Nếu chưa login: KHÔNG cho xem giỏ hàng
  if (!isLoggedIn) {
    return (
      <div className="cart-wrapper">
        <div className="container">
          <div className="card-soft text-center py-4 mt-4">
            <h5 className="mb-2">Bạn cần đăng nhập để xem giỏ hàng</h5>
            <p className="text-muted mb-3 small">
              Vui lòng đăng nhập để tiếp tục mua sắm và quản lý sản phẩm trong
              giỏ của bạn.
            </p>
            <Link to="/login" className="btn btn-main">
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ====== HANDLERS ======

  const handleIncreaseQty = async (item) => {
    const newQty = item.quantity + 1;
    try {
      const res = await cartApi.updateQuantity({
        variantId: item.variantId,
        quantity: newQty,
      });
      setCart(res.data);
    } catch (error) {
      console.error("Lỗi cập nhật số lượng: ", error);
      alert("Không cập nhật được số lượng. Vui lòng thử lại.");
    }
  };

  const handleDecreaseQty = async (item) => {
    const newQty = item.quantity - 1;
    if (newQty <= 0) {
      // Hỏi có muốn xóa item luôn không
      const confirmDelete = window.confirm(
        "Bạn muốn xóa sản phẩm này khỏi giỏ hàng?"
      );
      if (!confirmDelete) return;
      return handleRemoveItem(item);
    }

    try {
      const res = await cartApi.updateQuantity({
        variantId: item.variantId,
        quantity: newQty,
      });
      setCart(res.data);
    } catch (error) {
      console.error("Lỗi cập nhật số lượng: ", error);
      alert("Không cập nhật được số lượng. Vui lòng thử lại.");
    }
  };

  const handleRemoveItem = async (item) => {
    // Debug: Kiểm tra item có itemId không
    if (!item.itemId) {
      console.error("Item không có itemId:", item);
      alert("Lỗi: Không tìm thấy ID sản phẩm. Vui lòng reload trang.");
      return;
    }

    try {
      console.log("Xóa item với itemId:", item.itemId);
      const res = await cartApi.removeItem(item.itemId);
      if (res?.data) {
        console.log("Cart sau khi xóa:", res.data); // Debug
        setCart(res.data);
      } else {
        // Fallback: reload cart nếu backend không trả về data
        await fetchCart();
      }
    } catch (error) {
      console.error("Lỗi xóa sản phẩm trong giỏ: ", error);
      const errorMsg =
        error.response?.data?.message ||
        "Không xóa được sản phẩm. Vui lòng thử lại.";
      alert(errorMsg);
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm("Bạn chắc chắn muốn xóa sạch giỏ hàng?")) return;
    try {
      const res = await cartApi.clear();
      // ✅ Backend trả về CartResponse mới, update state ngay
      if (res?.data) {
        setCart(res.data);
      } else {
        // Fallback: set empty cart
        setCart({
          items: [],
          totalQuantity: 0,
          totalAmount: 0,
        });
      }
    } catch (error) {
      console.error("Lỗi xóa giỏ hàng: ", error);
      const errorMsg =
        error.response?.data?.message ||
        "Không xóa được giỏ hàng. Vui lòng thử lại.";
      alert(errorMsg);
    }
  };

  const handleCheckout = () => {
    // Bước tiếp: chuyển sang trang đặt hàng /checkout
    navigate("/checkout");
  };

  const isEmpty = !cart.items || cart.items.length === 0;

  return (
    <div className="cart-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <div className="cart-breadcrumb">
          <Link to="/" className="bd-link">
            Trang chủ
          </Link>
          <span> / </span>
          <Link to="/shop" className="bd-link">
            Cửa hàng
          </Link>
          <span> / </span>
          <span className="current">Giỏ hàng</span>
        </div>

        <h2 className="cart-title mb-3">Giỏ hàng của bạn</h2>

        {loading ? (
          <p className="text-muted">Đang tải giỏ hàng...</p>
        ) : err ? (
          <div className="alert alert-danger">{err}</div>
        ) : isEmpty ? (
          <div className="cart-empty-box">
            <div className="cart-empty-icon">
              <i className="bi bi-bag-x"></i>
            </div>
            <h5>Giỏ hàng đang trống</h5>
            <p className="text-muted mb-3">
              Bắt đầu thêm những món đồ bạn yêu thích nhé ✨
            </p>
            <Link to="/shop" className="btn btn-main">
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {/* Cột trái: danh sách sản phẩm trong giỏ */}
            <div className="col-lg-8">
              <div className="cart-card card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h5 className="mb-0">
                        Sản phẩm ({cart.totalQuantity ?? 0})
                      </h5>
                      <small className="text-muted">
                        Kiểm tra lại số lượng và thông tin sản phẩm trước khi
                        đặt hàng.
                      </small>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={handleClearCart}
                    >
                      <i className="bi bi-trash me-1"></i>Xóa giỏ hàng
                    </button>
                  </div>

                  <div className="cart-item-list">
                    {cart.items.map((item) => (
                      <div
                        key={item.itemId || item.variantId}
                        className="cart-item"
                      >
                        <div className="cart-item-img-wrap">
                          <img
                            src={item.imageUrl || "/fallback-product.png"}
                            alt={item.productName}
                            onError={(e) => {
                              e.target.src = "/fallback-product.png";
                            }}
                          />
                        </div>

                        <div className="cart-item-info">
                          <div className="d-flex justify-content-between">
                            <div>
                              <div className="cart-item-name">
                                {item.productName}
                              </div>
                              <div className="cart-item-variant">
                                {item.colorName && (
                                  <span>Màu: {item.colorName}</span>
                                )}
                                {item.sizeName && (
                                  <>
                                    {" "}
                                    • <span>Size: {item.sizeName}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-link cart-item-remove"
                              onClick={() => handleRemoveItem(item)}
                            >
                              <i className="bi bi-x-lg" />
                            </button>
                          </div>

                          <div className="cart-item-bottom">
                            <div className="cart-item-qty">
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => handleDecreaseQty(item)}
                              >
                                -
                              </button>
                              <input
                                type="text"
                                readOnly
                                className="qty-input"
                                value={item.quantity}
                              />
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => handleIncreaseQty(item)}
                              >
                                +
                              </button>
                            </div>

                            <div className="cart-item-price">
                              <div className="cart-item-price-main">
                                {formatPrice(item.lineTotal)}
                              </div>
                              <div className="cart-item-price-sub">
                                {formatPrice(item.unitPrice)} / sản phẩm
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cột phải: tóm tắt đơn hàng */}
            <div className="col-lg-4">
              <div className="cart-summary-card card border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="mb-3">Tóm tắt đơn hàng</h5>
                  <div className="cart-summary-row">
                    <span>Tạm tính ({cart.totalQuantity} sản phẩm)</span>
                    <span>{formatPrice(cart.totalAmount)}</span>
                  </div>

                  <div className="cart-summary-row">
                    <span>Phí vận chuyển</span>
                    <span className="text-muted">Tính ở bước sau</span>
                  </div>

                  <hr />

                  <div className="cart-summary-total">
                    <span>Tổng cộng</span>
                    <span>{formatPrice(cart.totalAmount)}</span>
                  </div>

                  <p className="cart-summary-note">
                    Giá đã bao gồm VAT, chưa bao gồm phí vận chuyển. Vui lòng
                    kiểm tra thông tin trước khi đặt hàng.
                  </p>

                  <button
                    type="button"
                    className="btn btn-main w-100 mb-2"
                    onClick={handleCheckout}
                  >
                    Tiến hành đặt hàng
                  </button>

                  <Link
                    to="/shop"
                    className="btn btn-outline-secondary w-100 btn-sm"
                  >
                    <i className="bi bi-arrow-left me-1" />
                    Tiếp tục mua sắm
                  </Link>
                </div>
              </div>

              <div className="cart-summary-benefit">
                <div>
                  <i className="bi bi-truck"></i> Giao hàng nhanh 2–5 ngày
                </div>
                <div>
                  <i className="bi bi-arrow-repeat"></i> Đổi trả trong 7 ngày
                  nếu sản phẩm lỗi
                </div>
                <div>
                  <i className="bi bi-shield-check"></i> Hàng chính hãng, được
                  kiểm tra trước khi gửi
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;

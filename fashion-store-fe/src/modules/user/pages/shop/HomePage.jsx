import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productApi from "../../../../api/productApi";
import "../../../../styles/home.css";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await productApi.getProducts({ page: 0, size: 8 });
      setProducts(res.data?.content || res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="lux-hero">
        <div className="container lux-hero-content">
          <div className="lux-hero-text">
            <h1>
              Thanh lịch <br />
              <span>trong từng khoảnh khắc</span>
            </h1>
            <p>
              Bộ sưu tập pastel sang trọng – tinh tế – dành riêng cho phong cách
              nữ tính hiện đại.
            </p>
            <div className="lux-hero-actions">
              <Link to="/shop" className="lux-btn-main">
                Khám phá ngay
              </Link>
              <Link to="/shop" className="lux-btn-outline">
                Bộ sưu tập
              </Link>
            </div>
          </div>

          <div className="lux-hero-img">
            <img src="/images/hero.jpg" alt="Hero" loading="eager" />
          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section className="lux-section">
        <h2>Danh mục nổi bật</h2>
        <div className="lux-category-grid">
          {[
            { name: "Thời trang Nam", img: "/images/cat-men.jpg" },
            { name: "Thời trang Nữ", img: "/images/cat-women.jpg" },
            { name: "Áo – Sơ mi", img: "/images/cat-shirt.jpg" },
            { name: "Quần – Váy", img: "/images/cat-pants.jpg" },
          ].map((c, i) => (
            <Link to="/shop" className="lux-category-card" key={i}>
              <img src={c.img} alt={c.name} loading="lazy" />

              {/* overlay mờ */}
              <div className="lux-category-overlay"></div>

              {/* title */}
              <div className="lux-category-title">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="lux-section lux-soft-bg">
        <h2>Sản phẩm mới nhất</h2>
        {loading && <p className="lux-loading">Đang tải sản phẩm…</p>}

        <div className="lux-product-grid">
          {!loading &&
            products.slice(0, 10).map((p) => (
              <div className="lux-product-card" key={p.id}>
                <Link to={`/products/${p.id}`}>
                  <img
                    src={p.imageUrl || "/fallback-product.png"}
                    alt={p.name}
                    loading="lazy"
                  />
                </Link>
                <div className="lux-product-info">
                  <Link to={`/products/${p.id}`}>{p.name}</Link>
                  <div className="lux-price">
                    {Number(p.basePrice || 0).toLocaleString("vi-VN")} ₫
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="lux-center">
          <Link to="/shop" className="lux-btn-main lux-big">
            Xem toàn bộ sản phẩm
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="lux-about">
        <img src="/images/about.png" alt="About" loading="lazy" />
        <div>
          <h3>Về Xĩn FashionStore</h3>
          <p>
            FashionStore mang phong cách pastel luxury – tinh tế trong từng chi
            tiết, tôn vinh vẻ đẹp nữ tính hiện đại.
          </p>
          <ul>
            <li>✔ Chất lượng chọn lọc</li>
            <li>✔ Giao hàng nhanh</li>
            <li>✔ Đổi trả trong 7 ngày</li>
          </ul>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="lux-section">
        <div className="lux-benefits">
          <div className="lux-benefit-card">
            <div className="lux-benefit-icon">🚚</div>
            <h4>Giao hàng nhanh</h4>
            <p>Phủ sóng toàn quốc, đóng gói cẩn thận</p>
          </div>

          <div className="lux-benefit-card">
            <div className="lux-benefit-icon">🔁</div>
            <h4>Đổi trả linh hoạt</h4>
            <p>Đổi trả trong vòng 7 ngày</p>
          </div>

          <div className="lux-benefit-card">
            <div className="lux-benefit-icon">💳</div>
            <h4>Thanh toán tiện lợi</h4>
            <p>MoMo – VNPAY – Thanh toán an toàn</p>
          </div>

          <div className="lux-benefit-card">
            <div className="lux-benefit-icon">🎧</div>
            <h4>Hỗ trợ 24/7</h4>
            <p>Luôn sẵn sàng giải đáp cho bạn</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;

import React, { useEffect, useState } from "react";
import productApi from "../../../../api/productApi";
import categoryApi from "../../../../api/categoryApi";
import ProductCard from "../../../../components/product/ProductCard";
import "../../../../styles/shopPage.css";

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productError, setProductError] = useState("");

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [categoryError, setCategoryError] = useState("");

  // ==== Filter state ====
  const [keywordInput, setKeywordInput] = useState("");
  const [keyword, setKeyword] = useState("");

  const [selectedGender, setSelectedGender] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const [page, setPage] = useState(0);
  const size = 20;

  const genders = [
    { id: "ALL", label: "Tất cả" },
    { id: "Nam", label: "Nam" },
    { id: "Nu", label: "Nữ" },
  ];

  // ====== Load categories 1 lần ======
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        setCategoryError("");
        const res = await categoryApi.getAll();

        let list = [];
        if (Array.isArray(res.data)) {
          list = res.data;
        }

        // thêm option "Tất cả" ở đầu
        const catWithAll = [
          { id: "ALL", name: "Tất cả" },
          ...list.map((c) => ({
            id: c.id,
            name: c.name,
            gender: c.gender,
          })),
        ];

        setCategories(catWithAll);
      } catch (err) {
        console.error("Lỗi load categories: ", err);
        setCategoryError("Không tải được danh mục.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // ====== Load products mỗi khi filter thay đổi ======
  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      setProductError("");

      const filter = {
        keyword,
        gender: selectedGender,
        categoryId: selectedCategory,
        page,
        size,
      };

      const res = await productApi.getProducts(filter);

      let list = [];
      if (Array.isArray(res.data)) {
        list = res.data;
      } else if (Array.isArray(res.data.content)) {
        list = res.data.content;
      }

      setProducts(list);
    } catch (err) {
      console.error("Lỗi load products: ", err);
      setProductError("Không tải được danh sách sản phẩm.");
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [keyword, selectedGender, selectedCategory, page]);

  // ====== Handlers filter/search ======

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setKeyword(keywordInput);
  };

  const handleChangeGender = (genderId) => {
    setSelectedGender(genderId);
    setPage(0);
  };

  const handleChangeCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setPage(0);
  };

  // (Nếu sau này thêm phân trang, có thể thêm handleNext/Prev page)

  const formatPrice = (price) => {
    if (price == null) return "";
    return price.toLocaleString("vi-VN") + "₫";
  };

  return (
    <div className="shop-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <div className="shop-breadcrumb">
          <span>Trang chủ</span>
          <span> / </span>
          <span className="current">Cửa hàng</span>
        </div>

        <div className="row g-4">
          {/* Cột trái: lọc & tìm kiếm */}
          <div className="col-lg-3">
            <div className="shop-filter-card card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="filter-title mb-3">Lọc sản phẩm</h5>

                {/* Tìm kiếm theo từ khóa */}
                <form onSubmit={handleSubmitSearch} className="mb-3">
                  <label className="filter-label">Từ khóa</label>
                  <div className="input-group input-group-sm">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Tìm áo, váy, quần..."
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                    />
                    <button className="btn btn-main" type="submit">
                      <i className="bi bi-search" />
                    </button>
                  </div>
                </form>

                {/* Lọc giới tính */}
                <div className="mb-3">
                  <label className="filter-label d-block mb-1">Giới tính</label>
                  <div className="filter-pill-group">
                    {genders.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={`filter-pill ${
                          selectedGender === g.id ? "active" : ""
                        }`}
                        onClick={() => handleChangeGender(g.id)}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lọc danh mục */}
                <div className="mb-2">
                  <label className="filter-label d-block mb-1">Danh mục</label>
                  {loadingCategories ? (
                    <p className="text-muted small mb-0">
                      Đang tải danh mục...
                    </p>
                  ) : categoryError ? (
                    <div className="alert alert-danger py-1 mb-2">
                      {categoryError}
                    </div>
                  ) : (
                    <ul className="filter-category-list">
                      {categories.map((c) => (
                        <li key={c.id}>
                          <button
                            type="button"
                            className={`filter-category-item ${
                              selectedCategory === c.id ? "active" : ""
                            }`}
                            onClick={() => handleChangeCategory(c.id)}
                          >
                            {c.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="filter-note">
                  <i className="bi bi-info-circle me-1"></i>
                  Bạn có thể kết hợp <strong>từ khóa</strong>,{" "}
                  <strong>giới tính</strong> và <strong>danh mục</strong> để tìm
                  nhanh sản phẩm phù hợp.
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: danh sách sản phẩm */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h4 className="shop-title mb-1">Sản phẩm</h4>
                <div className="shop-subtitle">
                  Khám phá các item thời trang trendy tại Xĩn Fashion ✨
                </div>
              </div>
            </div>

            {loadingProducts ? (
              <p className="text-muted">Đang tải sản phẩm...</p>
            ) : productError ? (
              <div className="alert alert-danger">{productError}</div>
            ) : products.length === 0 ? (
              <p className="text-muted">
                Không có sản phẩm nào phù hợp với bộ lọc hiện tại.
              </p>
            ) : (
              <div className="row g-3">
                {products.map((p) => (
                  <div key={p.id} className="col-6 col-md-4 col-xl-3">
                    <ProductCard product={p} formatPrice={formatPrice} />
                  </div>
                ))}
              </div>
            )}

            {/* Sau này có thể thêm pagination */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;

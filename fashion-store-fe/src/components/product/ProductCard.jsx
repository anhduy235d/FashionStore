import React from "react";
import { Link } from "react-router-dom";
import "../../styles/product-card.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-wrap">
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <h6 className="product-name">{product.name}</h6>
        <div className="product-price">
          {product.basePrice.toLocaleString()} ₫
        </div>
        <Link
          to={`/products/${product.id}`}
          className="btn btn-main btn-sm w-100 mt-2"
        >
          Mua ngay
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;

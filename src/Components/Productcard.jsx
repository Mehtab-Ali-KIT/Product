// ProductCard.js
import React from "react";
import "./ProductCard.css";

function ProductCard({ image,price }) {
  return (
    <div className="card">
      <img src={image} alt="product" />
      <p className="price">{price}</p>
    </div>
  );
}

export default ProductCard;
// ProductSlider.js
import React from "react";
import ProductCard from "./Productcard";
import "./ProductSlider.css";

function ProductSlider({ products }) {
  return (
    <div className="slider">
      {products.map((item, index) => (
  <ProductCard 
    key={index} 
    image={item.image} 
    price={item.price} 
  />
))}

    </div>
  );
}

export default ProductSlider;
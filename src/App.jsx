import React from "react";
import ProductSlider from "./Components/ProductSlider";

function App() {
  const products = [
   { image: "/images/p1.png", price: "$19.99" },
    { image: "/images/p2.png", price: "$29.99" },
    { image: "/images/p3.png", price: "$39.99" },
    { image: "/images/p4.png", price: "$49.99" },
    { image: "/images/p5.png", price: "$59.99" },
    { image: "/images/p6.png", price: "$69.99" },
    { image: "/images/p7.png", price: "$79.99" },
    { image: "/images/p8.png", price: "$89.99" },
    { image: "/images/p9.png", price: "$99.99" },
   { image: "/images/p10.png", price: "$09.99" },
   { image: "/images/p11.png", price: "$19.99" },
   { image: "/images/p12.png", price: "$29.99" },
   { image: "/images/p13.png", price: "$39.99" },
   { image: "/images/p14.png", price: "$49.99" },
   { image: "/images/p15.png", price: "$59.99" },
   { image: "/images/p16.png", price: "$69.99" },
   { image: "/images/p17.png", price: "$79.99" },
   { image: "/images/p18.png", price: "$89.99" },
   { image: "/images/p19.png", price: "$99.99" },
   { image: "/images/p20.png", price: "$09.99" },
   { image: "/images/p21.png", price: "$19.99" },
   { image: "/images/p22.png", price: "$29.99" },
   { image: "/images/p23.png", price: "$39.99" },
   { image: "/images/p24.png", price: "$49.99" },
    
  ];

  return (
    <div>
      <h2>Up to 60% off | Cookware, kitchen tool & more</h2>
      <a href="#">View All</a>
      <ProductSlider products={products} />
      
      <ProductSlider products={products} />
    </div>
  );
}

export default App;
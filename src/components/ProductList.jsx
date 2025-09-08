import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
  return (
    <div className="grid">
     {products.map((p) => {
  console.log("Passing addToCart to ProductCard:", addToCart); // Debug
  return <ProductCard key={p.id} product={p} addToCart={addToCart} />;
})}

    </div>
    );
}

export default ProductList;

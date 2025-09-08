import React, { useState } from "react";
import productsData from "./data";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";

function App() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [cart, setCart] = useState([]); // 🛒 cart state

  // Filter
  let filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sort
  if (sortOrder === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // 🛒 Add to cart
  const addToCart = (product) => {
  console.log("Added:", product);  // Debug
  setCart([...cart, product]);
};


  // 🗑 Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <h1>🛒 E-commerce Product Listing</h1>

      {/* 🔎 Search & Sort */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {/* 📦 Product List */}
      <ProductList products={filteredProducts} addToCart={addToCart} />


      {/* 🛒 Cart Section */}
      <div className="cart">
        <h2>Your Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - 💲{item.price}
                <button onClick={() => removeFromCart(item.id)}>❌ Remove</button>
              </li>
            ))}
          </ul>
        )}
        <h3>
          Total: 💲
          {cart.reduce((total, item) => total + item.price, 0)}
        </h3>
      </div>
    </div>
  );
}

export default App;

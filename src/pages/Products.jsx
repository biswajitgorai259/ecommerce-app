import products from "../data/products";
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header onSearch={setSearch} />

      <div className="page">
        <h2>Books Store</h2>

        {filteredProducts.length === 0 && (
          <p>No books found</p>
        )}

        {filteredProducts.map((p) => (
          <div className="product" key={p.id}>
            <img
              src={p.image}
              alt={p.name}
              className="product-image"
            />

            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            <Link to={`/product/${p.id}`}>
              <button>View Product</button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
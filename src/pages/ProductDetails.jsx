import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="page">Product not found</h2>;
  }

  return (
    <div className="page">
      <h2>{product.name}</h2>

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <p>{product.desc}</p>

      <p><strong>Price:</strong> ₹{product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <button
        className="buy"
        onClick={() => {
          addToCart(product);
          navigate("/checkout");
        }}
      >
        Buy Now
      </button>
    </div>
  );
}
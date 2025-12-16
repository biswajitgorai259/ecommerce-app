import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="page">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="product">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <button onClick={() => navigate("/checkout")}>
          Proceed to Checkout
        </button>
      )}
    </div>
  );
}
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import Header from "../components/Header";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);

  const [form, setForm] = useState({
    name: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const placeOrder = () => {
    if (!form.name || !form.city || !form.state || !form.pincode) {
      alert("Please fill all address fields");
      return;
    }

    setShowSuccess(true);
    clearCart();
  };

  return (
    <>
      <Header />

      <div className="page">
        <h2>Checkout</h2>

        {/* ===== ADDRESS FORM ===== */}
        <h3>Shipping Address</h3>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
        />

        <input
          type="number"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        {/* ===== ORDER SUMMARY ===== */}
        <h3>Order Summary</h3>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item, index) => (
            <p key={index}>
              {item.name} – ₹{item.price}
            </p>
          ))
        )}

        <h4>Total: ₹{totalPrice}</h4>

        <button onClick={placeOrder}>
          Place Order
        </button>
      </div>

      {/* ===== SUCCESS MESSAGE ===== */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Order Placed</h3>
            <p>Your order has been placed successfully.</p>

            <button onClick={() => setShowSuccess(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
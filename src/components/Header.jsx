import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header({ onSearch }) {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="app-header">
      {/* LEFT */}
      <div className="app-title" onClick={() => navigate("/products")}>
        MyStore
      </div>

      {/* RIGHT */}
      <div className="header-actions">
        {showSearch && (
          <input
            type="text"
            placeholder="Search books..."
            className="search-input"
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
        )}

        <button
          className="search-btn"
          onClick={() => setShowSearch(!showSearch)}
        >
          Search
        </button>

        <button
          className="cart-button"
          onClick={() => navigate("/cart")}
        >
          Cart
        </button>
      </div>
    </header>
  );
}
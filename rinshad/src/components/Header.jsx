import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

function Header({ searchTerm, onSearchChange, categories, selectedCategory, onCategoryChange }) {
  const { getTotalItems, toggleCart } = useCart();
  const navigate = useNavigate();

  const handleCategoryChange = (category) => {
    if (onCategoryChange) onCategoryChange(category);
    if (category === "All") {
      navigate("/");
    } else {
      navigate(`/category/${category.toLowerCase().replace(" ", "-")}`);
    }
  };

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          <h1>QuickCart</h1>
        </Link>
        <p>Your One Stop Shopping Destination</p>
        <div className="cart-icon" onClick={toggleCart}>
          🛒
          {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
        </div>
      </div>
      <nav className="nav">
        <Link to="/">Home</Link>
        {categories && (
          <select
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="category-select"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}
        <Link to="/cart">Cart ({getTotalItems()})</Link>
      </nav>
      {onSearchChange && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
      )}
    </header>
  );
}

export default Header;
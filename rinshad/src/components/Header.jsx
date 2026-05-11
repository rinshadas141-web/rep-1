function Header({ cartCount, onToggleCart }) {
  return (
    <header className="header">
      <h1>QuickCart</h1>
      <p>Your One Stop Shopping Destination</p>
      <div className="cart-icon" onClick={onToggleCart}>
        🛒
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </header>
  );
}

export default Header;
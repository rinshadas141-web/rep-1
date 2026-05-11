import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import "../styles/style.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();

  return (
    <div className="cart-page">
      <header className="header">
        <Link to="/" className="back-link">← Back to Home</Link>
        <h1>Shopping Cart</h1>
      </header>
      <div className="cart-content">
        {cart.length === 0 ? (
          <div className="empty-cart-page">
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/" className="shop-link">Continue Shopping</Link>
          </div>
        ) : (
          <>
            <div className="cart-items-page">
              {cart.map((item) => (
                <div key={item.product.id} className="cart-item-page">
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="item-details-page">
                    <h3>{item.product.name}</h3>
                    <p>{item.product.description}</p>
                    <p className="price">{item.product.price}</p>
                    <div className="quantity-controls-page">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-btn-page"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
              <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
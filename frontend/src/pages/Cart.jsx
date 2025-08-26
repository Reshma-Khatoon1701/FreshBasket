import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import "./Cart.css"; // optional styling

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  // calculate total
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate("/products")} className="btn">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item._id} className="cart-item">
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
              className="cart-img"
            />
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>₹{item.price} /kg</p>

              <div className="quantity-control">
                <button
                  onClick={() =>
                    updateQuantity(item._id, Math.max(1, item.quantity - 1))
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <p>
                Subtotal: ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </p>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className="cart-summary">
        <h3>Total: ₹{totalPrice.toLocaleString("en-IN")}</h3>

        <div className="cart-buttons">
          <button className="btn" onClick={() => navigate("/products")}>
            Back to Products
          </button>
          <button className="btn checkout" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

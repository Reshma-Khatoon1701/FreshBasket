import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../pages/CartContext"; // ✅ import Cart Context

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartItems } = useContext(CartContext);

  // ✅ total items in cart
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-green-800 text-white relative">
      {/* Brand */}
      <div
        onClick={() => navigate("/")}
        className="text-2xl font-bold cursor-pointer"
      >
        FreshBasket
      </div>

      {/* Navigation */}
      <nav className={`navbar ${menuOpen ? "active" : ""}`}>
        <ul>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink></li>
          <li><NavLink to="/products" onClick={() => setMenuOpen(false)}>Products</NavLink></li>
          <li><NavLink to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</NavLink></li>
          <li className="relative">
            <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
              <FaShoppingCart size={20} />
              {/* Badge */}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Hamburger on the right */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
};

export default Header;

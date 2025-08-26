import { createContext, useState, useEffect, useContext } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const userId = "guest.com";

  // Load cart from backend
  useEffect(() => {
    fetch(`http://localhost:5000/api/cart/${userId}`)
      .then((res) => res.json())
      .then((data) => setCartItems(data.items || []))
      .catch((err) => console.error("Error fetching cart:", err));
  }, []);

  // Save cart to backend whenever it changes
  useEffect(() => {
    fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, items: cartItems }),
    }).catch((err) => console.error("Error saving cart:", err));
  }, [cartItems]);

  //  Add product to cart (merge if exists)
  const addItemToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === product._id);
      if (existingItem) {
        return prevItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: item.quantity + (product.quantity || 1),
              }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            ...product,
            price: Number(product.price) || 0, // ensure number
            quantity: product.quantity || 1,
          },
        ];
      }
    });
  };

  //  Update quantity (increment/decrement)
  const updateQuantity = (_id, quantity) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === _id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  //  Remove product by id
  const removeFromCart = (_id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== _id));
  };

  //  Clear cart
  const clearCart = () => {
    setCartItems([]);
    fetch(`http://localhost:5000/api/cart/${userId}`, {
      method: "DELETE",
    }).catch((err) => console.error("Error clearing cart:", err));
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItemToCart,
        updateQuantity, 
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

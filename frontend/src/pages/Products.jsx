import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext"; // ✅ import cart context
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const navigate = useNavigate();
  const { addItemToCart } = useCart(); // ✅ use addItemToCart from context

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          setProducts([]);
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setProducts([]);
      });
  }, []);

  const handleQuantityChange = (id, value) => {
    const validValue = Math.max(1, parseInt(value) || 1);
    setQuantities((prev) => ({
      ...prev,
      [id]: validValue,
    }));
  };

  // ✅ Add product to cart context
  const addToCart = (product, e) => {
    e.stopPropagation();
    const qty = quantities[product._id] || 1;

    addItemToCart({
      ...product,
      quantity: Number(qty), // ensure number
      price: Number(product.price) || 0, // ensure number
    });

    alert(`${product.name} (${qty}) added to cart!`);
  };

  const openProductDetail = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <div className="products-container">
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((product) => (
          <div
            key={product._id}
            className="product-card"
            onClick={() => openProductDetail(product._id)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={`http://localhost:5000${product.image}`}
              alt={product.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/150";
              }}
            />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p className="product-price">₹{product.price} /kg</p>

            <div className="quantity-container">
              <input
                type="number"
                min="1"
                value={quantities[product._id] || 1}
                onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
              <button
                onClick={(e) => addToCart(product, e)}
                className="add-btn"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Products;

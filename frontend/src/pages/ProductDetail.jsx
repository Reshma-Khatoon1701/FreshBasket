import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  const { addItemToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItemToCart(product, parseInt(qty)); //  pass product, not just id
    alert(`${product.name} (${qty}) added to cart!`);
  };

  const checkout = () => {
    navigate("/checkout");
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail-container">
      {/* Left side big image */}
      <div className="product-detail-image">
        <img src={`http://localhost:5000${product.image}`} alt={product.name} />
      </div>

      {/* Right side details */}
      <div className="product-detail-info">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p className="price">₹{product.price} /kg</p>

        <div className="quantity-container">
          <label>Quantity:</label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        <div className="buttons">
          <button className="ad-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button className="checkout-btn" onClick={checkout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

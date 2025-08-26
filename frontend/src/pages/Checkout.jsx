// import React, { useState } from "react";
// import "./Checkout.css";

// const Checkout = () => {
//   const [name, setName] = useState("");
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let newErrors = {};

//     if (!name) newErrors.name = "Name required";
//     if (!address) newErrors.address = "Address required";

//     // Phone validation
//     if (!phone) {
//       newErrors.phone = "Phone number required";
//     } else if (!/^\d{10}$/.test(phone)) {
//       newErrors.phone = "Enter a valid 10-digit number";
//     }

//     setErrors(newErrors);

//     if (!newErrors.name && !newErrors.address && !newErrors.phone) {
//       alert("Order placed successfully!!!");
//       setName("");
//       setAddress("");
//       setPhone("");
//     }
//   };

//   return (
//     <div className="page-container">
//       <form onSubmit={handleSubmit}>
//         <h3 className="text-2xl font-bold text-center text-green-600 mb-4">
//           Checkout Form
//         </h3>

//         {/* Name */}
//         <div>
//           <label>
//             Name <span className="required">*</span>
//           </label>
//           <input
//             type="text"
//             value={name}
//             placeholder="Enter your name"
//             onChange={(e) => setName(e.target.value)}
//           />
//           {errors.name && <p className="error">{errors.name}</p>}
//         </div>

//         {/* Address */}
//         <div>
//           <label>
//             Address <span className="required">*</span>
//           </label>
//           <textarea
//             value={address}
//             placeholder="Enter your address"
//             onChange={(e) => setAddress(e.target.value)}
//           />
//           {errors.address && <p className="error">{errors.address}</p>}
//         </div>

//         {/* Phone */}
//         <div>
//           <label>
//             Phone <span className="required">*</span>
//           </label>
//           <input
//             type="text"
//             value={phone}
//             placeholder="Enter your phone number"
//             onChange={(e) => setPhone(e.target.value)}
//           />
//           {errors.phone && <p className="error">{errors.phone}</p>}
//         </div>

//         <button type="submit">Place Order</button>
//       </form>
//     </div>
//   );
// };

// export default Checkout;

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../pages/CartContext"; // adjust path if needed
import "./Checkout.css";

const Checkout = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); // new
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const { cartItems, clearCart } = useContext(CartContext); // get cart from context
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!name) newErrors.name = "Name required";
    if (!email) newErrors.email = "Email required";
    if (!address) newErrors.address = "Address required";

    // Phone validation
    if (!phone) {
      newErrors.phone = "Phone number required";
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit number";
    }

    setErrors(newErrors);

    // ✅ stop if validation fails
    if (Object.keys(newErrors).length > 0) return;

    // ✅ prepare order payload
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const orderData = {
      name,
      email,
      phone,
      address,
      items: cartItems,
      total,
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(" Order placed successfully!");
        clearCart(); // clear cart in context
        navigate("/"); // redirect to home or orders page
      } else {
        alert("Order not placed " + data.message);
      }
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Server error. Try again later.");
    }
  };

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit}>
        <h3 className="text-2xl font-bold text-center text-green-600 mb-4">
          Checkout Form
        </h3>

        {/* Name */}
        <div>
          <label>
            Name <span className="required">*</span>
          </label>
          <input
            type="text"
            value={name}
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label>
            Email <span className="required">*</span>
          </label>
          <input
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Address */}
        <div>
          <label>
            Address <span className="required">*</span>
          </label>
          <textarea
            value={address}
            placeholder="Enter your address"
            onChange={(e) => setAddress(e.target.value)}
          />
          {errors.address && <p className="error">{errors.address}</p>}
        </div>

        {/* Phone */}
        <div>
          <label>
            Phone <span className="required">*</span>
          </label>
          <input
            type="text"
            value={phone}
            placeholder="Enter your phone number"
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <button type="submit" className="checkout-btn">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;

import React from "react";
import { useNavigate } from "react-router-dom";

export default function Banner() {
  const navigate = useNavigate();

  const handleClick = () => {
   navigate("/products");
  }; 

  return (
    <section
      className="banner relative flex flex-col items-center justify-center text-center px-6 bg-no-repeat bg-cover bg-center min-h-screen"
      style={{
        backgroundImage: "url('/images/banner.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "90vh", 
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Title */}
        <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
          FRUIT MARKET
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-white max-w-2xl text-lg leading-relaxed mx-auto">
          Discover the freshest fruits handpicked from local farms. Packed with
          natural vitamins, minerals, and unbeatable taste, our fruits bring
          health and happiness to your table every day.
        </p>
        

        {/* Button */}
        <button onClick={handleClick} className="start-shopping-btn">
          Start Shopping
        </button>
      </div>
    </section>
  );
}
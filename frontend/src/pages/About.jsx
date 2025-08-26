import React from "react";
import "./About.css"; // external css

const About = () => {
  return (
    <div className="about-container">
      {/* Top Image */}
      <div className="about-image">
        <img src="/images/about.jpg" alt="About FreshBasket" />
      </div>

      {/* Content */}
      <div className="about-content">
        <h1>About FreshBasket</h1>

        <p>
          FreshBasket is your one-stop destination for fresh and organic
          groceries delivered right to your doorstep. We believe in providing
          high-quality fruits from farmers and trusted suppliers.
        </p>

        <p>
          Our mission is to make healthy eating easier and more accessible for
          everyone. With FreshBasket, you get farm-fresh produce, hassle-free
          shopping, and timely delivery, all at the best prices.
        </p>

        <p>
          Unlike conventional grocery stores, we emphasize transparency and
          traceability. Every product you buy from us has a story — from where
          it was grown, to how it was harvested, packed, and delivered to your
          home with care.
        </p>

        <p>
          We are passionate about supporting local farmers and communities. By
          connecting farmers directly with customers, FreshBasket helps create a
          sustainable ecosystem that benefits both producers and consumers.
        </p>

        <p>
          Technology plays a big role in our operations. Our easy-to-use online
          platform ensures that you can browse, select, and order groceries in a
          matter of minutes. Our efficient supply chain guarantees freshness and
          minimizes food waste.
        </p>

        <p>
          At FreshBasket, we value our customers trust. Every order is handled
          with utmost care, and our dedicated support team is always ready to
          help you with queries or issues. We believe shopping for essentials
          should be stress-free and enjoyable.
        </p>

        <p>
          Join us on our journey to make healthy living a part of every
          household. Freshness, quality, and trust — that’s what FreshBasket
          stands for.
        </p>
      </div>
    </div>
  );
};

export default About;
import React from "react";

function ProductCard({ id, name, price, image, onAddToCart, onProductClick }) {
  const fallbackImage = "https://via.placeholder.com/200x160?text=No+Image";

  return (
    <div
      style={{
        width: "250px",
        margin: "16px",
        padding: "20px",
        borderRadius: "20px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        textAlign: "center",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)";
      }}
    >
      <img
        src={image}
        alt={name}
        onError={(e) => (e.target.src = fallbackImage)}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "16px",
          marginBottom: "16px",
        }}
        onClick={(e) => e.stopPropagation()}
      />

      <h3
        style={{
          marginBottom: "10px",
          fontWeight: "700",
          fontSize: "20px",
          color: "#333",
        }}
      >
        {name}
      </h3>

      <p
        style={{
          color: "#28a745",
          fontWeight: "600",
          fontSize: "17px",
          marginBottom: "16px",
        }}
      >
        Rs. {price}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart();
        }}
        style={{
          padding: "10px 20px",
          backgroundColor: "#000",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          fontWeight: "600",
          fontSize: "15px",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#222")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#000")}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

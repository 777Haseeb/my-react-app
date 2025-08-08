import React from "react";
// components/CategoryCard.js
function CategoryCard({ name, image, onClick, isSelected }) {
  return (
    <div id="main-content"
      onClick={onClick}
      style={{
        margin: "8px",
        padding: "8px",
        border: isSelected ? "3px solid #007bff" : "1px solid #ccc",
        borderRadius: "10px",
        width: "160px",
        height: "100px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.01)",
        transition: "transform 0.2s",
        transform: isSelected ? "scale(1.05)" : "scale(1)",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "120px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h3 style={{ marginTop: "10px" }}>{name}</h3>
    </div>
  );
}

export default CategoryCard;
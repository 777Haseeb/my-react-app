// src/components/Header.js

import React from "react";

function Header({ title, tagline, cartCount, onCartClick }) {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo & Tagline */}
        <div style={styles.left}>
          <h1 style={styles.logo}>{title}</h1>
          <p style={styles.tagline}>{tagline}</p>
        </div>

        {/* Search bar */}
        <div style={styles.center}>
          <input
            type="text"
            placeholder="Search for products..."
            style={styles.searchInput}
          />
          <button style={styles.searchBtn}>🔍</button>
        </div>

        {/* Cart + Login */}
        <div style={styles.right}>
          <button onClick={onCartClick} style={styles.iconBtn}>
            🛒
            {cartCount > 0 && (
              <span style={styles.cartBadge}>{cartCount}</span>
            )}
          </button>
          <button style={styles.iconBtn}>👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;

const styles = {
  header: {
    backgroundColor: "#111",
    padding: "10px 0",
    position: "sticky",
    top: 0,
    zIndex: 1002,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
  },
  container: {
    maxWidth: "1400px", // ✅ Wider than before
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  left: {
    flex: "1",
    minWidth: "150px",
  },
  logo: {
    margin: "0",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#00e0ff", // Neon accent
  },
  tagline: {
    margin: "0",
    fontSize: "12px",
    color: "#aaa",
  },
  center: {
    flex: "2",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    minWidth: "300px",
  },
  searchInput: {
    padding: "10px 16px",
    width: "100%",
    maxWidth: "500px",
    borderRadius: "30px",
    border: "1px solid #555",
    backgroundColor: "#222",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.3s",
  },
  searchBtn: {
    padding: "10px 16px",
    backgroundColor: "#00e0ff",
    border: "none",
    borderRadius: "30px",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  right: {
    flex: "1",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "10px",
    minWidth: "150px",
  },
  iconBtn: {
    position: "relative",
    backgroundColor: "#1f1f1f",
    color: "#00e0ff",
    border: "1px solid #00e0ff",
    padding: "10px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "18px",
    transition: "transform 0.2s ease",
  },
  cartBadge: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
  },
};
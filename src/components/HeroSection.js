import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const HeroSection = ({ showHero, setShowHero }) => {
  const handleShopNow = () => {
    setShowHero(false); // Triggers animation to hide
  };

  return (
    <AnimatePresence>
      {showHero && (
        <motion.div
          initial={{ opacity: -50, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 1 }}
          style={styles.heroContainer}
        >
          <motion.h1
            initial={{ x: 0 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 1 }}
            style={styles.title}
          >
            Welcome to Our Store
          </motion.h1>

          <motion.p
            initial={{ x: 0 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 1 }}
            style={styles.subtitle}
          >
            Shop the latest trends in streetwear fashion.
          </motion.p>

          <button onClick={handleShopNow} style={styles.button}>
            Shop Now
          </button>
          
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ✅ Custom styles applied inline via style={}
const styles = {
  heroContainer: {
    position: "relative",
    textAlign: "center",
    padding: "60px 20px",
    background: "repeating-linear-gradient(120deg,  #1f1f1f 20px, #3c3c3c 60px, #252542 80px)",
    color: "#00e6ff",
    borderRadius: "12x",
    margin: "15px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
    overflow: "hidden",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#ccc",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#00e6ff",
    color: "#000",
    padding: "10px 20px",
    border: "none",
    borderRadius: "25px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default HeroSection;
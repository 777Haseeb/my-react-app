import { useState } from "react";
import {BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductDetailPage from './ProductDetailPage';
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import products from "./data/products";
import CategoryCard from "./components/CategoryCard";
import HeroSection from "./components/HeroSection";



function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [checkoutStarted, setCheckoutStarted] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showHero, setShowHero] = useState(true);
  //const [selectedProduct, setSelectedProduct] = useState(null);



  
const handleIncreaseQuantity = (productId) => {
  const updatedCart = cartItems.map(item => {
    if (item.id === productId) {
      return { ...item, quantity: item.quantity + 1 };
    }
    return item;
  });

  const increasedItem = cartItems.find(item => item.id === productId);
  if (increasedItem) {
    setCartCount(cartCount + 1);
    setTotalPrice(prev => prev + Number(increasedItem.price));
  };

  setCartItems(updatedCart);
};

  const handleAddToCart = (product) => {
    const existingIndex = cartItems.findIndex
    (item => item.id === product.id);

      if (existingIndex !== -1) {
        const updatedCart = [...cartItems];
        updatedCart[existingIndex].quantity += 1;
        setCartItems(updatedCart);
      } else{
       setCartItems([...cartItems, {...product, quantity: 1}]);
      }
    setCartCount(cartCount + 1);
    setTotalPrice(prev => prev + Number(product.price));
    console.log("Cart Items:", cartItems);
  };
  
  const handleRemoveFromCart = (productId) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === productId) {
        return {...item, quantity: item.quantity -1};
      }
      return item;
    }).filter(item => item.quantity >0);

    const removedItem = cartItems.find(item => item.id === productId);
    if (removedItem) {
      setCartCount(cartCount - 1);
    setTotalPrice(prev => prev - Number(removedItem.price));
    }
    setCartItems(updatedCart);
  }; 

  const handleCartClick = () => {
    setShowCart(!showCart);
  };

const filteredProducts = products.filter((p) => {
  if (searchTerm) {
    return p.name.toLowerCase().includes(searchTerm);
  } else if (selectedCategory) {
    return p.category === selectedCategory;
  }
  return true;
});
  const categories = [
    {
      name: "Clothing",
      image: "https://via.placeholder.com/200x120?text=clothing",
    },
    {
      name: "Footwear",
      image: "https://via.placeholder.com/200x120?text=Footwear",
    },
    {
      name: "Accessories",
      image: "https://via.placeholder.com/200x120?text=Accessories",
    },
  ]

  const handleSearch =  (term) => {
    setSearchTerm(term.toLowerCase());
  }

  return (


    
    <div>
      {orderConfirmed && (
        <div style= {{
          backgroundColor: "#d4edda",
          color: "#155724",
          padding: "12px 20px",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "16px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}> Your Order has been placed successfully!
        </div>
      )}
      <Header
       title="RAIZAN VAULT"
       tagline= "Best Products at best prices!"
       cartCount={cartCount}
       onCartClick={handleCartClick}
       onSearch={handleSearch} 
      />
    <HeroSection showHero={showHero}
    setShowHero={setShowHero} />  
      <div
  style={{
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px",
    padding: "0 20px",
  }}
>
  {categories.map((cat, index) => (
    <CategoryCard
      key={index}
      name={cat.name}
      image={cat.image}
      onClick={() => {
        setSelectedCategory(cat.name);
        setSearchTerm("");
      }}
      isSelected={selectedCategory === cat.name}
    />
  ))}
</div>
     <h2 style={{ textAlign: "center", margin: "20px 0" }}>
  {selectedCategory ? `${selectedCategory} Products` : "All Products"}
</h2>
   
    {selectedCategory && (
  <div style={{ textAlign: "center", margin: "10px" }}>
    <button
      onClick={() => setSelectedCategory(null)}
      style={{
        padding: "8px 16px",
        backgroundColor: "#ddd",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      ⬅ Back to All Categories
    </button>
  </div>
)}
  
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {filteredProducts.map((item, index) => (
          <ProductCard
            key={index}
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            onAddToCart={() => handleAddToCart(item)}
          />
        ))}
      </div>
      
      {showCart && (
        <>
        <div style={styles.overlay}
        onClick={handleCartClick}></div>
      <div style={styles.cartDrawer}>
      <h2 style={{ textAlign: "center" }}>Cart Items</h2>
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>🛒 Your cart is empty.</p>
      ) : (
        <>
      <p style={{ textAlign: "center" }}>Total Price: ${totalPrice}</p>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {cartItems.map((item, index) => 
        (
          <li key={item.id} style={{ marginBottom: "10px" }}>
  {item.name} - ${item.price} x {item.quantity}
  <div style={{ display: "inline-block", marginLeft: "10px" }}>
    <button
      onClick={() => handleIncreaseQuantity(item.id)}
      style={{
        padding: "4px 8px",
        marginRight: "5px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        cursor: "pointer",
      }}
    >
      +
    </button>
    <button
      onClick={() => handleRemoveFromCart(item.id)}
      style={{
        padding: "4px 8px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        cursor: "pointer",
        backgroundColor: "#ff4d4f",
        color: "white",
      }}
    >
      -
    </button>
  </div>
</li>
        ))}
      </ul>
      <button
         onClick={() =>
         setCheckoutStarted(true)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          width: "100%",
        }}
        >
          Proceed to Checkout
      </button>
      </>
      )}
      </div>
      </>
      )}
      {checkoutStarted && (
        <>
        <div style={styles.checkoutOverlay}
        onClick={() =>
         setCheckoutStarted(false)}
        ></div>
        <div style={styles.checkoutModel}>
          <h2>Checkout Summary</h2>
          <p>Total Items: {cartItems.length}</p>
          <p>Total Price: ${totalPrice.toFixed(2)}</p>
          <button
          onClick={() => {
            setCartItems([]);
            setCartCount(0);
            setTotalPrice(0);
            setCheckoutStarted(false);
            setShowCart(false);
            setOrderConfirmed(true);
            setTimeout(() => {
              alert("✅ Order Confirmed!");
              setOrderConfirmed(false);
            }, 3000); 
          }}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          >
            Confirm Order
          </button>
          </div>
          </>
      )}

       
      <Footer />  
    </div>
  );
}
export default App;
const styles = {
  banner: {
  width: "100%",
  marginTop: "10px",
  display: "flex",
  justifyContent: "center",
},


categorySection: {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "12px",
  padding: "20px",
},
  cartDrawer: {
    position: "fixed",
    top: "80px",
    right: "0",
    width: "320px",
    height: "calc(100vh - 80px)",
    backgroundColor: "#ffffff",
    borderLeft: "1px solid #ccc",
    padding: "20px",
    overflowY: "auto",
    boxShadow: "-2px 0 10px rgba(0, 0, 0, 0.2)",
    zIndex: 1000,
    borderTopLeftRadius: "12px",
    borderBottomLeftRadius: "12px",
  },
    checkoutOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 1000,
  },
   checkoutModel: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
    zIndex: 1001,
    width: "90%",
    maxWidth: "400px",
    textAlign: "center",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    zIndex: 999,
  },
};
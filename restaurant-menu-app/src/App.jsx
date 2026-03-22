import React, { useState, useEffect } from "react";
import Header from "./components/Header/Header.jsx";
import FilterBar from "./components/FilterBar/FilterBar.jsx";
import MenuCategory from "./components/MenuCategory/MenuCategory.jsx";
import Footer from "./components/Footer/Footer.jsx";
import CartSidebar from "./components/Cart/CartSidebar.jsx";
import OrderOptions from "./components/Checkout/OrderOptions.jsx";
import OrderReview from "./components/Checkout/OrderReview.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import menuData from "./data/menuData.js";
import "./App.css";

function AppInner() {
  const [theme, setTheme] = useState("dark");
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  const counts = {
    all: menuData.reduce((acc, cat) => acc + cat.items.length, 0),
    veg: menuData.reduce((acc, cat) => acc + cat.items.filter(i => i.type === "veg").length, 0),
    nonveg: menuData.reduce((acc, cat) => acc + cat.items.filter(i => i.type === "nonveg").length, 0),
  };

  return (
    <div className="app">
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="main-content">
        <FilterBar activeFilter={activeFilter} setActiveFilter={setActiveFilter} counts={counts} />
        <div className="categories-container">
          {menuData.map((cat, i) => (
            <div key={cat.id} style={{ animationDelay: `${i * 0.08}s` }}>
              <MenuCategory category={cat} activeFilter={activeFilter} />
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {/* Cart & Checkout Flow */}
      <CartSidebar />
      <OrderOptions />
      <OrderReview />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}

export default App;
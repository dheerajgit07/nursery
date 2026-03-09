import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// Components
import Navbar from "./Components/Common/Navbar";
import TopBar from "./Components/Common/Topbar";

// Pages
import Home from "./pages/Home";
import Reward from "./pages/Reward";
import Support from "./pages/Sport"; 
import Login from "./pages/Login";
import Offers from "./pages/Offers";
import Cart from "./pages/Cart";
import Gardining from "./pages/Gardining";
import Plant from "./pages/Plant";
import Seed from "./pages/Seed";
import Planter from "./pages/Planters";
import Soil from "./pages/Soil";
import Gifting from "./pages/Gift";
import AdminDashboard from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Bulb from "./pages/Bulb";
import Pebbles from "./pages/Pebbles";
import Asso from "./pages/Asso";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const LayoutWrapper = ({ children, cartItems }) => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin") || location.pathname === "/admin-login";

  return (
    <>
      {!isAdminPage && <TopBar />}
      {!isAdminPage && <Navbar cartItems={cartItems} />}
      <div className="main-content">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </div>
    </>
  );
};

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("nurseryCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(
    () => localStorage.getItem("isAdminLoggedIn") === "true"
  );

  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem("nurseryInventory");
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Snake Plant", price: 499, stock: 15, category: "Indoor", image: "https://images.unsplash.com/photo-1585336139118-b31920ad0d1c?w=500" }
    ];
  });

  useEffect(() => {
    localStorage.setItem("nurseryInventory", JSON.stringify(inventory));
    localStorage.setItem("nurseryCart", JSON.stringify(cartItems));
  }, [inventory, cartItems]);

  // FIXED: Improved addToCart to handle both 'id' and 'cartId' consistently
  const addToCart = (product) => {
    setCartItems(prev => {
      const prodId = product.cartId || product.id;
      const existingItem = prev.find(item => (item.cartId || item.id) === prodId);
      
      if (existingItem) {
        return prev.map(item => 
          (item.cartId || item.id) === prodId 
            ? { ...item, qty: (item.qty || 1) + 1 } 
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <Router>
      <ScrollToTop />
      <LayoutWrapper cartItems={cartItems}>
        <Routes>
          <Route path="/" element={<PageTransition><Home addToCart={addToCart} /></PageTransition>} />
          
          {/* FIXED: Added addToCart prop here! This was missing */}
          <Route path="/cart" element={<PageTransition><Cart cartItems={cartItems} setCartItems={setCartItems} addToCart={addToCart} /></PageTransition>} />
          
          <Route path="/offers" element={<PageTransition><Offers inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/rewards" element={<PageTransition><Reward addToCart={addToCart} /></PageTransition>} />
          <Route path="/help" element={<PageTransition><Support /></PageTransition>} />
          <Route path="/orders" element={<PageTransition><Login /></PageTransition>} />
          
          <Route path="/gardening" element={<PageTransition><Gardining addToCart={addToCart} /></PageTransition>} />
          <Route path="/plants" element={<PageTransition><Plant addToCart={addToCart} /></PageTransition>} />
          <Route path="/seeds" element={<PageTransition><Seed addToCart={addToCart} /></PageTransition>} />
          <Route path="/planters" element={<PageTransition><Planter addToCart={addToCart} /></PageTransition>} />
          <Route path="/gifts" element={<PageTransition><Gifting addToCart={addToCart} /></PageTransition>} />
          <Route path="/soil-fertilizer" element={<PageTransition><Soil addToCart={addToCart} /></PageTransition>} />
          
          <Route path="/bulbs" element={<PageTransition><Bulb addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />
          <Route path="/pebbles" element={<PageTransition><Pebbles addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />
          <Route path="/accessories" element={<PageTransition><Asso addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />

          <Route path="/admin-login" element={<AdminLogin setAuth={setIsAdminAuthenticated} />} />
          <Route
            path="/admin"
            element={
              isAdminAuthenticated ? (
                <PageTransition><AdminDashboard inventory={inventory} setInventory={setInventory} setAuth={setIsAdminAuthenticated} /></PageTransition>
              ) : (
                <Navigate to="/admin-login" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
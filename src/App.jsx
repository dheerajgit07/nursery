import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios"; 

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

// FIXED: Kyunki Pots.jsx file exist nahi karti, hum Planter component ko hi 
// Pots ke liye use karenge bina file import kiye.
const Pots = Planter; 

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

  // --- DATABASE STATE ---
  const [inventory, setInventory] = useState([]);

  // Fetch from MongoDB
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      console.log("DB Data:", res.data); 
      setInventory(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("nurseryCart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const prodId = product._id || product.id;
      const existingItem = prev.find(item => (item._id || item.id) === prodId);
      
      if (existingItem) {
        return prev.map(item => 
          (item._id || item.id) === prodId 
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
          <Route path="/" element={<PageTransition><Home inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/cart" element={<PageTransition><Cart cartItems={cartItems} setCartItems={setCartItems} addToCart={addToCart} /></PageTransition>} />
          <Route path="/offers" element={<PageTransition><Offers inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/plants" element={<PageTransition><Plant inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/gardening" element={<PageTransition><Gardining inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/seeds" element={<PageTransition><Seed inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/planters" element={<PageTransition><Planter inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          <Route path="/soil-fertilizer" element={<PageTransition><Soil inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          
          {/* Ye ab crash nahi hoga kyunki Pots upar define kar diya hai */}
          <Route path="/pots" element={<PageTransition><Pots inventory={inventory} addToCart={addToCart} /></PageTransition>} />
          
          <Route path="/bulbs" element={<PageTransition><Bulb inventory={inventory} addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />
          <Route path="/pebbles" element={<PageTransition><Pebbles inventory={inventory} addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />
          <Route path="/accessories" element={<PageTransition><Asso inventory={inventory} addToCart={addToCart} cartItems={cartItems} setCartItems={setCartItems} /></PageTransition>} />
          
          <Route path="/rewards" element={<PageTransition><Reward addToCart={addToCart} /></PageTransition>} />
          <Route path="/help" element={<PageTransition><Support /></PageTransition>} />
          <Route path="/orders" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/gifts" element={<PageTransition><Gifting addToCart={addToCart} /></PageTransition>} />

          <Route path="/admin-login" element={<AdminLogin setAuth={setIsAdminAuthenticated} />} />
          <Route
            path="/admin"
            element={
              isAdminAuthenticated ? (
                <PageTransition>
                  <AdminDashboard 
                    inventory={inventory} 
                    setInventory={setInventory} 
                    setAuth={setIsAdminAuthenticated} 
                  />
                </PageTransition>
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
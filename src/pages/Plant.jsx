import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// FIXED: inventory prop yahan add kiya hai
const Plant = ({ inventory = [], addToCart }) => {
  // --- States ---
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [sortBy, setSortBy] = useState("Featured");
  const [notification, setNotification] = useState(null); 
  
  const simillarContainerRef = useRef(null);
  const cardsPerPage = 12;

  // --- 1. Data Logic (Modified to Merge Admin Data) ---
  const allProducts = useMemo(() => {
    const names = ["Snake Plant", "Aloe Vera", "Peace Lily", "Monstera", "Spider Plant", "Jade", "Bonsai", "Fern", "Calathea", "Pothos"];
    const types = ["Indoor", "Outdoor", "Succulent", "Air Purifier"];
    
    // Static Fake Data
    const staticData = Array(120).fill(null).map((_, i) => {
      const price = 300 + (i * 12) % 2000;
      const plantImageIds = [608512, 707484, 1903965, 3153524, 796667, 4505171, 1022923, 1445416, 3099021, 1084188];
      const imgId = plantImageIds[i % plantImageIds.length];

      return {
        id: 200 + i,
        name: `${names[i % names.length]} Premium v${i+1}`,
        img: `https://images.pexels.com/photos/${imgId}/pexels-photo-${imgId}.jpeg?auto=compress&cs=tinysrgb&h=400`,
        price: price,
        oldPrice: price + 300,
        type: types[i % types.length],
        rating: (4 + (i % 10) * 0.1).toFixed(1),
        sold: 100 + (i * 5) % 500,
        discount: "25% OFF"
      };
    });

    // Admin Data Mapping (New Addition)
    const adminData = inventory.map(item => ({
      ...item,
      // Mapping your Admin fields to match Plant.jsx UI fields
      id: item.id || Date.now() + Math.random(),
      img: item.image || item.img || 'https://images.pexels.com/photos/3096024/pexels-photo-3096024.jpeg',
      type: item.category || "Indoor",
      oldPrice: item.oldPrice || (item.price + 300),
      rating: item.rating || "5.0",
      discount: "NEW"
    }));

    // Merge: Admin data pehle dikhega
    return [...adminData, ...staticData];
  }, [inventory]); // Dependency updated

  // --- 2. Filtering & Sorting ---
  const filteredProducts = useMemo(() => {
    let result = allProducts.filter(p => {
      const catMatch = selectedCategories.length === 0 || selectedCategories.includes(p.type);
      const priceMatch = selectedPrices.length === 0 || (
        (selectedPrices.includes("Under ₹500") && p.price < 500) ||
        (selectedPrices.includes("₹500 - ₹1000") && p.price >= 500 && p.price <= 1000) ||
        (selectedPrices.includes("Above ₹1000") && p.price > 1000)
      );
      return catMatch && priceMatch;
    });

    if (sortBy === "Price: Low to High") result.sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High to Low") result.sort((a, b) => b.price - a.price);
    if (sortBy === "Rating") result.sort((a, b) => b.rating - a.rating);
    
    return result;
  }, [allProducts, selectedCategories, selectedPrices, sortBy]);

  const currentItems = filteredProducts.slice((currentPage - 1) * cardsPerPage, currentPage * cardsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / cardsPerPage);

  // --- 3. Modern Add to Cart Handler ---
  const handleAddToCart = (product) => {
    if (typeof addToCart === "function") {
      addToCart(product);
      setNotification(`${product.name} added to cart!`);
      setTimeout(() => setNotification(null), 3000); 
    } else {
      console.error("addToCart function missing!");
    }
  };

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCheckboxChange = (list, setList, val) => {
    setList(prev => prev.includes(val) ? prev.filter(i => i !== val) : [...prev, val]);
    setCurrentPage(1); 
  };

  return (
    <div className="bg-white min-h-screen text-gray-800 font-sans selection:bg-green-100 relative mt-26">
      
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="fixed top-6 right-6 z-[999] bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10 backdrop-blur-md"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-check text-sm"></i>
            </div>
            <div>
              <p className="text-sm font-bold">{notification}</p>
              <p className="text-[10px] text-gray-400">Successfully added to your basket</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button 
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 bg-green-600 text-white w-14 h-14 rounded-full shadow-2xl flex flex-col items-center justify-center hover:bg-green-700 hover:-translate-y-1 transition-all active:scale-95"
          >
            <i className="fa-solid fa-angle-up text-xl"></i>
            <span className="text-[10px] font-bold uppercase">Top</span>
          </motion.button>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <a href="/" className="hover:text-green-600">Home</a>
          <i className="fa-solid fa-angle-right text-[10px]"></i>
          <p className="font-medium text-gray-900">Plants</p>
        </div>

        <h2 className="text-4xl font-black text-green-700 mb-2 tracking-tight">Plants</h2>
        <p className="text-gray-500 mb-10 font-medium">Showing {filteredProducts.length} premium varieties</p>

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-64 space-y-8 bg-gray-50/50 p-6 rounded-[2rem] h-fit sticky top-6 border border-gray-100">
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-4">Categories</h4>
              {["Indoor", "Outdoor", "Succulent", "Air Purifier"].map(cat => (
                <label key={cat} className="flex items-center gap-3 mb-3 cursor-pointer group">
                  <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => handleCheckboxChange(selectedCategories, setSelectedCategories, cat)} className="w-5 h-5 accent-green-600 rounded-lg cursor-pointer" />
                  <span className="text-sm font-bold text-gray-600 group-hover:text-green-600 transition-colors">{cat}</span>
                </label>
              ))}
            </div>

            <div>
              <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-4">Price Range</h4>
              {["Under ₹500", "₹500 - ₹1000", "Above ₹1000"].map(p => (
                <label key={p} className="flex items-center gap-3 mb-3 cursor-pointer group">
                  <input type="checkbox" checked={selectedPrices.includes(p)} onChange={() => handleCheckboxChange(selectedPrices, setSelectedPrices, p)} className="w-5 h-5 accent-green-600 rounded-lg cursor-pointer" />
                  <span className="text-sm font-bold text-gray-600 group-hover:text-green-600 transition-colors">{p}</span>
                </label>
              ))}
            </div>

            <div>
              <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-4">Sort By</h4>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full bg-white border-2 border-gray-100 rounded-xl p-3 text-sm font-bold outline-none focus:border-green-500 transition-all cursor-pointer">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode='popLayout'>
                {currentItems.map((item) => (
                  <motion.div 
                    layout key={item.id} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group flex flex-col"
                  >
                    <div className="relative h-64 overflow-hidden bg-gray-100">
                      <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                      <div className="absolute top-5 left-5 bg-green-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg uppercase tracking-tighter">
                        {item.discount}
                      </div>
                    </div>
                    <div className="p-6 flex-grow">
                      <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-2">{item.type}</p>
                      <h3 className="font-black text-gray-800 text-lg mb-4 line-clamp-1">{item.name}</h3>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-black text-gray-900 tracking-tighter">₹{item.price}</span>
                        <span className="text-sm text-gray-400 line-through font-bold">₹{item.oldPrice}</span>
                      </div>
                    </div>
                    <div className="p-6 pt-0 flex items-center justify-between border-t border-gray-50 mt-4">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-black text-gray-400 uppercase">Rating</span>
                         <span className="text-xs font-black text-amber-500 flex items-center gap-1">
                           <i className="fa-solid fa-star"></i> {item.rating}
                         </span>
                      </div>
                      <button 
                        onClick={() => handleAddToCart(item)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black hover:bg-green-600 shadow-xl active:scale-90 transition-all uppercase tracking-widest"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Plant;
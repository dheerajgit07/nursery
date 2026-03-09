import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Search, Leaf, User, LayoutGrid, ChevronDown, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ cartItems = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [adminCreds, setAdminCreds] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== "") {
      console.log("Searching for:", searchQuery);
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminCreds.email && adminCreds.password) {
      setShowAdminModal(false);
      setAdminCreds({ email: "", password: "" });
      navigate("/admin");
    } else {
      alert("Please fill all fields");
    }
  };

  const navLinks = [
    { name: "Plants", path: "/plants" },
    { name: "Gardening", path: "/gardening" },
    { name: "Seeds", path: "/seeds" },
    { name: "Bulbs", path: "/bulbs" },
    { name: "Planters", path: "/planters" },
    { name: "Soil & Fertilizer", path: "/soil-fertilizer" },
    { name: "Pebbles", path: "/pebbles" },
    { name: "Accessories", path: "/accessories" },
    { name: "Gifts", path: "/gifts" },
  ];

  // Animation Variants for Shop Items
  const containerVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        staggerChildren: 0.05, 
        delayChildren: 0.1,
        type: "spring",
        stiffness: 100 
      }
    },
    exit: { opacity: 0, y: 10, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <>
      <nav className="fixed w-full z-50 lg:top-13 top-9"> 
        <div className="w-full bg-white/90 backdrop-blur-2xl border-b border-green-100 shadow-sm relative">
          <div className="max-w-[1920px] mx-auto px-4 lg:px-12 py-3 md:py-4 flex justify-between items-center gap-4">
            
            {/* Logo */}
            <div className="flex items-center space-x-4 md:space-x-8 shrink-0">
              <div onClick={() => navigate("/")} className="flex items-center space-x-2 group cursor-pointer">
                <div className="p-1.5 bg-green-600 rounded-lg text-white group-hover:rotate-12 transition-transform">
                  <Leaf size={18} />
                </div>
                <h1 className="text-sm md:text-lg font-black tracking-tighter text-gray-900 uppercase italic">
                  Green<span className="text-green-600 not-italic">Nursery</span>
                </h1>
              </div>

              {/* MODERN ANIMATED SHOP DROPDOWN */}
              <div 
                className="hidden xl:block relative py-2"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-700 hover:text-green-600 transition-colors">
                  <LayoutGrid size={16} />
                  <span>Shop</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute top-full left-0 w-[500px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2rem] border border-green-50 p-6 mt-1 overflow-hidden"
                    >
                      {/* Background Decoration */}
                      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-green-50 rounded-full blur-3xl opacity-50" />
                      
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 relative z-10">
                        {navLinks.map((link) => (
                          <motion.div key={link.name} variants={itemVariants}>
                            <Link 
                              to={link.path} 
                              className="group flex items-center justify-between px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-gray-500 hover:bg-green-600 hover:text-white rounded-xl transition-all duration-300"
                            >
                              <span>{link.name}</span>
                              <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center px-4">
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Premium Collection</span>
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          <div className="w-1.5 h-1.5 rounded-full bg-green-200" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                <input 
                  type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={handleSearch}
                  placeholder="Search plants..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-12 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-green-100 transition-all outline-none" 
                />
            </div>

            {/* Right Tools */}
            <div className="flex items-center space-x-2 md:space-x-6">
              <button onClick={() => setShowAdminModal(true)} className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                  <User size={20} />
              </button>

              <Link to="/cart" className="relative">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gray-900 hover:bg-green-600 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-bold text-[10px] uppercase tracking-widest transition-all shadow-md"
                >
                  <ShoppingCart size={16} />
                  <span className="bg-green-500 text-white h-4 w-4 md:h-5 md:w-5 rounded-full flex items-center justify-center text-[9px]">
                    {cartItems.length}
                  </span>
                </motion.div>
              </Link>

              <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden p-2 text-gray-900 bg-gray-100 rounded-lg">
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu (Ispe bhi staggered animation add kiya hai) */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm xl:hidden" />
              <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring', damping:25}} className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-[60] shadow-2xl xl:hidden flex flex-col">
                <div className="p-6 border-b flex justify-between items-center">
                   <h2 className="font-black uppercase tracking-tighter italic">Menu</h2>
                   <button onClick={() => setIsOpen(false)} className="p-2 bg-gray-100 rounded-full"><X size={20}/></button>
                </div>
                
                <div className="p-6 md:hidden">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search..." className="w-full bg-gray-100 rounded-xl py-3 pl-10 pr-4 text-sm outline-none" onKeyDown={handleSearch} />
                  </div>
                </div>

                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex-1 overflow-y-auto p-6 space-y-1"
                >
                   {navLinks.map((link) => (
                     <motion.div key={link.name} variants={itemVariants}>
                       <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="flex items-center justify-between p-4 rounded-xl hover:bg-green-50 group">
                          <span className="font-bold text-gray-600 group-hover:text-green-700 uppercase text-xs tracking-widest">{link.name}</span>
                          <ArrowRight size={14} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                       </Link>
                     </motion.div>
                   ))}
                </motion.div>

                <div className="p-6 border-t bg-gray-50 text-center">
                   <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Green Nursery Hub</p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Admin Modal code remains exactly same as per your request... */}
      {showAdminModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={() => setShowAdminModal(false)}></div>
          <motion.form 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onSubmit={handleLogin} 
            className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-green-600 p-8 text-center text-white relative">
              <button type="button" onClick={() => setShowAdminModal(false)} className="absolute top-4 right-4 hover:rotate-90 transition-transform"><X size={20} /></button>
              <div className="inline-flex p-3 bg-white/20 rounded-2xl mb-4 text-white"><Leaf size={32} /></div>
              <h2 className="text-2xl font-black uppercase tracking-widest">Admin Access</h2>
            </div>
            <div className="p-8 space-y-4">
              <input required type="email" value={adminCreds.email} onChange={(e) => setAdminCreds({...adminCreds, email: e.target.value})} className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-sm outline-none focus:bg-white" placeholder="Email Address" />
              <input required type="password" value={adminCreds.password} onChange={(e) => setAdminCreds({...adminCreds, password: e.target.value})} className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-sm outline-none focus:bg-white" placeholder="Password" />
              <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-green-600 transition-colors">Login to Dashboard</button>
            </div>
          </motion.form>
        </div>
      )}
    </>
  );
};

export default Navbar;
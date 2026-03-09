import React, { useState, useEffect } from 'react';
import { Leaf, ShoppingCart, CheckCircle, X, Zap, Award, ShieldCheck, Truck } from "lucide-react";
import Footer from './Footer';

const Offers = ({ addToCart }) => { 
  const [toast, setToast] = useState({ show: false, message: "" });

  const specialDeals = [
    { id: 101, name: "Potting Soil Mix - 5 kg", original: 499, current: 329, discount: "34%", sold: "1123+", reviews: 235, image: "https://images.unsplash.com/photo-1585336139118-b31920ad0d1c?auto=format&fit=crop&q=80&w=500" },
    { id: 102, name: "2 Bonsai Grafted Adeniums", original: 998, current: 759, discount: "24%", sold: "400+", reviews: 244, image: "https://images.unsplash.com/photo-1512428813833-df4dc23759e9?auto=format&fit=crop&q=80&w=500" },
    { id: 103, name: "Strawberry Saplings (6 Pack)", original: 1592, current: 399, discount: "75%", sold: "93+", reviews: 89, image: "https://images.unsplash.com/photo-1464960350424-11603530f812?auto=format&fit=crop&q=80&w=500" },
    { id: 104, name: "Snake Plant - NASA Approved", original: 599, current: 249, discount: "58%", sold: "2100+", reviews: 512, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&q=80&w=500" },
    { id: 105, name: "Fiddle Leaf Fig (Large)", original: 2499, current: 1299, discount: "48%", sold: "150+", reviews: 76, image: "https://images.unsplash.com/photo-1597055181300-e3633a207519?auto=format&fit=crop&q=80&w=500" },
    { id: 106, name: "Golden Pothos in Ceramic Pot", original: 799, current: 449, discount: "43%", sold: "890+", reviews: 320, image: "https://images.unsplash.com/photo-1596439678480-27a410003b0c?auto=format&fit=crop&q=80&w=500" },
    { id: 107, name: "Peace Lily - White Bloom", original: 450, current: 199, discount: "55%", sold: "600+", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=500" },
    { id: 108, name: "Monstera Deliciosa (Cheese Plant)", original: 1200, current: 699, discount: "42%", sold: "120+", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=500" },
    { id: 109, name: "Lucky Bamboo (3 Layer)", original: 399, current: 149, discount: "60%", sold: "3400+", image: "https://images.unsplash.com/photo-1589307004173-090965377ea1?auto=format&fit=crop&q=80&w=500" },
  ];

  const plantFood = [
    { id: 201, name: "Vermicompost & Neem Cake Pack", original: 229, current: 195, discount: "15%", sold: "345+" },
    { id: 202, name: "Jeevamrut & Neem Raksha Combo", original: 534, current: 329, discount: "38%", sold: "150+" },
    { id: 203, name: "Soil Additives (Pack of 4)", original: 601, current: 459, discount: "24%", sold: "65+" },
    { id: 204, name: "Epsom Salt - Pure Magnesium", original: 150, current: 99, discount: "34%", sold: "800+" },
  ];

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ show: false, message: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleAddToCart = (item) => {
    if (addToCart) {
        addToCart({
            ...item,
            price: Number(item.current),
            current: Number(item.current),
            image: item.image || "https://images.unsplash.com/photo-1585336139118-b31920ad0d1c?w=500",
            qty: 1
        });
        setToast({ show: true, message: `${item.name} added successfully!` });
    }
  };

  return (
    <div className="relative bg-gray-50 min-h-screen p-4 md:p-8 font-sans mt-24 lg:mt-28">
      
      {/* --- CUSTOM UI POPUP (TOAST) --- */}
      <div className={`fixed bottom-10 right-10 z-[100] transform transition-all duration-500 ease-out ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className="bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center space-x-4 min-w-[300px]">
          <div className="bg-green-500 p-2 rounded-full">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] uppercase font-black tracking-widest text-gray-400">Notification</p>
            <p className="text-sm font-bold">{toast.message}</p>
          </div>
          <button onClick={() => setToast({ show: false, message: "" })} className="text-gray-500 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Trust Badges Section - Added for Life */}
      <div className="max-w-7xl mx-auto mb-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
            { icon: <Truck size={20}/>, title: "Fast Delivery", sub: "Safely Packed" },
            { icon: <ShieldCheck size={20}/>, title: "Healthy Plants", sub: "Guaranteed" },
            { icon: <Award size={20}/>, title: "Premium Quality", sub: "Nursery Choice" },
            { icon: <Zap size={20}/>, title: "Instant Support", sub: "24/7 Experts" },
        ].map((badge, i) => (
            <div key={i} className="flex items-center space-x-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-green-600 bg-green-50 p-2 rounded-xl">{badge.icon}</div>
                <div>
                    <p className="text-xs font-black text-gray-800 uppercase">{badge.title}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{badge.sub}</p>
                </div>
            </div>
        ))}
      </div>

      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-green-900 uppercase tracking-tight">
          Special <span className="text-orange-600">Offers</span>
        </h1>
        <p className="text-gray-500 mt-3 font-medium italic">Handpicked deals specifically for your garden</p>
        <div className="h-1 w-20 bg-green-600 mx-auto mt-4 rounded-full"></div>
      </header>

      {/* Flash Deals Section */}
      <section className="mb-20 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-800 uppercase tracking-wider">⚡ Trending Deals</h2>
            <div className="hidden md:flex gap-2">
                <span className="h-2 w-8 bg-green-600 rounded-full"></span>
                <span className="h-2 w-2 bg-gray-200 rounded-full"></span>
                <span className="h-2 w-2 bg-gray-200 rounded-full"></span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {specialDeals.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 relative">
              <div className="absolute top-4 left-4 z-10 bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest">
                {item.discount} OFF
              </div>
              <div className="h-64 w-full overflow-hidden bg-gray-100">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-gray-800 mb-2 leading-tight min-h-[3rem] group-hover:text-green-700 transition-colors">{item.name}</h3>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-black text-green-700">₹{item.current}</span>
                  <span className="text-gray-400 line-through text-sm font-bold">₹{item.original}</span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">🔥 {item.sold} Sold</p>
                    <button 
                      onClick={() => handleAddToCart(item)}
                      className="bg-gray-900 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl transition-all active:scale-95 shadow-md flex items-center space-x-2"
                    >
                        <ShoppingCart size={14}/>
                        <span>Add to Cart</span>
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Plant Food Section */}
      <section className="mb-20 max-w-7xl mx-auto">
        <h2 className="text-2xl font-black text-gray-800 mb-8 uppercase tracking-wider border-l-8 border-green-600 pl-4">Care & Nutrition Specials</h2>
        <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-sm bg-white">
          <table className="w-full text-left">
            <thead className="bg-gray-900 text-white uppercase text-[10px]">
              <tr>
                <th className="p-5 tracking-widest">Nutrient Name</th>
                <th className="p-5 tracking-widest">Price</th>
                <th className="p-5 tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {plantFood.map((food) => (
                <tr key={food.id} className="hover:bg-green-50/50 transition-colors">
                  <td className="p-5">
                    <p className="font-bold text-gray-700">{food.name}</p>
                    <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">{food.discount} SAVINGS</p>
                  </td>
                  <td className="p-5">
                    <div className="flex flex-col">
                        <span className="font-black text-green-700">₹{food.current}</span>
                        <span className="text-[10px] text-gray-400 line-through">₹{food.original}</span>
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <button 
                      onClick={() => handleAddToCart(food)}
                      className="bg-green-600/10 hover:bg-green-600 text-green-700 hover:text-white px-4 py-2 rounded-lg font-black text-[10px] uppercase transition-all active:scale-90"
                    >
                      Quick Add +
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mini Footer - Added for completion */}
      <footer className="max-w-7xl mx-auto py-12 border-t border-gray-200 text-center">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em]">Organic • Sustainable • Local</p>
      </footer>
    <Footer />
    </div>
  );
};

export default Offers;
import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, Flame, Plus, Trash2, Minus, X, Send, Leaf, Star, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
// --- NAYA ADD KIYA (Step 1) ---
import CheckoutModal from '../Components/Cart/CheckoutModal';

const RECOMMENDED_PRODUCTS = [
  { id: 1, name: "Vermicompost Organic", price: 179, originalPrice: 200, discount: "11%", sold: "1088+", rating: 4.8, sizes: ["4", "6", "8", "10"], desc: "Pure organic vermicompost for explosive plant growth." },
  { id: 2, name: "Premium Potting Soil", price: 329, originalPrice: 499, discount: "34%", sold: "1123+", rating: 4.9, sizes: ["10", "12", "14"], desc: "Enriched with microbes and essential minerals." },
  { id: 3, name: "Jeevamrut Plant Tonic", price: 229, originalPrice: 284, discount: "19%", sold: "685+", rating: 4.7, sizes: ["Small", "Pro"], desc: "Traditional fermented liquid fertilizer." },
  { id: 4, name: "Plant O Boost Tablet", price: 239, originalPrice: 300, discount: "20%", sold: "303+", rating: 4.6, sizes: ["Mini", "Bulk"], desc: "Slow-release fertilizer tablets." },
  { id: 5, name: "Coco Peat Block", price: 379, originalPrice: 411, discount: "8%", sold: "358+", rating: 4.5, sizes: ["5", "8"], desc: "High water retention coconut husk block." },
  { id: 6, name: "Snake Plant (Indoors)", price: 499, originalPrice: 899, discount: "44%", sold: "240+", rating: 4.9, sizes: ["6", "12", "18"], desc: "The ultimate air-purifying plant for your bedroom." },
  { id: 7, name: "Jade Plant (Luck)", price: 299, originalPrice: 599, discount: "50%", sold: "520+", rating: 4.8, sizes: ["4", "6", "8"], desc: "A symbol of good luck and prosperity." },
  { id: 8, name: "Neem Oil Spray", price: 189, originalPrice: 250, discount: "24%", sold: "150+", rating: 4.4, sizes: ["Standard"], desc: "Natural pest control for a healthy garden." },
  { id: 9, name: "Peace Lily Purifier", price: 450, originalPrice: 750, discount: "40%", sold: "110+", rating: 4.7, sizes: ["8", "10", "12"], desc: "Beautiful white blooms that clean the air." },
  { id: 10, name: "Organic Bone Meal", price: 149, originalPrice: 199, discount: "25%", sold: "430+", rating: 4.3, sizes: ["Medium"], desc: "Phosphorus rich organic plant food." },
  { id: 11, name: "Money Plant Scindapsus", price: 199, originalPrice: 399, discount: "50%", sold: "900+", rating: 4.8, sizes: ["4", "6"], desc: "Easy to grow climber for indoor decor." },
  { id: 12, name: "Aloe Vera Medicinal", price: 159, originalPrice: 249, discount: "36%", sold: "600+", rating: 4.5, sizes: ["4", "8"], desc: "Medicinal succulent for skin and health." },
  { id: 13, name: "Perlite Aeration Mix", price: 120, originalPrice: 180, discount: "33%", sold: "210+", rating: 4.2, sizes: ["Small"], desc: "Improves soil drainage and aeration." },
  { id: 14, name: "Spider Plant Air-Purifier", price: 249, originalPrice: 499, discount: "50%", sold: "340+", rating: 4.6, sizes: ["6", "10"], desc: "Removes toxins from indoor environments." },
  { id: 15, name: "Epsom Salt (Magnesium)", price: 99, originalPrice: 150, discount: "34%", sold: "1200+", rating: 4.9, sizes: ["500g"], desc: "Boosts chlorophyll and plant greenness." },
];

const Cart = ({ cartItems, setCartItems, addToCart }) => {
  // --- NAYA ADD KIYA (Step 2) ---
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Clear Cart function (Order hone ke baad cart khali karne ke liye)
  const clearCart = () => setCartItems([]);

  const updateQty = (id, delta) => {
    setCartItems(prev => prev.map(item => 
      (item.cartId === id || item.id === id) 
        ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) } 
        : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => (item.cartId !== id && item.id !== id)));
  };

  const totalAmount = cartItems.reduce((acc, item) => {
    const p = Number(item.price || item.current || 0);
    return acc + (p * (item.qty || 1));
  }, 0);

  const handleAddFromRecommended = (prod) => {
    const formattedProduct = {
        ...prod,
        cartId: prod.id,
        selectedSize: prod.sizes ? prod.sizes[0] : "Standard",
        qty: 1
    };
    addToCart(formattedProduct);
  };

  return (
    <main className="min-h-screen bg-neutral-50 pt-32 pb-20 px-4 md:px-10 font-sans">
      {/* --- NAYA ADD KIYA (Step 3: Modal Component) --- */}
      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        cartItems={cartItems} 
        totalAmount={totalAmount} 
        clearCart={clearCart} 
      />

      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
                <span className="text-green-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Your Shopping Journey</span>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase italic">
                    Checkout <span className="text-green-600 not-italic">Cart</span>
                </h1>
            </div>
            <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <ShieldCheck className="text-green-500" size={20} />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">100% Secure Transaction</span>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-8 space-y-6">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-gray-200">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                    <ShoppingBag size={40} />
                </div>
                <h2 className="text-2xl font-black uppercase text-gray-400">Empty Selection</h2>
                <Link to="/reward" className="mt-8 inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-green-600 transition-all">
                    Explore Our Store <ArrowRight size={16}/>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const p = Number(item.price || item.current || 0);
                  const itemId = item.cartId || item.id;
                  return (
                    <div key={itemId} className="group bg-white p-5 md:p-7 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm border border-transparent hover:border-green-200 hover:shadow-xl transition-all duration-500">
                      <div className="flex items-center gap-6 w-full">
                        <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-500 overflow-hidden">
                           {item.image ? <img src={item.image} alt="" className="w-full h-full object-cover"/> : <Leaf size={32} />}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-black text-gray-900 leading-none mb-2">{item.name}</h4>
                          <div className="flex items-center gap-3">
                             <span className="bg-gray-100 px-3 py-1 rounded-full text-[9px] font-black uppercase text-gray-400 italic">Size: {item.selectedSize || 'STD'}</span>
                             <span className="text-green-600 font-bold text-xs">₹{p} / unit</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0">
                        <div className="flex items-center bg-gray-50 rounded-2xl p-1 border border-gray-100">
                           <button onClick={() => updateQty(itemId, -1)} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl text-gray-400 transition-all"><Minus size={16}/></button>
                           <span className="w-10 text-center font-black text-gray-900">{item.qty || 1}</span>
                           <button onClick={() => updateQty(itemId, 1)} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl text-gray-400 transition-all"><Plus size={16}/></button>
                        </div>
                        <p className="text-xl font-black text-gray-900 min-w-[100px] text-right">₹{p * (item.qty || 1)}</p>
                        <button onClick={() => removeItem(itemId)} className="w-12 h-12 flex items-center justify-center rounded-2xl text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all"><Trash2 size={20}/></button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-20">
                <div className="flex items-center gap-4 mb-10">
                    <h2 className="text-xl font-black uppercase italic tracking-widest text-gray-400">Essential <span className="text-gray-900 not-italic">Care</span></h2>
                    <div className="h-px flex-1 bg-gray-200"></div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {RECOMMENDED_PRODUCTS.map((prod) => (
                        <div key={prod.id} className="bg-white p-4 rounded-[2rem] border border-gray-100 hover:shadow-lg transition-all group">
                            <div className="aspect-square bg-neutral-100 rounded-2xl mb-4 flex items-center justify-center text-gray-300 group-hover:text-green-500 group-hover:scale-110 transition-all duration-500">
                                <Flame size={32}/>
                            </div>
                            <h5 className="font-bold text-gray-900 text-sm mb-1 truncate">{prod.name}</h5>
                            <div className="flex items-center justify-between mt-4">
                                <span className="font-black text-lg">₹{prod.price}</span>
                                <button 
                                  onClick={() => handleAddFromRecommended(prod)}
                                  className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-green-600 transition-all"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-gray-900 rounded-[3rem] p-8 md:p-10 text-white sticky top-32 shadow-2xl shadow-green-900/20">
                <h3 className="text-2xl font-black uppercase italic mb-8">Order <span className="text-green-500">Summary</span></h3>
                
                <div className="space-y-4 mb-10">
                    <div className="flex justify-between text-gray-400 text-sm font-bold uppercase">
                        <span>Subtotal</span>
                        <span className="text-white">₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 text-sm font-bold uppercase">
                        <span>Shipping</span>
                        <span className="text-green-500 uppercase tracking-widest text-[10px]">Free</span>
                    </div>
                    <div className="h-px bg-white/10 my-6"></div>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Total Payable</p>
                            <h4 className="text-5xl font-black italic text-green-400 leading-none">₹{totalAmount}</h4>
                        </div>
                    </div>
                </div>

                {/* --- MODIFIED BUTTON --- */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  disabled={cartItems.length === 0}
                  className="w-full bg-green-600 hover:bg-white hover:text-green-600 text-white py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] transition-all shadow-xl flex items-center justify-center gap-4 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Confirm Order <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>

                <div className="mt-8 flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                        <Star size={18} fill="currentColor"/>
                    </div>
                    <p className="text-[10px] font-bold text-gray-300 leading-tight uppercase tracking-widest">Add ₹500 more for a surprise free gift!</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Cart;
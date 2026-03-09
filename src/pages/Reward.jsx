import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Zap, Gift, Sparkles, Trophy, TrendingUp, ChevronRight, ChevronLeft } from "lucide-react";

// Components
import Navbar from '../Components/Common/Navbar';
import Footer from './Footer';

const ProductCard = ({ name, image, price, originalPrice, id, addToCart, setToast }) => {
    const navigate = useNavigate();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        const productObj = {
            id, cartId: id, name, price: Number(price), current: Number(price),
            image, qty: 1, selectedSize: "Standard"
        };

        if (addToCart) {
            addToCart(productObj);
            setToast({ show: true, message: `${name} added!` });
            setTimeout(() => navigate('/cart'), 1200);
        }
    };

    return (
        <div className="group relative bg-white border border-gray-100 rounded-[2.5rem] p-5 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 min-w-[280px] md:min-w-[320px] snap-center">
            <div className="absolute top-4 left-4 z-20 bg-orange-500 text-white text-[9px] font-black px-3 py-1 rounded-full shadow-lg italic tracking-tighter">
                HOT REDEMPTION
            </div>
            <div className="relative aspect-square mb-5 overflow-hidden rounded-[2rem] bg-gray-50">
                <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="space-y-3">
                <h3 className="text-gray-800 font-black text-sm uppercase tracking-tight line-clamp-1">{name}</h3>
                <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-green-600">₹{price}</span>
                        <span className="text-gray-400 text-xs line-through">₹{originalPrice}</span>
                    </div>
                    <div className="bg-green-50 text-green-600 p-2 rounded-xl">
                        <Gift size={14} />
                    </div>
                </div>
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest ${
                        isAdding ? "bg-emerald-500 text-white" : "bg-slate-900 text-white hover:bg-green-600 active:scale-95"
                    }`}
                >
                    <span>{isAdding ? "Processing..." : "Claim with Seeds"}</span>
                    <Zap size={14} className={isAdding ? "animate-bounce" : ""} />
                </button>
            </div>
        </div>
    );
};

const Reward = ({ addToCart }) => {
    const scrollRef = useRef(null);
    const [toast, setToast] = useState({ show: false, message: "" });
    const [count, setCount] = useState(0);
    const targetSeeds = 1240;
    const nextLevelTarget = 2000;

    // Scroll Logic
    const scroll = (direction) => {
        const { current } = scrollRef;
        const scrollAmount = 350;
        if (direction === 'left') current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        else current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    // Seed Animation
    useEffect(() => {
        let start = 0;
        const duration = 1500;
        const increment = targetSeeds / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= targetSeeds) {
                setCount(targetSeeds);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, []);

    const products = [
        { id: 101, name: "Top 4 Die Hard Succulents Pack", image: "//nurserylive.com/cdn/shop/products/nurserylive-g-top-4-die-hard-succulents-pack-980804_512x512.jpg", price: 559, originalPrice: 1014 },
        { id: 102, name: "Mini Succulent Garden Pack", image: "//nurserylive.com/cdn/shop/products/set-of-12-succulents-626743_512x512.jpg", price: 499, originalPrice: 829 },
        { id: 104, name: "Jade Plant - Elephant Bush", image: "//nurserylive.com/cdn/shop/products/nurserylive-jade-plant-elephant-bush-succulent-plant-16968840822924_512x512.jpg", price: 299, originalPrice: 499 },
        { id: 105, name: "Peace Lily (Spathiphyllum)", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=500", price: 199, originalPrice: 450 },
        { id: 106, name: "Lucky Bamboo - 2 Layer", image: "https://nurserylive.com/cdn/shop/products/nurserylive-lucky-bamboo-2-layer-690225_512x512.jpg", price: 349, originalPrice: 599 }
    ];

    return (
        <div className="min-h-screen bg-[#fcfdfc] selection:bg-green-100 overflow-x-hidden">
            <Navbar />

            {/* Floating Toast */}
            <div className={`fixed top-28 right-6 z-[100] transition-all duration-500 ${toast.show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
                <div className="bg-white border-l-4 border-green-500 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4">
                    <CheckCircle className="text-green-500" />
                    <p className="font-bold text-slate-800">{toast.message}</p>
                </div>
            </div>

            <main className="pt-36 pb-20 px-6 max-w-7xl mx-auto">
                
                {/* VIP Stats Card */}
                <section className="bg-slate-950 rounded-[3rem] p-8 md:p-12 mb-20 text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-green-500 rounded-3xl flex items-center justify-center shadow-lg shadow-green-500/20 rotate-6">
                                <Sparkles size={32} />
                            </div>
                            <div>
                                <h2 className="text-5xl font-black tracking-tighter">{count.toLocaleString()}<span className="text-green-400 text-lg ml-2 italic">SEEDS</span></h2>
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" /> Wallet Status: Elite
                                </p>
                            </div>
                        </div>

                        <div className="w-full md:w-1/3">
                            <div className="flex justify-between text-[10px] font-black mb-2 uppercase tracking-widest">
                                <span className="text-slate-400">Level: Silver</span>
                                <span className="text-green-400 italic">Target: 2,000 Gold</span>
                            </div>
                            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-green-500 transition-all duration-[2s]" 
                                    style={{ width: `${(count / nextLevelTarget) * 100}%` }}
                                />
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl text-center">
                            <Trophy className="text-yellow-400 mx-auto mb-1" size={20} />
                            <p className="font-black text-xs uppercase italic tracking-widest">Silver Tier</p>
                        </div>
                    </div>
                </section>

                {/* Horizontal Product List */}
                <section className="relative">
                    <div className="flex items-end justify-between mb-10">
                        <h2 className="text-4xl md:text-5xl font-black uppercase italic text-slate-900 tracking-tighter">
                            Grow Your <span className="text-green-600 not-italic">Collection</span>
                        </h2>
                        
                        {/* Custom Navigation */}
                        <div className="flex gap-2">
                            <button onClick={() => scroll('left')} className="p-3 bg-white border border-gray-200 rounded-full hover:bg-green-600 hover:text-white transition-all shadow-md">
                                <ChevronLeft size={20} />
                            </button>
                            <button onClick={() => scroll('right')} className="p-3 bg-white border border-gray-200 rounded-full hover:bg-green-600 hover:text-white transition-all shadow-md">
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Container */}
                    <div 
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-10"
                    >
                        {products.map((p) => (
                            <ProductCard key={p.id} {...p} addToCart={addToCart} setToast={setToast} />
                        ))}
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default Reward;
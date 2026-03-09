import React, { useState, useEffect } from 'react';
import Half from './Half';
import Review from './Review'
import Footer from './Footer'
import MobileStack from '../Components/Cart/MobileStack';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  Sprout, 
  Flower2, 
  Waves,
  ChevronRight,
  ChevronLeft 
} from "lucide-react";

const Home = ({ addToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, img: "src/assets/banner4.jpeg", title: "Bring Nature Home", sub: "Premium Indoor Plants", icon: <Leaf size={48} className="text-green-400" /> },
    { id: 2, img: "src/assets/banner2.jpeg", title: "Grow Your Own", sub: "Organic Seeds & Bulbs", icon: <Sprout size={48} className="text-emerald-400" /> },
    { id: 3, img: "src/assets/banner1.jpeg", title: "Decorate Better", sub: "Exotic Planters & Pots", icon: <Flower2 size={48} className="text-pink-400" /> },
    { id: 4, img: "src/assets/banner3.jpeg", title: "Expert Care", sub: "Best Fertilizers & Soil", icon: <Waves size={48} className="text-blue-400" /> }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const categories = [
    { name: "Offers", img: "//nurserylive.com/cdn/shop/files/nurserylive-offers-menu_141x160.png?v=1652634796", link: "/offers" },
    { name: "Gardening", img: "//nurserylive.com/cdn/shop/files/nurserylive-gardening-menu_141x160.png?v=1652634796", link: "/gardening" },
    { name: "Plants", img: "//nurserylive.com/cdn/shop/files/nurserylive-plant-menu_141x160.png?v=1652634796", link: "/plants" },
    { name: "Seeds", img: "//nurserylive.com/cdn/shop/files/nurserylive-seeds-menu_141x160.png?v=1652634796", link: "/seeds" },
    { name: "Bulbs", img: "//nurserylive.com/cdn/shop/files/nurserylive-bulbs-menu_141x160.png?v=1652634796", link: "/seeds" },
    { name: "Planters", img: "//nurserylive.com/cdn/shop/files/nurserylive-pots-menu_f7031d54-4be7-47cb-b6c7-b15010b952a6_141x160.png?v=1652968014", link: "/planters" },
    { name: "Fertilizers", img: "//nurserylive.com/cdn/shop/files/nurserylive-fertilizer-menu_141x160.png?v=1652967754", link: "/soil-fertilizer" },
    { name: "Corporate", img: "//nurserylive.com/cdn/shop/files/nurserylive-corporate-menu_141x160.png?v=1652634796", link: "/gifts" },
    { name: "Pebbles", img: "//nurserylive.com/cdn/shop/files/nurserylive-pebbles-menu_141x160.png?v=1652634796", link: "/gardening" },
    { name: "Accessories", img: "//nurserylive.com/cdn/shop/files/nurserylive-accessories-menu_141x160.png?v=1652634796", link: "/gardening" },
  ];

  // 2. Sample data for Mobile Swipe (Aap isse change bhi kar sakte hain)
  const swipeProducts = [
    { id: 201, name: "Snake Plant", price: "499", image: "//nurserylive.com/cdn/shop/files/nurserylive-snake-plant-with-ceramic-pot_512x512.jpg" },
    { id: 202, name: "Jade Plant", price: "299", image: "//nurserylive.com/cdn/shop/files/nurserylive-jade-plant-in-ceramic-pot_512x512.jpg" },
    { id: 203, name: "Money Plant", price: "350", image: "//nurserylive.com/cdn/shop/files/nurserylive-money-plant-in-glass-vase_512x512.jpg" }
  ];

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-slate-900 font-sans selection:bg-green-100 pt-28">
      
      {/* 1. HERO SLIDER */}
      <section className="relative h-[450px] md:h-[650px] mx-4 lg:mx-16 mt-10 overflow-hidden rounded-[3.5rem] shadow-2xl group border-4 border-white">
        <div 
          className="flex h-full transition-transform duration-1000 ease-in-out" 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={slide.id} className="min-w-full h-full relative">
              <img src={slide.img} className="w-full h-full object-cover" alt={slide.title} />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
                <div className={`mb-4 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 transform transition-all duration-1000 ${currentSlide === index ? 'scale-100 opacity-100 rotate-0' : 'scale-50 opacity-0 rotate-12'}`}>
                  <div className="animate-bounce">{slide.icon}</div>
                </div>
                <h2 className={`text-5xl md:text-8xl font-black uppercase italic tracking-tighter mb-4 drop-shadow-lg transform transition-all duration-700 delay-300 ${currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.title}
                </h2>
                <p className={`text-sm md:text-xl font-bold uppercase tracking-[0.3em] text-green-400 mb-8 transform transition-all duration-700 delay-500 ${currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.sub}
                </p>
                <Link to="/offers" className="bg-white text-gray-900 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                  Explore Now
                </Link>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1))} className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-green-600 p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center"><ChevronLeft className="text-white" size={32} /></button>
        <button onClick={() => setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1))} className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-green-600 p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center"><ChevronRight className="text-white" size={32} /></button>
      </section>

      {/* 3. NEW: MOBILE SWIPE SECTION (Only visible on mobile) */}
      <div className="md:hidden mt-10">
        <MobileStack 
          products={swipeProducts} 
          onAddToCart={(item) => addToCart({ ...item, id: item.id, name: item.name, price: item.price, image: item.image })} 
        />
      </div>

      {/* 2. CATEGORIES */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-12">Explore Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-6">
          {categories.map((cat, index) => (
            <Link key={index} to={cat.link} className="group flex flex-col items-center">
              <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center p-4 transition-all duration-500 group-hover:bg-white group-hover:shadow-2xl group-hover:-translate-y-2">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-contain" />
              </div>
              <span className="text-xs font-bold text-slate-600 group-hover:text-green-600">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. VALUE PRODUCTS */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold text-slate-800 mb-10">Value For Money - Upto 35% Off</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { id: 101, title: "Money Plant (Pack of 3)", oldPrice: "947", newPrice: "758", off: "20%", img: "//nurserylive.com/cdn/shop/files/predict-3dfb876f-1478-4d4e-96dc-34c04c771ced-1_512x512.webp" },
            { id: 102, title: "Mesmerising Flower Plants", oldPrice: "748", newPrice: "598", off: "20%", img: "//nurserylive.com/cdn/shop/files/predict-657653ae-9a52-4359-b1a1-b10bc756f3ac-1_512x512.webp" },
            { id: 103, title: "Top 5 Easy Grow Plants", oldPrice: "1507", newPrice: "1130", off: "25%", img: "//nurserylive.com/cdn/shop/files/temp_JTmS3q7_512x512.jpg" }
          ].map((prod) => (
            <div key={prod.id} className="bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
               <figure className="relative aspect-square overflow-hidden rounded-3xl mb-4">
                  <img src={prod.img} className="w-full h-full object-cover" alt={prod.title} />
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">Save {prod.off}</span>
               </figure>
               <div className="flex gap-2 items-center mb-1">
                  <span className="text-slate-400 line-through text-xs">₹{prod.oldPrice}</span>
                  <span className="text-red-600 font-bold text-lg">₹{prod.newPrice}</span>
               </div>
               <h3 className="font-bold text-slate-800 text-md mb-4">{prod.title}</h3>
               
               <button 
                onClick={() => {
                  addToCart({
                    id: prod.id,
                    name: prod.title,
                    price: prod.newPrice,
                    image: prod.img
                  });
                }}
                className="w-full bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-green-600 transition-all active:scale-95 shadow-md">
                  Add to Cart
               </button>
            </div>
          ))}
        </div>
      </section>

      <Half />
      <Review />
      <Footer />
    </div>
  );
};

export default Home;
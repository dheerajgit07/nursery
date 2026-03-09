import React from 'react';
import Footer from './Footer';

// Components (fixed path)
import Navbar from '../Components/Common/Navbar';

// Icons
import { Search, BookOpen, MessageSquare, LifeBuoy, ArrowRight, FileText, Settings, User, CreditCard } from "lucide-react";

const Support = () => {
    const categories = [
        { title: "Getting Started", icon: <User size={24} />, count: "12 Articles" },
        { title: "Orders & Shipping", icon: <CreditCard size={24} />, count: "18 Articles" },
        { title: "Plant Care", icon: <FileText size={24} />, count: "25 Articles" },
        { title: "Account Settings", icon: <Settings size={24} />, count: "10 Articles" },
    ];

    return (
        <div className="min-h-screen bg-[#f0f9f4] text-gray-800">
            <Navbar />

            <main className="pt-40 pb-20 px-6 lg:px-16 max-w-[1200px] mx-auto">
                
                {/* 1. HERO SEARCH SECTION */}
                <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-4xl lg:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                        Hi, how can we <span className="text-green-600">help you?</span>
                    </h1>
                    <p className="text-gray-500 text-lg mb-8">Search our knowledge base or browse categories below.</p>
                    
                    <div className="max-w-2xl mx-auto relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Search for articles, guides, and more..." 
                            className="w-full bg-white border border-green-100 rounded-3xl py-6 pl-16 pr-8 shadow-xl shadow-green-900/5 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-lg"
                        />
                    </div>
                </div>

                {/* 2. QUICK ACTION CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {/* Knowledge Base Card */}
                    <div className="group bg-white p-10 rounded-[2.5rem] border border-green-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                        <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                            <BookOpen size={28} />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight">Browse articles</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">Explore How-To's and learn best practices from our extensive knowledge base.</p>
                        <button className="flex items-center space-x-2 text-green-600 font-bold uppercase text-xs tracking-widest group/btn">
                            <span>Go to Knowledge Base</span>
                            <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                        </button>
                    </div>

                    {/* Ticket Card */}
                    <div className="group bg-white p-10 rounded-[2.5rem] border border-green-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                        <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                            <MessageSquare size={28} />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight">Submit a ticket</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">Describe your issue by filling out the support ticket form for personalized help.</p>
                        <button className="flex items-center space-x-2 text-emerald-600 font-bold uppercase text-xs tracking-widest group/btn">
                            <span>Open a ticket</span>
                            <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* 3. KNOWLEDGE BASE CATEGORIES */}
                <section>
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h3 className="text-sm font-black text-green-600 uppercase tracking-[0.3em] mb-2">General Support</h3>
                            <h2 className="text-3xl font-black text-gray-900">Knowledge base</h2>
                        </div>
                        <button className="text-gray-400 hover:text-green-600 font-bold text-sm transition-colors">View all articles</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, idx) => (
                            <div key={idx} className="bg-white/60 backdrop-blur-md border border-white p-8 rounded-3xl hover:bg-white hover:shadow-lg transition-all cursor-pointer group">
                                <div className="text-green-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {cat.icon}
                                </div>
                                <h4 className="font-black text-gray-900 mb-1">{cat.title}</h4>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{cat.count}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. FOOTER SUPPORT BANNER */}
                <div className="mt-24 bg-gray-900 rounded-[3rem] p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[80px] rounded-full"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">Still need help?</h2>
                        <p className="text-white/50 max-w-md">Our botanical experts are available 24/7 to help you with your green journey.</p>
                    </div>
                    <div className="relative z-10 flex gap-4">
                        <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs hover:bg-green-500 transition-all shadow-xl shadow-green-900/20">
                            Chat with us
                        </button>
                        <button className="bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl font-black uppercase text-xs hover:bg-white/20 transition-all">
                            Contact Email
                        </button>
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default Support;
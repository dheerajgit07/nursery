import React from 'react';
// Note: Make sure to install lucide-react using 'npm install lucide-react'
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  const sections = {
    gardeningKnowledge: [
      { name: "Plant Talk Blogs", link: "/blogs/plant-talk" },
      { name: "Kitchen Gardening", link: "/blogs/kitchen-gardening" },
      { name: "Top 10 Plants", link: "/blogs/top-10-plants" },
      { name: "Sustainable Living", link: "/blogs/sustainable-living" },
      { name: "Nurserylive Blog", link: "https://blog.nurserylive.com" },
    ],
    usefulLinks: [
      { name: "Track Order", link: "/pages/order-tracking" },
      { name: "My Orders", link: "/account" },
      { name: "FAQ's", link: "https://support.nurserylive.com" },
      { name: "Offers", link: "/pages/offers" },
      { name: "Rewards", link: "/pages/rewards" },
    ],
    about: [
      { name: "About Us", link: "/pages/about-nurserylive" },
      { name: "Contact Us", link: "/pages/contact-us" },
      { name: "Privacy Policy", link: "/policies/privacy-policy" },
      { name: "Refund Policy", link: "/policies/refund-policy" },
      { name: "Terms of Service", link: "/policies/terms-of-service" },
    ]
  };

  const cities = ["Bangalore", "Hyderabad", "Chennai", "Delhi", "Kolkata", "Mumbai", "Pune", "Ahmedabad", "Gurgaon"];

  const socialLinks = [
    { icon: <Facebook size={18} />, name: "FB", link: "#" },
    { icon: <Twitter size={18} />, name: "TW", link: "#" },
    { icon: <Instagram size={18} />, name: "IG", link: "#" },
    { icon: <Youtube size={18} />, name: "YT", link: "#" },
    { icon: <Linkedin size={18} />, name: "LI", link: "#" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <FooterColumn title="Gardening Knowledge" links={sections.gardeningKnowledge} />
          <FooterColumn title="Useful Links" links={sections.usefulLinks} />
          <FooterColumn title="About Company" links={sections.about} />

          {/* Newsletter Section */}
          <div className="flex flex-col gap-6">
            <h2 className="text-white font-bold text-lg tracking-tight">Stay Green!</h2>
            <p className="text-sm leading-relaxed">Join 6 Lakh+ plant parents for exclusive tips and weekly offers.</p>
            
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors">
                <Send size={16} />
              </button>
            </div>
            
            <div className="mt-2">
              <h3 className="text-white font-semibold text-sm mb-4">Connect with us</h3>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link}
                    className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300 border border-slate-800"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="border-y border-slate-900 py-10 my-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
            <CategoryRow title="Gardening" items={["Top packs", "Miniature Gardens", "Season Specials", "Kits"]} />
            <CategoryRow title="Plants" items={["Trending", "Flowering", "Air Purifying", "Indoor", "Bonsai"]} />
            <CategoryRow title="Seeds" items={["Vegetable", "Flower", "Herb", "Winter Sowing", "Fruit"]} />
            <CategoryRow title="Care" items={["Organic Fertilizer", "Potting Soil", "Cocopeat", "Tools"]} />
          </div>
        </div>

        {/* City Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-10">
          {cities.map(city => (
            <a key={city} href="#" className="text-[10px] font-bold uppercase tracking-widest hover:text-green-500 transition-colors">
              Plants in {city}
            </a>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-900">
          <div className="text-center md:text-left">
            <p className="text-xs font-medium uppercase tracking-tighter">
              © 2026 Nurserylive. Created for a Greener India.
            </p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center md:items-end">
              <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">Secure Payments</span>
              <div className="flex gap-3 opacity-50 grayscale hover:grayscale-0 transition-all">
                {/* Simple Credit Card Icon Simulation */}
                <div className="w-8 h-5 bg-slate-700 rounded-sm"></div>
                <div className="w-8 h-5 bg-slate-700 rounded-sm"></div>
                <div className="w-8 h-5 bg-slate-700 rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper Components
const FooterColumn = ({ title, links }) => (
  <div className="flex flex-col gap-5">
    <h2 className="text-white font-bold text-md border-l-2 border-green-600 pl-3">{title}</h2>
    <ul className="flex flex-col gap-3">
      {links.map((link, idx) => (
        <li key={idx}>
          <a href={link.link} className="text-sm hover:text-green-500 hover:translate-x-1 transition-all duration-200 inline-block">
            {link.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const CategoryRow = ({ title, items }) => (
  <p className="text-[13px] leading-relaxed">
    <span className="text-slate-200 font-bold mr-2 uppercase text-[11px] tracking-wider">{title}:</span>
    {items.map((item, i) => (
      <span key={i} className="after:content-[','] after:mr-1 last:after:content-[''] hover:text-white cursor-pointer transition-colors">
        {item}
      </span>
    ))}
  </p>
);

export default Footer;
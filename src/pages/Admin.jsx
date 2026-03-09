import React, { useState } from 'react';
import { 
  LayoutDashboard, Package, Users, Settings, Plus, Search, 
  TrendingUp, X, Leaf, Trash2, Image as ImageIcon, 
  ExternalLink, ShoppingBag, CreditCard, ShieldCheck, Bell, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ inventory, setInventory }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPlant, setNewPlant] = useState({ name: '', price: '', stock: '', category: 'Indoor', image: '' });

  const totalValue = inventory.reduce((acc, curr) => acc + (Number(curr.price) * Number(curr.stock)), 0);

  // --- 1. DASHBOARD VIEW (Professional Analytics Style) ---
  const DashboardView = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-900 text-white p-6 rounded-[2rem] shadow-xl">
           <div className="p-3 bg-green-500 w-fit rounded-xl mb-4"><TrendingUp size={20}/></div>
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Total Valuation</p>
           <h3 className="text-2xl font-black italic">₹{totalValue.toLocaleString()}</h3>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
           <div className="p-3 bg-blue-50 text-blue-600 w-fit rounded-xl mb-4"><Package size={20}/></div>
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Stock Units</p>
           <h3 className="text-2xl font-black">{inventory.reduce((a, b) => a + Number(b.stock), 0)}</h3>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
           <div className="p-3 bg-purple-50 text-purple-600 w-fit rounded-xl mb-4"><Users size={20}/></div>
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Active Users</p>
           <h3 className="text-2xl font-black">1,284</h3>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
           <div className="p-3 bg-orange-50 text-orange-600 w-fit rounded-xl mb-4"><Activity size={20}/></div>
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">System Load</p>
           <h3 className="text-2xl font-black">14%</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
            <h4 className="font-black uppercase italic mb-6">Recent <span className="text-green-600">Performance</span></h4>
            <div className="h-48 bg-gray-50 rounded-3xl flex items-end justify-between p-6 gap-2">
               {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                 <div key={i} style={{height: `${h}%`}} className="w-full bg-green-200 rounded-t-lg hover:bg-green-500 transition-all cursor-pointer"></div>
               ))}
            </div>
         </div>
         <div className="bg-green-600 p-8 rounded-[3rem] text-white relative overflow-hidden">
            <h4 className="text-2xl font-black uppercase italic leading-tight mb-4">Inventory <br/>Optimization</h4>
            <p className="text-green-100 text-xs font-medium mb-6">Automated restocking is currently enabled for medicinal category.</p>
            <button className="bg-white text-green-600 px-6 py-3 rounded-2xl font-black text-[10px] uppercase">Configure</button>
            <Leaf className="absolute -bottom-4 -right-4 opacity-20" size={150} />
         </div>
      </div>
    </div>
  );

  // --- 2. INVENTORY VIEW (Data-Heavy Table Style) ---
  const InventoryView = () => {
    const filtered = inventory.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return (
      <div className="animate-in slide-in-from-right-8 duration-500 space-y-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input type="text" placeholder="Search SKU..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-transparent outline-none font-bold text-sm" />
           </div>
           <button onClick={() => setIsModalOpen(true)} className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase flex items-center gap-2 hover:bg-green-600 transition-all">
             <Plus size={16}/> Add Product
           </button>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
           <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr className="text-gray-400 text-[10px] font-black uppercase tracking-tighter">
                  <th className="p-6">Thumbnail</th>
                  <th className="p-6">Product Name</th>
                  <th className="p-6">Category</th>
                  <th className="p-6">Pricing</th>
                  <th className="p-6">Stock Status</th>
                  <th className="p-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-6"><img src={item.image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt=""/></td>
                    <td className="p-6 font-bold text-gray-900">{item.name}</td>
                    <td className="p-6"><span className="px-3 py-1 bg-gray-100 rounded-full text-[9px] font-black uppercase text-gray-400">{item.category}</span></td>
                    <td className="p-6 font-black text-green-600 italic">₹{item.price}</td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                         <div className={`w-2 h-2 rounded-full ${item.stock < 5 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                         <span className="text-xs font-bold text-gray-600">{item.stock} left</span>
                      </div>
                    </td>
                    <td className="p-6 text-right"><button onClick={() => deletePlant(item.id)} className="text-gray-300 hover:text-red-500 p-2"><Trash2 size={18}/></button></td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      </div>
    );
  };

  // --- 3. CUSTOMERS VIEW (User List Style) ---
  const CustomersView = () => (
    <div className="animate-in fade-in duration-500 space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: "Rahul Sharma", email: "rahul@example.com", orders: 12, spent: "₹4,200" },
            { name: "Priya Patel", email: "priya@example.com", orders: 5, spent: "₹1,850" },
            { name: "Amit Verma", email: "amit@example.com", orders: 28, spent: "₹15,400" },
          ].map((user, i) => (
            <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-2xl flex items-center justify-center font-black">{user.name[0]}</div>
                  <div><p className="font-black text-sm">{user.name}</p><p className="text-[10px] text-gray-400 font-bold uppercase">{user.email}</p></div>
               </div>
               <div className="text-right"><p className="font-black text-green-600">{user.spent}</p><p className="text-[9px] font-bold text-gray-300 uppercase">{user.orders} Orders</p></div>
            </div>
          ))}
       </div>
    </div>
  );

  // --- 4. SETTINGS VIEW (Control Panel Style) ---
  const SettingsView = () => (
    <div className="animate-in zoom-in-95 duration-500 max-w-3xl">
       <div className="bg-white rounded-[3.5rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-12 space-y-8">
             <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gray-100 rounded-[2.5rem] flex items-center justify-center text-gray-400 border-4 border-white shadow-lg"><ImageIcon size={30}/></div>
                <div><h3 className="text-xl font-black uppercase italic tracking-tighter">Admin <span className="text-green-600">Profile</span></h3><p className="text-xs text-gray-400 font-bold uppercase">Store Manager Access</p></div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-gray-50 rounded-3xl"><label className="text-[9px] font-black text-gray-300 uppercase block mb-2">Display Currency</label><div className="flex items-center gap-2 font-black text-sm"><CreditCard size={16} className="text-green-600"/> INR (₹)</div></div>
                <div className="p-6 bg-gray-50 rounded-3xl"><label className="text-[9px] font-black text-gray-300 uppercase block mb-2">System Language</label><div className="flex items-center gap-2 font-black text-sm"><Activity size={16} className="text-blue-600"/> English (Global)</div></div>
             </div>
             <div className="p-8 border-2 border-dashed border-gray-100 rounded-[2.5rem] space-y-4">
                <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Bell size={18} className="text-orange-500"/><span className="font-bold text-sm">Low Stock Notifications</span></div><div className="w-10 h-5 bg-green-500 rounded-full relative"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div></div></div>
                <div className="flex items-center justify-between"><div className="flex items-center gap-3"><ShieldCheck size={18} className="text-blue-500"/><span className="font-bold text-sm">Two-Factor Authentication</span></div><div className="w-10 h-5 bg-gray-200 rounded-full relative"><div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div></div></div>
             </div>
             <button className="w-full py-5 bg-gray-900 text-white rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-green-600 transition-all shadow-xl shadow-gray-200">Save Configuration</button>
          </div>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col p-8 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-16 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-200"><Package size={20} /></div>
          <span className="text-xl font-black uppercase tracking-tighter italic">Nursery<span className="text-green-600">HQ</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'Dashboard', icon: <LayoutDashboard size={20}/> },
            { id: 'Inventory', icon: <ShoppingBag size={20}/> },
            { id: 'Customers', icon: <Users size={20}/> },
            { id: 'Settings', icon: <Settings size={20}/> }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                activeTab === item.id ? 'bg-gray-900 text-white shadow-2xl' : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              {item.icon} {item.id}
            </button>
          ))}
        </nav>

        <button onClick={() => navigate('/')} className="mt-auto flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-400 hover:bg-red-50">
          <ExternalLink size={20} /> Live Shop
        </button>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 p-8 lg:p-14 overflow-y-auto">
        <header className="mb-12 flex justify-between items-end">
           <div>
              <p className="text-[10px] font-black text-green-600 uppercase tracking-[0.3em] mb-2">Internal Management</p>
              <h1 className="text-4xl font-black text-gray-900 uppercase italic leading-none">{activeTab}</h1>
           </div>
           <div className="text-right hidden md:block">
              <p className="text-xs font-black text-gray-900">Admin Console v2.0</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Status: Online</p>
           </div>
        </header>

        {/* --- DYNAMIC RENDERING --- */}
        {activeTab === 'Dashboard' && <DashboardView />}
        {activeTab === 'Inventory' && <InventoryView />}
        {activeTab === 'Customers' && <CustomersView />}
        {activeTab === 'Settings' && <SettingsView />}

      </main>

      {/* --- ADD MODAL (Only for Inventory) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <form onSubmit={(e) => {
            e.preventDefault();
            const plantData = { ...newPlant, id: Date.now(), price: Number(newPlant.price), stock: Number(newPlant.stock), image: newPlant.image || "https://images.unsplash.com/photo-1585336139118-b31920ad0d1c?w=500" };
            setInventory([plantData, ...inventory]);
            setIsModalOpen(false);
            setNewPlant({ name: '', price: '', stock: '', category: 'Indoor', image: '' });
          }} className="relative bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-gray-900 p-10 text-white flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase italic tracking-tighter">Add <span className="text-green-500">Catalog</span></h2>
                <button type="button" onClick={() => setIsModalOpen(false)}><X/></button>
            </div>
            <div className="p-10 space-y-4">
               <input required type="text" value={newPlant.name} onChange={(e) => setNewPlant({...newPlant, name: e.target.value})} className="w-full bg-gray-50 rounded-2xl p-4 outline-none font-bold" placeholder="Plant Name" />
               <div className="grid grid-cols-2 gap-4">
                 <input required type="number" value={newPlant.price} onChange={(e) => setNewPlant({...newPlant, price: e.target.value})} className="w-full bg-gray-50 rounded-2xl p-4 outline-none font-bold" placeholder="Price (₹)" />
                 <input required type="number" value={newPlant.stock} onChange={(e) => setNewPlant({...newPlant, stock: e.target.value})} className="w-full bg-gray-50 rounded-2xl p-4 outline-none font-bold" placeholder="Stock" />
               </div>
               <input type="text" value={newPlant.image} onChange={(e) => setNewPlant({...newPlant, image: e.target.value})} className="w-full bg-gray-50 rounded-2xl p-4 outline-none text-xs font-bold" placeholder="Image URL" />
               <select value={newPlant.category} onChange={(e) => setNewPlant({...newPlant, category: e.target.value})} className="w-full bg-gray-50 rounded-2xl p-4 outline-none font-black uppercase text-[10px] tracking-widest">
                 <option>Indoor</option><option>Outdoor</option><option>Medicinal</option>
               </select>
               <button type="submit" className="w-full bg-green-600 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-xl">Confirm Entry</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
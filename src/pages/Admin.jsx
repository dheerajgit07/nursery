import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { 
  LayoutDashboard, ShoppingBag, Users, TrendingUp, Settings, 
  Plus, Search, Trash2, Edit3, X, Leaf, Package, Activity,
  ArrowUpRight, Database, Globe, Bell, Filter, Download, Clock, Phone, MapPin
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const AdminDashboard = ({ inventory = [], setInventory }) => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  
  // New State for Orders
  const [orders, setOrders] = useState([]);

  const [newPlant, setNewPlant] = useState({
    name: "", price: "", stock: "", category: "Plants",
    image: "", description: ""
  });

  const categories = [
    "Plants", "Gardening", "Seeds", "Bulbs", "Planters", 
    "Soil & Fertilizer", "Pebbles", "Accessories", "Gifts", 
    "Indoor", "Outdoor", "Offers"
  ];

  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      if(setInventory) setInventory(res.data);
    } catch (err) { console.error("Database connection failed", err); }
  };

  // Logic to fetch orders from LocalStorage (or API later)
  const fetchOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem("nurseryOrders") || "[]");
    setOrders(savedOrders);
  };

  useEffect(() => {
    fetchItems();
    fetchOrders();
    // Refresh orders every 30 seconds for live feel
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => {
    if (!inventory.length) return [];
    return inventory.slice(0, 8).map(item => ({
      name: item.name ? item.name.substring(0, 8) : "N/A",
      stock: Number(item.countInStock) || 0,
      value: (Number(item.price) * (Number(item.countInStock) || 0)) / 100
    }));
  }, [inventory]);

  const stats = useMemo(() => ({
    totalValue: inventory.reduce((sum, item) => sum + (Number(item.price || 0) * (Number(item.countInStock || 0))), 0),
    lowStock: inventory.filter(item => (Number(item.countInStock) || 0) < 5).length,
    totalItems: inventory.length,
    pendingOrders: orders.length, // Added pending orders stat
    avgPrice: inventory.length ? (inventory.reduce((sum, i) => sum + Number(i.price || 0), 0) / inventory.length).toFixed(0) : 0
  }), [inventory, orders]);

  const deletePlant = async (id) => {
    if(!window.confirm("Bhai, kya aap sure ho? Ye product permanently udd jayega!")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchItems();
    } catch (err) { alert("Delete error!"); }
  };

  const deleteOrder = (index) => {
    if(!window.confirm("Order clear kar dein?")) return;
    const updatedOrders = orders.filter((_, i) => i !== index);
    localStorage.setItem("nurseryOrders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { 
      name: newPlant.name.trim(),
      price: Number(newPlant.price), 
      countInStock: Number(newPlant.stock),
      category: newPlant.category,
      image: newPlant.image.trim(),
      description: newPlant.description.trim()
    };
    
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/products/${editingId}`, payload);
      } else {
        await axios.post("http://localhost:5000/api/products", payload);
      }
      setIsModalOpen(false);
      setEditingId(null);
      setNewPlant({ name: "", price: "", stock: "", category: "Plants", image: "", description: "" });
      fetchItems();
    } catch (err) { 
      console.error(err);
      alert("Transaction Failed: Check Console"); 
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setNewPlant({
      name: item.name,
      price: item.price,
      stock: item.countInStock || item.stock,
      category: item.category,
      image: item.image,
      description: item.description
    });
    setIsModalOpen(true);
  };

  const filteredData = inventory.filter(item => {
    const matchesSearch = item.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const itemCat = item.category?.trim().toLowerCase();
    const filterCat = filterCategory.trim().toLowerCase();
    const matchesCat = filterCategory === "All" || itemCat === filterCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}><Leaf size={24} color="#10b981" fill="#10b981" /></div>
          <div>
             <h2 style={styles.logoText}>Nursery<span style={{color: '#10b981'}}>OS</span></h2>
             <p style={styles.logoSubText}>SYSTEM CONTROL v3.5</p>
          </div>
        </div>

        <nav style={styles.nav}>
          {[
            { id: "Dashboard", icon: LayoutDashboard },
            { id: "Inventory", icon: ShoppingBag },
            { id: "Orders", icon: Bell }, // New Orders Tab
            { id: "Analytics", icon: TrendingUp },
            { id: "Settings", icon: Settings }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                ...styles.navItem,
                backgroundColor: activeTab === item.id ? "rgba(16, 185, 129, 0.15)" : "transparent",
                color: activeTab === item.id ? "#10b981" : "#94a3b8"
              }}
            >
              <item.icon size={20} />
              <span style={{fontWeight: '700'}}>{item.id}</span>
              {item.id === "Orders" && orders.length > 0 && (
                <div style={styles.orderBadge}>{orders.length}</div>
              )}
              {activeTab === item.id && <div style={styles.activeIndicator}></div>}
            </button>
          ))}
        </nav>

        <div style={styles.sidebarCard}>
           <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px'}}>
              <div className="pulse-dot"></div>
              <span style={{fontSize: '11px', color: '#10b981', fontWeight: '900', letterSpacing: '1px'}}>LIVE SERVER</span>
           </div>
           <p style={{fontSize: '10px', color: '#64748b', margin: 0}}>Uptime: 142h 12m</p>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.mainTitle}>{activeTab} <span style={{fontSize: '18px', color: '#10b981', fontStyle: 'normal'}}>Insights</span></h1>
          </div>
          
          <div style={styles.headerActions}>
            <div style={styles.searchBox}>
              <Search size={18} color="#64748b" />
              <input 
                placeholder="Search assets..." 
                style={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} style={styles.addButton}>
              <Plus size={20} strokeWidth={3} /> NEW ASSET
            </button>
          </div>
        </header>

        {activeTab === "Dashboard" && (
          <div style={{display: 'flex', flexDirection: 'column', gap: '40px'}}>
            <div style={styles.grid}>
              <div style={styles.statCard}>
                <div style={{...styles.iconBox, backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981'}}><TrendingUp /></div>
                <p style={styles.statLabel}>Total Valuation</p>
                <h3 style={styles.statValue}>₹{stats.totalValue.toLocaleString()}</h3>
                <span style={styles.growthTag}><ArrowUpRight size={12}/> Live</span>
              </div>
              
              {/* Updated Middle Card for Orders */}
              <div style={{...styles.statCard, cursor: 'pointer'}} onClick={() => setActiveTab("Orders")}>
                <div style={{...styles.iconBox, backgroundColor: 'rgba(255, 193, 7, 0.1)', color: '#ffc107'}}><Bell /></div>
                <p style={styles.statLabel}>New Leads / Orders</p>
                <h3 style={styles.statValue}>{stats.pendingOrders} <span style={{fontSize: '14px', color: '#64748b'}}>Waitlist</span></h3>
              </div>

              <div style={styles.statCard}>
                <div style={{...styles.iconBox, backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6'}}><Package /></div>
                <p style={styles.statLabel}>Catalog Size</p>
                <h3 style={styles.statValue}>{stats.totalItems}</h3>
              </div>
            </div>

            <div style={styles.graphContainer}>
                <div style={{marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <h4 style={{margin: 0, fontWeight: '900', fontSize: '20px', italic: 'true'}}>INVENTORY <span style={{color: '#10b981'}}>TRAJECTORY</span></h4>
                    <div style={{display: 'flex', gap: '10px'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}><div style={{width: 10, height: 10, borderRadius: '50%', background: '#10b981'}}></div><span style={{fontSize: '10px', fontWeight: '800'}}>STOCK</span></div>
                        <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}><div style={{width: 10, height: 10, borderRadius: '50%', background: '#3b82f6'}}></div><span style={{fontSize: '10px', fontWeight: '800'}}>VALUE</span></div>
                    </div>
                </div>
                <div style={{height: '350px', width: '100%'}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} />
                      <YAxis hide />
                      <Tooltip contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                      <Area type="monotone" dataKey="stock" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorStock)" />
                      <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fill="transparent" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
            </div>
          </div>
        )}

        {activeTab === "Inventory" && (
          <div style={styles.tableCard}>
            <div style={styles.tableToolbar}>
                <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                   {["All", ...categories].map(cat => (
                     <button 
                        key={cat} 
                        onClick={() => setFilterCategory(cat)}
                        style={{
                            ...styles.filterTab,
                            backgroundColor: filterCategory === cat ? '#10b981' : '#f8fafc',
                            color: filterCategory === cat ? '#fff' : '#64748b'
                        }}
                     >
                       {cat}
                     </button>
                   ))}
                </div>
            </div>
            
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeadRow}>
                  <th style={styles.th}>ASSET</th>
                  <th style={styles.th}>CATEGORY</th>
                  <th style={styles.th}>FINANCIALS</th>
                  <th style={styles.th}>AVAILABILITY</th>
                  <th style={{...styles.th, textAlign: 'right'}}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? filteredData.map((item) => (
                  <tr key={item._id} className="table-row">
                    <td style={styles.td}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                        <img src={item.image} style={styles.itemThumb} alt="" onError={(e) => {e.target.src="https://via.placeholder.com/65"}} />
                        <div>
                          <p style={styles.itemName}>{item.name}</p>
                          <p style={styles.itemDesc}>ID: {item._id?.substring(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td style={styles.td}><span style={styles.catTag}>{item.category}</span></td>
                    <td style={{...styles.td, fontWeight: '900', color: '#0f172a'}}>₹{item.price}</td>
                    <td style={styles.td}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <div style={{...styles.stockIndicator, backgroundColor: Number(item.countInStock) < 5 ? '#ef4444' : '#10b981'}}></div>
                        <span style={{fontWeight: '800', fontSize: '13px', color: Number(item.countInStock) < 5 ? '#ef4444' : '#1e293b'}}>
                            {item.countInStock || 0} Units
                        </span>
                      </div>
                    </td>
                    <td style={{...styles.td, textAlign: 'right'}}>
                      <button onClick={() => handleEdit(item)} style={styles.actionBtn}><Edit3 size={18} /></button>
                      <button onClick={() => deletePlant(item._id)} style={{...styles.actionBtn, color: '#ef4444'}}><Trash2 size={18} /></button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="5" style={{...styles.td, textAlign: 'center', padding: '50px', color: '#64748b'}}>Bhai, is category mein koi data nahi hai. Naya product add karo!</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

       {/* --- NEW ORDERS SECTION (FIXED MAPPING) --- */}
       {activeTab === "Orders" && (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px'}}>
            {orders.length > 0 ? orders.map((order, idx) => (
              <div key={idx} style={styles.orderCard}>
                <div style={styles.orderCardHeader}>
                  <div style={styles.orderBadgeStatus}>NEW ORDER</div>
                  <button onClick={() => deleteOrder(idx)} style={styles.orderDeleteBtn}><X size={16}/></button>
                </div>
                
                <div style={{marginBottom: '20px'}}>
                  {/* FIX: customerName check */}
                  <h3 style={{fontSize: '20px', fontWeight: '900', margin: '0 0 5px 0'}}>
                    {order.customerName || order.name || "Unknown Customer"}
                  </h3>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: '700'}}>
                    <Phone size={14}/> {order.phone}
                  </div>
                  {order.email && <p style={{fontSize: '11px', color: '#64748b', marginTop: '4px'}}>{order.email}</p>}
                </div>

                <div style={styles.orderItemsList}>
                  {order.items && order.items.map((it, i) => (
                    <div key={i} style={styles.orderItemRow}>
                      {/* FIX: quantity aur price calculation */}
                      <span>{it.productName || it.name} x {it.quantity || it.qty || 1}</span>
                      <span style={{fontWeight: '900'}}>
                        ₹{Number(it.price || 0) * Number(it.quantity || it.qty || 1)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={styles.orderTotalRow}>
                  <span>TOTAL AMOUNT</span>
                  {/* FIX: totalAmount check */}
                  <span style={{fontSize: '20px', color: '#10b981'}}>
                    ₹{Number(order.totalAmount || order.total || 0)}
                  </span>
                </div>

                <div style={styles.orderAddress}>
                  <MapPin size={14} style={{marginTop: '3px'}}/>
                  <span>{order.address} {order.pincode && `(${order.pincode})`}</span>
                </div>
                
                <button 
                  onClick={() => window.open(`https://wa.me/91${order.phone}?text=Hello ${order.customerName || order.name}, Your order is confirmed!`, '_blank')} 
                  style={styles.whatsappBtn}
                >
                  CONTACT CUSTOMER
                </button>
              </div>
            )) : (
              <div style={{gridColumn: '1/-1', textAlign: 'center', padding: '100px', backgroundColor: '#fff', borderRadius: '45px'}}>
                <Clock size={48} color="#cbd5e1" style={{marginBottom: '20px'}}/>
                <h2 style={{color: '#64748b'}}>Abhi koi naya order nahi aaya hai!</h2>
              </div>
            )}
          </div>
        )}

        {activeTab === "Analytics" && (
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
                <div style={styles.graphContainer}>
                    <h4 style={{marginBottom: '25px', fontWeight: '900', fontSize: '18px'}}>PRICE DISTRIBUTION</h4>
                    <div style={{height: '300px'}}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <Tooltip cursor={{fill: '#f8fafc'}} />
                                <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div style={styles.graphContainer}>
                    <h4 style={{marginBottom: '25px', fontWeight: '900', fontSize: '18px'}}>CATEGORY RATIO</h4>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                        {categories.map(c => {
                            const count = inventory.filter(i => i.category === c).length;
                            const perc = (count / (inventory.length || 1)) * 100;
                            return (
                                <div key={c}>
                                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                        <span style={{fontSize: '12px', fontWeight: '800'}}>{c}</span>
                                        <span style={{fontSize: '12px', fontWeight: '800'}}>{perc.toFixed(0)}%</span>
                                    </div>
                                    <div style={{width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden'}}>
                                        <div style={{width: `${perc}%`, height: '100%', background: '#10b981'}}></div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        )}
      </main>

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
             <div style={styles.modalHeader}>
                <h2 style={{fontSize: '26px', fontWeight: '900', italic: 'true'}}>
                   {editingId ? 'EDIT' : 'ADD'} <span style={{color: '#10b981'}}>ASSET</span>
                </h2>
                <button onClick={() => setIsModalOpen(false)} style={styles.closeBtn}><X size={20} color="#64748b" /></button>
             </div>
             <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Product Name</label>
                  <input required placeholder="e.g. Premium Bonsai" style={styles.input} value={newPlant.name} onChange={(e) => setNewPlant({...newPlant, name: e.target.value})} />
                  
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                    <div>
                        <label style={styles.label}>Price (₹)</label>
                        <input required type="number" style={styles.input} value={newPlant.price} onChange={(e) => setNewPlant({...newPlant, price: e.target.value})} />
                    </div>
                    <div>
                        <label style={styles.label}>Stock Quantity</label>
                        <input required type="number" style={styles.input} value={newPlant.stock} onChange={(e) => setNewPlant({...newPlant, stock: e.target.value})} />
                    </div>
                  </div>

                  <label style={styles.label}>Category</label>
                  <select style={styles.input} value={newPlant.category} onChange={(e) => setNewPlant({...newPlant, category: e.target.value})}>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>

                  <label style={styles.label}>Image URL</label>
                  <input required placeholder="https://..." style={styles.input} value={newPlant.image} onChange={(e) => setNewPlant({...newPlant, image: e.target.value})} />

                  <label style={styles.label}>Description</label>
                  <textarea 
                    placeholder="Asset specifications..." 
                    style={{...styles.input, height: '100px', resize: 'none'}} 
                    value={newPlant.description} 
                    onChange={(e) => setNewPlant({...newPlant, description: e.target.value})} 
                  />
                </div>
                <button type="submit" style={styles.submitBtn}>
                   COMMIT CHANGES
                </button>
             </form>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .table-row:hover { background: #fbfcfd; transform: scale(1.002); }
        .pulse-dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 10px #10b981; animation: pulse 2s infinite; }
        @keyframes pulse { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.2); } 100% { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' },
  sidebar: { width: '300px', backgroundColor: '#0f172a', padding: '40px 30px', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', boxSizing: 'border-box' },
  logoArea: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '60px' },
  logoIcon: { width: '50px', height: '50px', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#fff', fontSize: '22px', fontWeight: '900', margin: 0, letterSpacing: '-1px' },
  logoSubText: { color: '#475569', fontSize: '10px', fontWeight: '800', margin: 0, letterSpacing: '2px' },
  nav: { display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 },
  navItem: { display: 'flex', alignItems: 'center', gap: '15px', padding: '18px 25px', borderRadius: '20px', border: 'none', cursor: 'pointer', textAlign: 'left', position: 'relative', fontSize: '14px' },
  orderBadge: { backgroundColor: '#ef4444', color: '#fff', fontSize: '10px', padding: '2px 8px', borderRadius: '10px', fontWeight: '900', marginLeft: 'auto' },
  activeIndicator: { position: 'absolute', right: '15px', width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%' },
  sidebarCard: { backgroundColor: 'rgba(30,41,59,0.4)', padding: '25px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' },
  main: { flex: 1, padding: '60px', overflowY: 'auto', boxSizing: 'border-box' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' },
  mainTitle: { fontSize: '42px', fontWeight: '900', letterSpacing: '-2px', margin: 0, color: '#0f172a', fontStyle: 'italic', textTransform: 'uppercase' },
  headerActions: { display: 'flex', gap: '20px' },
  searchBox: { display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: '#fff', padding: '0 25px', borderRadius: '24px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' },
  searchInput: { border: 'none', padding: '18px 0', outline: 'none', fontWeight: '700', fontSize: '14px', width: '300px', background: 'transparent' },
  addButton: { backgroundColor: '#10b981', color: '#fff', border: 'none', padding: '18px 35px', borderRadius: '24px', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 15px 30px -10px rgba(16,185,129,0.4)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' },
  statCard: { backgroundColor: '#fff', padding: '40px', borderRadius: '45px', boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' },
  iconBox: { width: '55px', height: '55px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '25px' },
  statLabel: { color: '#64748b', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '1px' },
  statValue: { fontSize: '36px', fontWeight: '900', margin: 0, letterSpacing: '-1.5px', color: '#0f172a' },
  growthTag: { position: 'absolute', top: '40px', right: '40px', backgroundColor: '#f0fdf4', color: '#16a34a', padding: '6px 14px', borderRadius: '12px', fontSize: '11px', fontWeight: '900' },
  graphContainer: { backgroundColor: '#fff', padding: '40px', borderRadius: '45px', boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)' },
  tableCard: { backgroundColor: '#fff', borderRadius: '45px', overflow: 'hidden', boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)' },
  tableToolbar: { padding: '30px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9' },
  filterTab: { border: 'none', padding: '10px 22px', borderRadius: '14px', fontSize: '12px', fontWeight: '800', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '25px 40px', textAlign: 'left', fontSize: '11px', color: '#94a3b8', fontWeight: '900', letterSpacing: '1.5px', textTransform: 'uppercase' },
  td: { padding: '25px 40px', borderBottom: '1px solid #f8fafc' },
  itemThumb: { width: '65px', height: '65px', borderRadius: '22px', objectFit: 'cover', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' },
  itemName: { margin: 0, fontWeight: '800', fontSize: '17px', color: '#0f172a' },
  itemDesc: { margin: 0, fontSize: '11px', color: '#94a3b8', fontWeight: '600' },
  catTag: { backgroundColor: '#f1f5f9', padding: '8px 16px', borderRadius: '12px', fontSize: '10px', fontWeight: '900', color: '#475569', textTransform: 'uppercase' },
  stockIndicator: { width: '10px', height: '10px', borderRadius: '50%' },
  actionBtn: { border: 'none', background: 'none', padding: '12px', cursor: 'pointer', color: '#cbd5e1' },
  modalOverlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(15px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: '#fff', width: '100%', maxWidth: '550px', borderRadius: '50px', padding: '50px', boxShadow: '0 30px 60px -15px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  closeBtn: { border: 'none', background: '#f1f5f9', width: '50px', height: '50px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: '11px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px', display: 'block', marginLeft: '10px' },
  input: { width: '100%', padding: '20px 25px', backgroundColor: '#f8fafc', border: '2px solid transparent', borderRadius: '22px', marginBottom: '25px', outline: 'none', fontWeight: '700', boxSizing: 'border-box', fontSize: '15px' },
  submitBtn: { width: '100%', padding: '22px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '22px', fontWeight: '900', cursor: 'pointer', marginTop: '10px', boxShadow: '0 20px 40px -10px rgba(16,185,129,0.4)', fontSize: '14px', letterSpacing: '1px' },
  
  // NEW ORDER STYLES
  orderCard: { backgroundColor: '#fff', padding: '30px', borderRadius: '35px', boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', position: 'relative' },
  orderCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' },
  orderBadgeStatus: { backgroundColor: '#fffbeb', color: '#d97706', fontSize: '10px', fontWeight: '900', padding: '5px 12px', borderRadius: '10px', border: '1px solid #fef3c7' },
  orderDeleteBtn: { background: '#fef2f2', border: 'none', color: '#ef4444', padding: '8px', borderRadius: '12px', cursor: 'pointer' },
  orderItemsList: { backgroundColor: '#f8fafc', padding: '15px', borderRadius: '20px', marginBottom: '20px' },
  orderItemRow: { display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '5px 0', borderBottom: '1px dashed #e2e8f0', color: '#475569' },
  orderTotalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '900', marginBottom: '20px', padding: '0 5px' },
  orderAddress: { display: 'flex', gap: '8px', fontSize: '12px', color: '#64748b', marginBottom: '25px', lineHeight: '1.5' },
  whatsappBtn: { width: '100%', padding: '15px', backgroundColor: '#075e54', color: '#fff', border: 'none', borderRadius: '15px', fontWeight: '800', cursor: 'pointer', fontSize: '12px' }
};

export default AdminDashboard;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Package, Briefcase, LayoutDashboard, TrendingUp, AlertCircle, ShoppingCart, MessageSquare, Star, Settings, LogOut, Plus, Trash2, Edit, Eye, ChevronRight, Snowflake, Users, ArrowLeft, Check, X } from "lucide-react";

type Tab = "overview"|"products"|"orders"|"portfolio"|"inquiries"|"testimonials"|"settings";

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [loginErr, setLoginErr] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<any>({});
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState<any>(null);
  const [productForm, setProductForm] = useState({ name:"", category:"Residential", description:"", price:"", stock:"", specs:"{}", primaryImageUrl:"", featured:0, status:"active" });

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(creds) });
    if (res.ok) { setLoggedIn(true); setLoginErr(""); }
    else setLoginErr("Invalid credentials");
  };

  const loadData = async () => {
    setLoading(true);
    const [s, p, o, pj, i, t, st] = await Promise.all([
      fetch("/api/stats").then(r=>r.json()).catch(()=>({})),
      fetch("/api/products").then(r=>r.json()).catch(()=>[]),
      fetch("/api/orders").then(r=>r.json()).catch(()=>[]),
      fetch("/api/portfolio").then(r=>r.json()).catch(()=>[]),
      fetch("/api/inquiries").then(r=>r.json()).catch(()=>[]),
      fetch("/api/testimonials").then(r=>r.json()).catch(()=>[]),
      fetch("/api/settings").then(r=>r.json()).catch(()=>({})),
    ]);
    setStats(s); setProducts(p); setOrders(o); setProjects(pj); setInquiries(i); setTestimonials(t); setSettings(st);
    setLoading(false);
  };

  useEffect(() => { if (loggedIn) loadData(); }, [loggedIn]);

  const deleteProduct = async (id:number) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method:"DELETE" });
    loadData();
  };

  const saveProduct = async (e:React.FormEvent) => {
    e.preventDefault();
    const body = { ...productForm, price: parseFloat(productForm.price), stock: parseInt(productForm.stock) };
    if (editProduct) {
      await fetch(`/api/products/${editProduct.id}`, { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body) });
    } else {
      await fetch("/api/products", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body) });
    }
    setEditProduct(null);
    setProductForm({ name:"", category:"Residential", description:"", price:"", stock:"", specs:"{}", primaryImageUrl:"", featured:0, status:"active" });
    loadData();
  };

  const updateOrderStatus = async (id:number, status:string) => {
    await fetch(`/api/orders/${id}/status`, { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ status }) });
    loadData();
  };

  const updateInquiryStatus = async (id:number, status:string) => {
    await fetch(`/api/inquiries/${id}/status`, { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ status }) });
    loadData();
  };

  const deleteInquiry = async (id:number) => {
    await fetch(`/api/inquiries/${id}`, { method:"DELETE" });
    loadData();
  };

  const deleteTestimonial = async (id:number) => {
    await fetch(`/api/testimonials/${id}`, { method:"DELETE" });
    loadData();
  };

  const saveSettings = async () => {
    await fetch("/api/settings", { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify(settings) });
    alert("Settings saved!");
  };

  const deleteProject = async (id:number) => {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/portfolio/${id}`, { method:"DELETE" });
    loadData();
  };

  // Login screen
  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center p-6">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          className="w-full max-w-md glass rounded-2xl p-10">
          <div className="text-center mb-8">
            <Snowflake className="w-10 h-10 text-accent mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Admin Access</h1>
            <p className="text-steel-dark text-sm">Frost & Forge Control Center</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <input type="text" placeholder="Username" value={creds.username}
              onChange={e => setCreds(p=>({...p, username:e.target.value}))}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none text-sm" />
            <input type="password" placeholder="Password" value={creds.password}
              onChange={e => setCreds(p=>({...p, password:e.target.value}))}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none text-sm" />
            {loginErr && <p className="text-rose-soft text-sm">{loginErr}</p>}
            <button className="w-full py-3 bg-accent text-obsidian font-bold rounded-lg hover:bg-accent-glow transition-colors">
              Sign In
            </button>
          </form>
          <Link to="/" className="block text-center mt-6 text-sm text-steel-dark hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 inline mr-1" /> Back to Site
          </Link>
        </motion.div>
      </div>
    );
  }

  const sideItems: { id:Tab; icon:any; label:string; badge?:number }[] = [
    { id:"overview", icon:TrendingUp, label:"Overview" },
    { id:"products", icon:Package, label:"Products", badge:products.length },
    { id:"orders", icon:ShoppingCart, label:"Orders", badge:orders.length },
    { id:"portfolio", icon:Briefcase, label:"Portfolio" },
    { id:"inquiries", icon:MessageSquare, label:"Inquiries", badge: inquiries.filter((i:any)=>i.status==="new").length },
    { id:"testimonials", icon:Star, label:"Testimonials" },
    { id:"settings", icon:Settings, label:"Settings" },
  ];

  const statusColor = (s:string) => {
    const m:any = { delivered:"text-emerald-soft", shipped:"text-accent", processing:"text-amber-soft", pending:"text-steel-dark", cancelled:"text-rose-soft", new:"text-accent", read:"text-amber-soft", replied:"text-emerald-soft", active:"text-emerald-soft", draft:"text-amber-soft", archived:"text-steel-dark" };
    return m[s] || "text-steel-dark";
  };

  return (
    <div className="min-h-screen bg-obsidian flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-white/5 bg-charcoal/50 hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2 group">
            <Snowflake className="w-6 h-6 text-accent" />
            <span className="font-display font-semibold tracking-widest uppercase text-white text-sm">Frost & Forge</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {sideItems.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${tab === item.id ? "bg-accent/10 text-accent admin-nav-active" : "text-steel-dark hover:text-white hover:bg-white/5"}`}>
              <item.icon className="w-4 h-4" /> {item.label}
              {item.badge ? <span className="ml-auto text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">{item.badge}</span> : null}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <button onClick={() => setLoggedIn(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-steel-dark hover:text-rose-soft transition-colors w-full">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        {/* Mobile header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 glass">
          <span className="font-display font-semibold text-white text-sm flex items-center gap-2"><Snowflake className="w-5 h-5 text-accent" /> Admin</span>
          <select value={tab} onChange={e => setTab(e.target.value as Tab)}
            className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2">
            {sideItems.map(i => <option key={i.id} value={i.id}>{i.label}</option>)}
          </select>
        </div>

        <div className="p-6 md:p-10 max-w-6xl">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1,2,3].map(i => <div key={i} className="h-32 shimmer rounded-xl" />)}
            </div>
          ) : (
            <>
              {/* OVERVIEW */}
              {tab === "overview" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Dashboard Overview</h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {[
                      { label:"Revenue", value:`$${Number(stats.revenue||0).toLocaleString()}`, icon:TrendingUp, color:"text-emerald-soft" },
                      { label:"Orders", value:stats.ordersCount||0, icon:ShoppingCart, color:"text-accent" },
                      { label:"Products", value:stats.productCount||0, icon:Package, color:"text-amber-soft" },
                      { label:"New Inquiries", value:stats.newInquiries||0, icon:MessageSquare, color:"text-rose-soft" },
                    ].map((s,i) => (
                      <div key={i} className="glass-light rounded-xl p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-steel-dark text-sm font-medium">{s.label}</span>
                          <s.icon className={`w-5 h-5 ${s.color}`} />
                        </div>
                        <div className="text-3xl font-bold text-white">{s.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="glass-light rounded-xl p-6">
                    <h2 className="text-lg font-bold text-white mb-4">Recent Orders</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead><tr className="text-steel-dark text-left border-b border-white/5">
                          <th className="pb-3 font-medium">Customer</th><th className="pb-3 font-medium">Amount</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th>
                        </tr></thead>
                        <tbody>
                          {(stats.recentOrders||[]).map((o:any) => (
                            <tr key={o.id} className="border-b border-white/5">
                              <td className="py-3 text-white">{o.customerName||"—"}</td>
                              <td className="py-3 text-white font-mono">${o.totalAmount.toLocaleString()}</td>
                              <td className="py-3"><span className={`capitalize font-medium ${statusColor(o.status)}`}>{o.status}</span></td>
                              <td className="py-3 text-steel-dark">{new Date(o.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PRODUCTS */}
              {tab === "products" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-white">Products</h1>
                    <button onClick={() => { setEditProduct(null); setProductForm({ name:"", category:"Residential", description:"", price:"", stock:"", specs:"{}", primaryImageUrl:"", featured:0, status:"active" }); setEditProduct("new"); }}
                      className="px-4 py-2 bg-accent text-obsidian font-semibold rounded-lg text-sm flex items-center gap-2 hover:bg-accent-glow transition-colors">
                      <Plus className="w-4 h-4" /> Add Product
                    </button>
                  </div>
                  {editProduct && (
                    <form onSubmit={saveProduct} className="glass-light rounded-xl p-6 mb-8 space-y-4">
                      <h3 className="text-lg font-bold text-white mb-2">{editProduct === "new" ? "New Product" : "Edit Product"}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input placeholder="Name" required value={productForm.name} onChange={e=>setProductForm(p=>({...p,name:e.target.value}))}
                          className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none" />
                        <select value={productForm.category} onChange={e=>setProductForm(p=>({...p,category:e.target.value}))}
                          className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none">
                          {["Residential","Commercial","Wine Cellars","Deep Freezers"].map(c=><option key={c} value={c}>{c}</option>)}
                        </select>
                        <input placeholder="Price" type="number" step="0.01" required value={productForm.price} onChange={e=>setProductForm(p=>({...p,price:e.target.value}))}
                          className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none" />
                        <input placeholder="Stock" type="number" required value={productForm.stock} onChange={e=>setProductForm(p=>({...p,stock:e.target.value}))}
                          className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none" />
                        <input placeholder="Image URL" value={productForm.primaryImageUrl} onChange={e=>setProductForm(p=>({...p,primaryImageUrl:e.target.value}))}
                          className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none sm:col-span-2" />
                      </div>
                      <textarea placeholder="Description" rows={2} value={productForm.description} onChange={e=>setProductForm(p=>({...p,description:e.target.value}))}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none resize-none" />
                      <div className="flex gap-3">
                        <button type="submit" className="px-6 py-2.5 bg-accent text-obsidian font-semibold rounded-lg text-sm hover:bg-accent-glow transition-colors">Save</button>
                        <button type="button" onClick={() => setEditProduct(null)} className="px-6 py-2.5 bg-white/5 text-white rounded-lg text-sm hover:bg-white/10 transition-colors">Cancel</button>
                      </div>
                    </form>
                  )}
                  <div className="space-y-3">
                    {products.map((p:any) => (
                      <div key={p.id} className="glass-light rounded-xl p-4 flex items-center gap-4">
                        <img src={p.primaryImageUrl} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-white text-sm truncate">{p.name}</div>
                          <div className="text-xs text-steel-dark">{p.category} · ${p.price.toLocaleString()} · {p.stock} in stock</div>
                        </div>
                        <span className={`text-xs font-medium capitalize ${statusColor(p.status)}`}>{p.status}</span>
                        <button onClick={() => { setEditProduct(p); setProductForm({ name:p.name, category:p.category, description:p.description||"", price:String(p.price), stock:String(p.stock), specs:p.specs, primaryImageUrl:p.primaryImageUrl, featured:p.featured, status:p.status }); }}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-steel-dark hover:text-white"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => deleteProduct(p.id)} className="p-2 hover:bg-rose-soft/10 rounded-lg transition-colors text-steel-dark hover:text-rose-soft"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ORDERS */}
              {tab === "orders" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Orders</h1>
                  <div className="space-y-3">
                    {orders.map((o:any) => (
                      <div key={o.id} className="glass-light rounded-xl p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-semibold text-white">{o.customerName || `Order #${o.id}`}</div>
                            <div className="text-xs text-steel-dark">{o.customerEmail} · {new Date(o.createdAt).toLocaleDateString()}</div>
                          </div>
                          <div className="text-xl font-bold text-white">${o.totalAmount.toLocaleString()}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-steel-dark">Status:</span>
                          {["pending","processing","shipped","delivered","cancelled"].map(s => (
                            <button key={s} onClick={() => updateOrderStatus(o.id, s)}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${o.status === s ? "bg-accent/20 text-accent" : "bg-white/5 text-steel-dark hover:bg-white/10"}`}>
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* PORTFOLIO */}
              {tab === "portfolio" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Portfolio Projects</h1>
                  <div className="space-y-3">
                    {projects.map((p:any) => (
                      <div key={p.id} className="glass-light rounded-xl p-4 flex items-center gap-4">
                        <img src={p.imageUrl} alt="" className="w-20 h-14 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-white text-sm">{p.title}</div>
                          <div className="text-xs text-steel-dark">{p.clientType} · {p.completedAt?.slice(0,4)}</div>
                        </div>
                        <button onClick={() => deleteProject(p.id)} className="p-2 hover:bg-rose-soft/10 rounded-lg transition-colors text-steel-dark hover:text-rose-soft"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* INQUIRIES */}
              {tab === "inquiries" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Contact Inquiries</h1>
                  <div className="space-y-3">
                    {inquiries.map((q:any) => (
                      <div key={q.id} className={`glass-light rounded-xl p-5 border-l-4 ${q.status==="new" ? "border-accent" : "border-transparent"}`}>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-semibold text-white">{q.name} <span className={`text-xs font-medium ml-2 capitalize ${statusColor(q.status)}`}>{q.status}</span></div>
                            <div className="text-xs text-steel-dark">{q.email} · {new Date(q.createdAt).toLocaleDateString()}</div>
                          </div>
                          <div className="flex gap-1">
                            {q.status === "new" && <button onClick={() => updateInquiryStatus(q.id, "read")} className="p-1.5 hover:bg-white/10 rounded-lg text-steel-dark hover:text-white"><Eye className="w-4 h-4" /></button>}
                            {q.status === "read" && <button onClick={() => updateInquiryStatus(q.id, "replied")} className="p-1.5 hover:bg-emerald-soft/10 rounded-lg text-steel-dark hover:text-emerald-soft"><Check className="w-4 h-4" /></button>}
                            <button onClick={() => deleteInquiry(q.id)} className="p-1.5 hover:bg-rose-soft/10 rounded-lg text-steel-dark hover:text-rose-soft"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <div className="text-sm font-medium text-white mb-1">{q.subject}</div>
                        <p className="text-sm text-steel-dark leading-relaxed">{q.message}</p>
                      </div>
                    ))}
                    {inquiries.length === 0 && <p className="text-steel-dark text-center py-12">No inquiries yet.</p>}
                  </div>
                </motion.div>
              )}

              {/* TESTIMONIALS */}
              {tab === "testimonials" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Testimonials</h1>
                  <div className="space-y-3">
                    {testimonials.map((t:any) => (
                      <div key={t.id} className="glass-light rounded-xl p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-semibold text-white">{t.clientName}</div>
                            <div className="text-xs text-steel-dark">{t.clientTitle}</div>
                          </div>
                          <button onClick={() => deleteTestimonial(t.id)} className="p-2 hover:bg-rose-soft/10 rounded-lg text-steel-dark hover:text-rose-soft"><Trash2 className="w-4 h-4" /></button>
                        </div>
                        <div className="flex gap-0.5 mb-2">{[...Array(t.rating)].map((_,j)=><Star key={j} className="w-3 h-3 fill-amber-soft text-amber-soft" />)}</div>
                        <p className="text-sm text-steel-dark italic">"{t.content}"</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* SETTINGS */}
              {tab === "settings" && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                  <h1 className="text-3xl font-bold mb-8 text-white">Site Settings</h1>
                  <div className="glass-light rounded-xl p-6 space-y-4">
                    {Object.entries(settings).map(([key, value]) => (
                      <div key={key}>
                        <label className="text-xs text-steel-dark uppercase tracking-wider font-medium block mb-1.5">{key.replace(/_/g," ")}</label>
                        <input value={String(value)} onChange={e => setSettings((p:any) => ({...p, [key]: e.target.value}))}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-accent/50 focus:outline-none" />
                      </div>
                    ))}
                    <button onClick={saveSettings} className="px-6 py-3 bg-accent text-obsidian font-bold rounded-lg hover:bg-accent-glow transition-colors text-sm">
                      Save Settings
                    </button>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

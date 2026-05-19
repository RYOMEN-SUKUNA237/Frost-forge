import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, ShieldCheck, Cpu, PenTool, Star, Send, Phone, Mail, MapPin, ChevronDown, Snowflake, Zap, ThermometerSnowflake, Award } from "lucide-react";

type Product = { id: number; name: string; category: string; description: string; price: number; stock: number; specs: string; primaryImageUrl: string; featured: number; };
type Project = { id: number; title: string; description: string; clientType: string; clientName: string; completedAt: string; imageUrl: string; };
type Testimonial = { id: number; clientName: string; clientTitle: string; content: string; rating: number; };

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id={id} ref={ref} className={className}>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </section>
  );
}

export default function LandingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [showAllProducts, setShowAllProducts] = useState(false);

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(setProducts).catch(() => {});
    fetch("/api/portfolio").then(r => r.json()).then(setProjects).catch(() => {});
    fetch("/api/testimonials?featured=1").then(r => r.json()).then(setTestimonials).catch(() => {});
  }, []);

  const categories = ["All", "Residential", "Commercial", "Wine Cellars", "Deep Freezers"];
  const filtered = selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory);
  const displayedProducts = showAllProducts ? filtered : filtered.slice(0, 6);

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("sending");
    try {
      await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(contactForm) });
      setContactStatus("sent");
      setContactForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setContactStatus("idle"), 4000);
    } catch { setContactStatus("error"); }
  };

  const specs = selectedProduct ? (() => { try { return JSON.parse(selectedProduct.specs); } catch { return {}; } })() : {};

  return (
    <>
      {/* ===== HERO ===== */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero.png" alt="Premium Refrigeration" className="w-full h-full object-cover opacity-30 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-obsidian/80" />
        </div>

        {/* Floating frost particles */}
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div key={i} className="absolute" initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0], y: [-20, -120], x: [0, (i % 2 ? 30 : -30)] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
              style={{ left: `${15 + i * 14}%`, top: `${60 + (i % 3) * 10}%` }}>
              <Snowflake className="w-4 h-4 text-accent/30" />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-center max-w-5xl px-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-medium mb-8">
            <Snowflake className="w-4 h-4" /> Premium Cooling Since 2018
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05]">
            Precision Cooling. <br />
            <span className="text-gradient">Uncompromising Luxury.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-steel-dark mb-12 max-w-2xl mx-auto leading-relaxed">
            Architectural-grade refrigeration for elite homes and commercial pursuits. Built to preserve, designed to inspire.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-white text-obsidian font-semibold tracking-wide hover:bg-steel transition-all flex items-center justify-center gap-2 rounded-sm group">
              Explore Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 border border-white/20 text-white font-semibold tracking-wide hover:bg-white/5 transition-all rounded-sm">
              Get a Quote
            </button>
          </motion.div>
        </div>

        <motion.button onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-steel-dark hover:text-white transition-colors">
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </section>

      {/* ===== VALUE PROPS ===== */}
      <Section id="categories" className="py-24 bg-obsidian relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Frost & Forge</h2>
            <p className="text-steel-dark max-w-xl mx-auto">Industry-leading cooling technology meets meticulous craftsmanship.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Lifetime Warranty", desc: "Industry-leading protection on all sealed systems and compressors." },
              { icon: Cpu, title: "Smart-Cooling AI", desc: "AI-driven temperature regulation for optimal energy efficiency." },
              { icon: PenTool, title: "White-Glove Install", desc: "Expert architectural integration and seamless flush installation." },
              { icon: ThermometerSnowflake, title: "Precision Zones", desc: "Independent temperature zones with ±0.5°F accuracy." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group p-8 glass-light rounded-lg hover:border-accent/30 transition-all duration-500 text-center">
                <div className="w-14 h-14 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/20 transition-all">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-3 text-white">{item.title}</h3>
                <p className="text-steel-dark text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== PRODUCTS ===== */}
      <Section id="products" className="py-24 bg-charcoal/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Collection</h2>
            <p className="text-steel-dark max-w-xl mx-auto">Premium cooling solutions engineered for perfection.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setSelectedCategory(cat); setShowAllProducts(false); }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat ? "bg-accent text-obsidian" : "bg-white/5 text-steel-dark hover:text-white hover:bg-white/10 border border-white/5"}`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group glass-light rounded-lg overflow-hidden hover:border-accent/30 transition-all duration-500 flex flex-col cursor-pointer"
                onClick={() => setSelectedProduct(product)}>
                <div className="relative aspect-[4/5] overflow-hidden bg-obsidian">
                  <img src={product.primaryImageUrl} alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                  {product.featured === 1 && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-accent/90 text-obsidian text-xs font-bold rounded-full flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Featured
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-semibold tracking-wider text-accent mb-2 uppercase">{product.category}</div>
                  <h3 className="text-lg font-medium text-white mb-2 leading-tight">{product.name}</h3>
                  <p className="text-steel-dark text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">${product.price.toLocaleString()}</span>
                    <span className="text-xs text-steel-dark">{product.stock > 0 ? `${product.stock} in stock` : "Made to order"}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filtered.length > 6 && !showAllProducts && (
            <div className="mt-12 text-center">
              <button onClick={() => setShowAllProducts(true)}
                className="px-8 py-3 bg-accent text-obsidian font-semibold rounded-full hover:bg-accent-glow transition-all">
                See All Products ({filtered.length})
              </button>
            </div>
          )}
        </div>
      </Section>

      {/* ===== PRODUCT DETAIL MODAL ===== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setSelectedProduct(null)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative glass rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors text-xl">
              ×
            </button>
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 aspect-square lg:aspect-auto overflow-hidden rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none">
                <img src={selectedProduct.primaryImageUrl} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                <div className="text-xs font-semibold tracking-[0.2em] text-accent uppercase mb-3">{selectedProduct.category}</div>
                <h2 className="text-3xl font-bold mb-4 text-white">{selectedProduct.name}</h2>
                <p className="text-steel-dark mb-6 leading-relaxed">{selectedProduct.description}</p>
                <div className="text-2xl font-bold text-white mb-6">${selectedProduct.price.toLocaleString()}</div>
                <div className="border-t border-white/10 pt-6 mb-6">
                  <h3 className="text-sm font-semibold text-white tracking-widest uppercase mb-4">Specifications</h3>
                  <div className="space-y-2">
                    {Object.entries(specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 px-3 bg-white/5 rounded text-sm">
                        <span className="text-steel-dark capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                        <span className="text-white font-mono">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={() => { setSelectedProduct(null); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="w-full py-4 bg-white text-obsidian font-bold tracking-widest uppercase hover:bg-steel transition-colors rounded-sm">
                  Request Quote
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ===== PORTFOLIO ===== */}
      <Section id="portfolio" className="py-24 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Masterpiece Installations</h2>
            <p className="text-steel-dark max-w-xl mx-auto">Where cutting-edge technology meets flawless architectural design.</p>
          </div>
          <div className="space-y-24">
            {projects.map((project, idx) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.8 }}
                className={`flex flex-col ${idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 items-center`}>
                <div className="w-full md:w-3/5 overflow-hidden rounded-lg group">
                  <img src={project.imageUrl} alt={project.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <div className="w-full md:w-2/5 flex flex-col justify-center">
                  <div className="text-xs font-semibold tracking-[0.2em] text-accent uppercase mb-4">
                    {project.clientType} &bull; {project.completedAt.slice(0, 4)}
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                  {project.clientName && <p className="text-sm text-steel-dark mb-4 italic">{project.clientName}</p>}
                  <p className="text-steel-dark mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-accent" />
                    <span className="text-sm text-steel-dark">Featured Installation</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== STATS BAR ===== */}
      <section className="py-16 border-y border-white/5 bg-charcoal/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Installations" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "15+", label: "Countries Served" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl md:text-4xl font-bold text-gradient-warm mb-2">{stat.value}</div>
                <div className="text-sm text-steel-dark">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <Section id="testimonials" className="py-24 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-steel-dark max-w-xl mx-auto">Trusted by architects, chefs, and collectors worldwide.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-light rounded-xl p-8 flex flex-col">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-soft text-amber-soft" />)}
                </div>
                <p className="text-steel text-sm leading-relaxed mb-6 flex-1 italic">"{t.content}"</p>
                <div>
                  <div className="font-semibold text-white text-sm">{t.clientName}</div>
                  <div className="text-xs text-steel-dark">{t.clientTitle}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== CONTACT ===== */}
      <Section id="contact" className="py-24 bg-charcoal/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Build Something Extraordinary</h2>
              <p className="text-steel-dark mb-10 leading-relaxed">
                Whether you need a single residential unit or a full commercial kitchen overhaul, our team of experts is ready to help bring your vision to life.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "+1 (800) 555-COOL" },
                  { icon: Mail, label: "info@frostandforge.com" },
                  { icon: MapPin, label: "1200 Arctic Blvd, Suite 400, New York, NY 10001" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-steel-dark text-sm pt-2">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <form onSubmit={handleContact} className="glass-light rounded-xl p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input type="text" placeholder="Your Name" required value={contactForm.name}
                  onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none transition-colors text-sm" />
                <input type="email" placeholder="Email Address" required value={contactForm.email}
                  onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none transition-colors text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone (optional)" value={contactForm.phone}
                  onChange={e => setContactForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none transition-colors text-sm" />
                <input type="text" placeholder="Subject" required value={contactForm.subject}
                  onChange={e => setContactForm(p => ({ ...p, subject: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none transition-colors text-sm" />
              </div>
              <textarea placeholder="Your Message" required rows={5} value={contactForm.message}
                onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-steel-dark/60 focus:border-accent/50 focus:outline-none transition-colors text-sm resize-none" />
              <button type="submit" disabled={contactStatus === "sending"}
                className="w-full py-4 bg-accent text-obsidian font-bold tracking-wider uppercase hover:bg-accent-glow transition-colors rounded-lg flex items-center justify-center gap-2 disabled:opacity-50">
                {contactStatus === "sending" ? "Sending..." : contactStatus === "sent" ? "✓ Message Sent!" : <><Send className="w-4 h-4" /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}

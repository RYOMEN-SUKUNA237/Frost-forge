import { Link, useLocation } from "react-router-dom";
import { Snowflake, Menu, X, ArrowUp } from "lucide-react";
import { cn } from "../lib/utils";
import { useState, useEffect } from "react";

export function Navbar({ className }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Track active section
      const sections = ["hero", "categories", "products", "portfolio", "testimonials", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "products", label: "Products" },
    { id: "portfolio", label: "Portfolio" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500",
      scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent",
      className
    )}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2.5 group"
        >
          <Snowflake className="w-8 h-8 text-accent group-hover:rotate-90 transition-transform duration-700 ease-in-out" />
          <span className="font-display font-semibold text-xl tracking-widest uppercase text-white">
            Frost & Forge
          </span>
        </button>
        
        <nav className="hidden md:flex gap-1 text-sm font-medium tracking-wide">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "px-4 py-2 rounded-full transition-all duration-300",
                activeSection === link.id
                  ? "text-white bg-white/10"
                  : "text-steel-dark hover:text-white hover:bg-white/5"
              )}
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/admin"
            className="ml-4 px-5 py-2 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-all duration-300 font-semibold"
          >
            Admin
          </Link>
        </nav>
        
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden overflow-hidden transition-all duration-500 glass",
        isOpen ? "max-h-96 border-t border-white/5" : "max-h-0"
      )}>
        <div className="px-6 py-6 space-y-1">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "block w-full text-left px-4 py-3 rounded-lg transition-all",
                activeSection === link.id
                  ? "text-white bg-white/10"
                  : "text-steel-dark hover:text-white hover:bg-white/5"
              )}
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/admin"
            className="block w-full text-left px-4 py-3 rounded-lg text-accent hover:bg-accent/10 transition-all font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Admin Dashboard
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-charcoal/50">
      {/* Back to top */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-charcoal border border-white/10 flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all group"
        >
          <ArrowUp className="w-5 h-5 text-steel-dark group-hover:text-accent transition-colors" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Snowflake className="w-6 h-6 text-accent" />
              <span className="font-display font-semibold text-lg tracking-widest uppercase text-white">
                Frost & Forge
              </span>
            </div>
            <p className="text-steel-dark text-sm leading-relaxed max-w-sm">
              Architectural-grade refrigeration for elite homes and commercial pursuits. 
              Built to preserve, designed to inspire. Since 2018.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-steel-dark">
              <li><button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Products</button></li>
              <li><button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Portfolio</button></li>
              <li><button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Testimonials</button></li>
              <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-steel-dark">
              <li>info@frostandforge.com</li>
              <li>+1 (800) 555-COOL</li>
              <li>1200 Arctic Blvd, Suite 400<br />New York, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-steel-dark text-xs">
            &copy; {new Date().getFullYear()} Frost & Forge Cooling Systems. All rights reserved.
          </p>
          <p className="text-xs text-steel-dark/50">
            Excellence in Commercial and Residential Climate Control
          </p>
        </div>
      </div>
    </footer>
  );
}

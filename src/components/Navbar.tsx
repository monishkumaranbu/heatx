import { useState, useEffect } from "react";
import { Leaf, Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass-card border-b border-border/50" : "bg-transparent"}`}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-primary" />
          <span className="font-display font-bold text-lg text-foreground">UrbanGreen</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Heat Map", "Solutions", "Data", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </a>
          ))}
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden glass-card border-t border-border/50 px-6 py-4 space-y-3">
          {["Heat Map", "Solutions", "Data", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="block text-sm font-body text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

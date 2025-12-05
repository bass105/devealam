import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ["hero", "about", "gallery", "members", "programs", "contact"];
      for (const section of sections) {
        const element = document.querySelector(`#${section}`);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang", href: "#about" },
    { label: "Galeri", href: "#gallery" },
    { label: "Tim", href: "#members" },
    { label: "Program", href: "#programs" },
    { label: "Kontak", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-effect-strong border-b border-primary/20 shadow-lg shadow-primary/5"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary blur-xl opacity-60 animate-pulse rounded-full" />
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary via-accent to-secondary rounded-lg flex items-center justify-center neon-border">
                  <span className="font-orbitron font-bold text-lg sm:text-xl text-primary-foreground">
                    BES
                  </span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                  <div className="absolute inset-0 led-dot bg-cyan-400" style={{ animationDelay: "0s" }} />
                </div>
              </div>
              <div>
                <h1 className="font-orbitron font-bold text-base sm:text-lg text-foreground tracking-wide">
                  BADAN EKSEKUTIF SISWA
                </h1>
                <p className="text-xs text-primary hidden sm:block font-rajdhani">
                  <Zap className="inline w-3 h-3 mr-1" />
                  Memimpin dengan Inovasi
                </p>
              </div>
            </motion.div>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Button
                      variant="ghost"
                      onClick={() => scrollToSection(item.href)}
                      className={`font-rajdhani font-medium text-base relative group px-4 py-2 transition-all duration-300 ${
                        isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                      }`}
                      data-testid={`nav-link-${item.label.toLowerCase()}`}
                    >
                      {item.label}
                      <motion.span 
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary via-accent to-secondary rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: isActive ? "80%" : 0 }}
                        whileHover={{ width: "80%" }}
                        transition={{ duration: 0.3 }}
                      />
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                          layoutId="activeNav"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </Button>
                  </motion.div>
                );
              })}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden relative"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-primary" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </motion.div>
            </Button>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: isScrolled
              ? "linear-gradient(90deg, transparent, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--primary)), transparent)"
              : "transparent",
          }}
          animate={{ opacity: isScrolled ? 1 : 0 }}
        />
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-background/98 backdrop-blur-xl cyber-grid"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="led-dot-small"
                  style={{
                    backgroundColor: ["#a855f7", "#22d3ee", "#ec4899", "#a855f7", "#22d3ee"][i],
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                />
              ))}
            </div>
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="led-dot-small"
                  style={{
                    backgroundColor: ["#22d3ee", "#ec4899", "#a855f7", "#22d3ee", "#ec4899"][i],
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                />
              ))}
            </div>

            <div className="relative h-full flex flex-col items-center justify-center space-y-6 px-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.9 }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => scrollToSection(item.href)}
                    className={`font-orbitron font-semibold text-2xl relative ${
                      activeSection === item.href.slice(1) 
                        ? "text-primary neon-text" 
                        : "text-foreground"
                    }`}
                    data-testid={`nav-link-mobile-${item.label.toLowerCase()}`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {activeSection === item.href.slice(1) && (
                      <motion.div
                        className="absolute inset-0 bg-primary/20 rounded-lg neon-border -z-0"
                        layoutId="activeMobileNav"
                      />
                    )}
                  </Button>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary" />
                <Zap className="w-4 h-4 text-primary" />
                <span className="font-rajdhani text-xs text-muted-foreground">BES 2024</span>
                <Zap className="w-4 h-4 text-primary" />
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-primary" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

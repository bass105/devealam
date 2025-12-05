import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Zap, Heart, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const quickLinks = [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Galeri", href: "#gallery" },
    { label: "Tim Organisasi", href: "#members" },
    { label: "Program Kerja", href: "#programs" },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-500 hover:border-pink-500",
      glow: "hover:shadow-pink-500/50",
    },
    {
      icon: Twitter,
      href: "#",
      label: "Twitter",
      color: "hover:text-blue-400 hover:border-blue-400",
      glow: "hover:shadow-blue-400/50",
    },
    {
      icon: Youtube,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-500 hover:border-red-500",
      glow: "hover:shadow-red-500/50",
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-cyber-dark border-t border-primary/20 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-10" />
      
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-48 h-48 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--secondary) / 0.1) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary blur-xl opacity-60 animate-pulse rounded-full" />
                <div className="relative w-14 h-14 bg-gradient-to-br from-primary via-accent to-secondary rounded-lg flex items-center justify-center neon-border">
                  <span className="font-orbitron font-bold text-xl text-primary-foreground">
                    BES
                  </span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                  <div className="absolute inset-0 led-dot bg-cyan-400" />
                </div>
              </div>
              <div>
                <h3 className="font-orbitron font-bold text-lg text-foreground">
                  BES
                </h3>
                <p className="font-rajdhani text-xs text-primary">
                  Badan Eksekutif Siswa
                </p>
              </div>
            </div>
            <p className="font-rajdhani text-sm text-muted-foreground leading-relaxed mb-4">
              Organisasi siswa yang berkomitmen untuk mengembangkan potensi dan
              kepemimpinan generasi muda.
            </p>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: ["#a855f7", "#22d3ee", "#ec4899", "#a855f7", "#22d3ee"][i],
                    animation: "led-blink 1.5s ease-in-out infinite",
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Tautan Cepat
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => scrollToSection(link.href)}
                    className="font-rajdhani text-sm text-muted-foreground hover:text-primary p-0 h-auto justify-start group"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 overflow-hidden">
                      <ExternalLink className="w-3 h-3 mr-1" />
                    </span>
                    {link.label}
                  </Button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-secondary" />
              Kontak
            </h4>
            <ul className="space-y-4">
              {[
                { icon: Mail, text: "bes@sekolah.sch.id", color: "text-primary" },
                { icon: Phone, text: "+62 812-3456-7890", color: "text-secondary" },
                { icon: MapPin, text: "Jl. Pendidikan No. 123, Jakarta", color: "text-accent" },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start space-x-3 group"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`mt-0.5 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-rajdhani text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              Newsletter
            </h4>
            <p className="font-rajdhani text-sm text-muted-foreground mb-4">
              Dapatkan update terbaru tentang kegiatan kami
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Email Anda"
                  className="font-rajdhani bg-card/30 border-primary/30 focus:border-primary backdrop-blur-sm pr-4"
                  data-testid="input-newsletter-email"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary animate-led-blink" />
              </div>
              <Button
                type="submit"
                className="w-full font-rajdhani font-semibold bg-gradient-to-r from-primary via-accent to-secondary hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 cursor-glow"
                data-testid="button-subscribe"
              >
                <Zap className="w-4 h-4 mr-2" />
                Berlangganan
              </Button>
            </form>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-primary/20 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="font-rajdhani text-sm text-muted-foreground text-center md:text-left flex items-center gap-2">
              <span>&copy; {new Date().getFullYear()} Badan Eksekutif Siswa.</span>
              <span className="hidden sm:inline">Made with</span>
              <Heart className="w-4 h-4 text-accent animate-pulse hidden sm:inline" />
              <span className="hidden sm:inline">in Indonesia</span>
            </p>

            <div className="flex items-center space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.div
                    key={social.label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`relative group border border-primary/30 ${social.color} ${social.glow} hover:shadow-lg transition-all duration-300`}
                      asChild
                      data-testid={`social-link-${social.label.toLowerCase()}`}
                    >
                      <a href={social.href} aria-label={social.label}>
                        <Icon className="w-5 h-5 relative z-10" />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-50" />
    </footer>
  );
}

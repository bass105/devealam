import { Mail, Phone, MapPin, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const quickLinks = [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Galeri", href: "#gallery" },
    { label: "Struktur Organisasi", href: "#organization" },
    { label: "Program Kerja", href: "#programs" },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-500",
    },
    {
      icon: Twitter,
      href: "#",
      label: "Twitter",
      color: "hover:text-blue-400",
    },
    {
      icon: Youtube,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-500",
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
      className="relative bg-gradient-to-b from-background to-muted/30 border-t border-border/50"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-glow-pulse" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <span className="font-orbitron font-bold text-xl text-primary-foreground">
                    BES
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-orbitron font-bold text-lg text-foreground">
                  BES
                </h3>
                <p className="font-rajdhani text-xs text-muted-foreground">
                  Badan Eksekutif Siswa
                </p>
              </div>
            </div>
            <p className="font-rajdhani text-sm text-muted-foreground leading-relaxed">
              Organisasi siswa yang berkomitmen untuk mengembangkan potensi dan
              kepemimpinan generasi muda.
            </p>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider">
              Tautan Cepat
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Button
                    variant="link"
                    onClick={() => scrollToSection(link.href)}
                    className="font-rajdhani text-sm text-muted-foreground hover:text-primary p-0 h-auto justify-start"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider">
              Kontak
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="font-rajdhani text-sm text-muted-foreground">
                  bes@sekolah.sch.id
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="font-rajdhani text-sm text-muted-foreground">
                  +62 812-3456-7890
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="font-rajdhani text-sm text-muted-foreground">
                  Jl. Pendidikan No. 123, Jakarta
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-base text-foreground mb-4 uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="font-rajdhani text-sm text-muted-foreground mb-4">
              Dapatkan update terbaru tentang kegiatan kami
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input
                type="email"
                placeholder="Email Anda"
                className="font-rajdhani bg-card/50 border-border/50 focus:border-primary"
                data-testid="input-newsletter-email"
              />
              <Button
                type="submit"
                className="w-full font-rajdhani font-semibold bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50"
                data-testid="button-subscribe"
              >
                Berlangganan
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="font-rajdhani text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date().getFullYear()} Badan Eksekutif Siswa. All
              rights reserved.
            </p>

            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="icon"
                    className={`relative group ${social.color} transition-colors hover-elevate`}
                    asChild
                    data-testid={`social-link-${social.label.toLowerCase()}`}
                  >
                    <a href={social.href} aria-label={social.label}>
                      <Icon className="w-5 h-5" />
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-md opacity-0 group-hover:opacity-100 blur transition-opacity" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

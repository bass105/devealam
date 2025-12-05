import { useEffect, useRef, useState } from "react";
import { Users, Trophy, Lightbulb, Target, Zap, Shield, Star, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";

function HolographicCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-500" />
      <div className="relative cyber-card rounded-xl overflow-hidden">
        {children}
      </div>
    </motion.div>
  );
}

function StatCard({ 
  icon: Icon, 
  value, 
  label, 
  color, 
  suffix = "", 
  index 
}: { 
  icon: React.ElementType; 
  value: number; 
  label: string; 
  color: string; 
  suffix?: string;
  index: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const increment = value / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        current = value;
        clearInterval(timer);
      }
      setCount(Math.floor(current));
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="relative p-6 bg-card/30 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-3 group overflow-hidden cursor-glow"
        data-testid={`stat-card-${index}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="led-corner top-left" />
        <div className="led-corner top-right" />
        <div className="led-corner bottom-left" />
        <div className="led-corner bottom-right" />

        <div className="relative flex flex-col items-center text-center space-y-4">
          <motion.div 
            className={`relative p-4 rounded-xl bg-gradient-to-br ${color}`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
            <Icon className="w-8 h-8 text-white relative z-10" />
            <div className="absolute inset-0 blur-xl bg-current opacity-50 rounded-xl" />
          </motion.div>
          
          <div>
            <motion.div 
              className="font-orbitron font-bold text-4xl text-gradient-cyber mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {count}
              {suffix}
            </motion.div>
            <div className="font-rajdhani font-medium text-base text-muted-foreground">
              {label}
            </div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.2 }}
        />
      </Card>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      icon: Users,
      value: 150,
      label: "Anggota Aktif",
      color: "from-primary to-primary/70",
    },
    {
      icon: Trophy,
      value: 25,
      label: "Prestasi Diraih",
      color: "from-secondary to-secondary/70",
    },
    {
      icon: Lightbulb,
      value: 40,
      label: "Program Inovatif",
      color: "from-accent to-accent/70",
    },
    {
      icon: Target,
      value: 95,
      label: "Tingkat Kepuasan",
      color: "from-chart-4 to-chart-4/70",
      suffix: "%",
    },
  ];

  const features = [
    { icon: Zap, text: "Inovasi Berkelanjutan" },
    { icon: Shield, text: "Integritas Tinggi" },
    { icon: Star, text: "Prestasi Gemilang" },
    { icon: Rocket, text: "Visi Masa Depan" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-cyber-gradient relative overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
      
      <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-primary animate-led-blink" />
      <div className="absolute top-40 right-20 w-2 h-2 rounded-full bg-secondary animate-led-blink" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-32 left-1/4 w-2 h-2 rounded-full bg-accent animate-led-blink" style={{ animationDelay: "1s" }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="font-rajdhani text-sm text-primary">Tentang Kami</span>
          </motion.div>
          
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-6 uppercase tracking-wider">
            Tentang{" "}
            <span className="text-gradient-cyber neon-text">BES</span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Organisasi siswa yang berkomitmen untuk mengembangkan kepemimpinan,
            kreativitas, dan karakter para siswa melalui berbagai program inovatif
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <feature.icon className="w-4 h-4 text-primary" />
                <span className="font-rajdhani text-sm text-foreground">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <HolographicCard delay={0.2}>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-secondary animate-led-blink" />
                </div>
                <h3 className="font-orbitron font-bold text-2xl text-foreground">
                  Visi Kami
                </h3>
              </div>
              <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
                Menjadi organisasi siswa terdepan yang mampu menghasilkan pemimpin
                masa depan yang berintegritas, inovatif, dan berdedikasi untuk
                kemajuan pendidikan dan masyarakat.
              </p>
              <div className="mt-6 flex gap-2">
                <div className="flex-1 h-1 rounded-full bg-gradient-to-r from-secondary to-transparent" />
                <div className="flex-1 h-1 rounded-full bg-gradient-to-l from-secondary to-transparent opacity-50" />
              </div>
            </div>
          </HolographicCard>

          <HolographicCard delay={0.4}>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent animate-led-blink" />
                </div>
                <h3 className="font-orbitron font-bold text-2xl text-foreground">
                  Misi Kami
                </h3>
              </div>
              <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
                Mengembangkan potensi siswa melalui program-program berkualitas,
                membangun kultur kepemimpinan yang kuat, dan menciptakan lingkungan
                sekolah yang kondusif untuk pertumbuhan akademik dan karakter.
              </p>
              <div className="mt-6 flex gap-2">
                <div className="flex-1 h-1 rounded-full bg-gradient-to-r from-accent to-transparent" />
                <div className="flex-1 h-1 rounded-full bg-gradient-to-l from-accent to-transparent opacity-50" />
              </div>
            </div>
          </HolographicCard>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Users, Trophy, Lightbulb, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });
      }, stepDuration);
    });
  }, [isVisible]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Tentang <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">BES</span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Organisasi siswa yang berkomitmen untuk mengembangkan kepemimpinan,
            kreativitas, dan karakter para siswa melalui berbagai program inovatif
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className={`p-6 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 group ${
                  isVisible ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`stat-card-${index}`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`relative p-4 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                    <Icon className="w-8 h-8 text-white relative z-10" />
                  </div>
                  
                  <div>
                    <div className="font-orbitron font-bold text-4xl text-foreground mb-2">
                      {counts[index]}
                      {stat.suffix || ""}
                    </div>
                    <div className="font-rajdhani font-medium text-base text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 hover:border-secondary/50 transition-all duration-300 hover-elevate">
            <h3 className="font-orbitron font-bold text-2xl text-foreground mb-4 flex items-center">
              <div className="w-2 h-8 bg-gradient-to-b from-secondary to-secondary/50 rounded-full mr-3" />
              Visi Kami
            </h3>
            <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
              Menjadi organisasi siswa terdepan yang mampu menghasilkan pemimpin
              masa depan yang berintegritas, inovatif, dan berdedikasi untuk
              kemajuan pendidikan dan masyarakat.
            </p>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 hover:border-accent/50 transition-all duration-300 hover-elevate">
            <h3 className="font-orbitron font-bold text-2xl text-foreground mb-4 flex items-center">
              <div className="w-2 h-8 bg-gradient-to-b from-accent to-accent/50 rounded-full mr-3" />
              Misi Kami
            </h3>
            <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
              Mengembangkan potensi siswa melalui program-program berkualitas,
              membangun kultur kepemimpinan yang kuat, dan menciptakan lingkungan
              sekolah yang kondusif untuk pertumbuhan akademik dan karakter.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

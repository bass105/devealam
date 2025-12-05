import { useEffect, useRef, useState, useMemo } from "react";
import { ChevronDown, Sparkles, Zap, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroBackground from "@assets/generated_images/futuristic_hero_background.png";

function CyberParticle({ delay, leftPosition }: { delay: number; leftPosition: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 1, 0],
        y: [-20, -100],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
      style={{
        left: `${leftPosition}%`,
        bottom: 0,
        boxShadow: "0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))",
      }}
    />
  );
}

function HexagonGrid() {
  return (
    <div className="absolute inset-0 opacity-20 hexagon-bg" />
  );
}

function DataLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          style={{
            top: `${15 + i * 15}%`,
            left: 0,
            right: 0,
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: [0, 0.5, 0] }}
          transition={{
            duration: 4,
            delay: i * 0.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function GlowingOrbs() {
  return (
    <>
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)",
          top: "10%",
          left: "-10%",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--secondary) / 0.25) 0%, transparent 70%)",
          bottom: "20%",
          right: "-5%",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--accent) / 0.2) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function FloatingIcons() {
  const icons = [
    { Icon: Zap, delay: 0, x: "10%", y: "20%" },
    { Icon: Shield, delay: 0.5, x: "85%", y: "30%" },
    { Icon: Users, delay: 1, x: "15%", y: "70%" },
    { Icon: Sparkles, delay: 1.5, x: "80%", y: "65%" },
  ];

  return (
    <>
      {icons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [0.8, 1, 0.8],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative">
            <Icon className="w-8 h-8 text-primary/50" />
            <div className="absolute inset-0 blur-lg">
              <Icon className="w-8 h-8 text-primary" />
            </div>
          </div>
        </motion.div>
      ))}
    </>
  );
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const particlePositions = useMemo(() => 
    Array.from({ length: 15 }, () => Math.random() * 100), 
  []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    const colors = [
      "rgba(168, 85, 247, 0.8)",
      "rgba(34, 211, 238, 0.8)",
      "rgba(236, 72, 153, 0.6)",
    ];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.fillStyle = "rgba(5, 5, 16, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 4
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fill();

        particles.forEach((otherParticle, j) => {
          if (i === j) return;
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            const opacity = 0.15 * (1 - distance / 150);
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cyber-dark"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`,
          transition: "transform 0.3s ease-out",
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      
      <HexagonGrid />
      <DataLines />
      <GlowingOrbs />
      <FloatingIcons />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="absolute top-4 left-4 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="led-dot"
            style={{
              backgroundColor: ["#a855f7", "#22d3ee", "#ec4899"][i],
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute top-4 right-4 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="led-dot"
            style={{
              backgroundColor: ["#22d3ee", "#ec4899", "#a855f7"][i],
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute top-1/4 left-8 w-px h-32 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
      <div className="absolute top-1/3 right-8 w-px h-40 bg-gradient-to-b from-transparent via-secondary to-transparent opacity-50" />

      {particlePositions.map((position, i) => (
        <CyberParticle key={i} delay={i * 0.3} leftPosition={position} />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full glass-effect neon-border mb-8">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="font-rajdhani font-semibold text-sm text-primary tracking-wider">
              ORGANISASI SISWA TERDEPAN
            </span>
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          </div>
        </motion.div>

        <motion.h1
          className="font-orbitron font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-8 tracking-wider uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <span className="text-gradient-cyber block mb-2 neon-text">
            Badan Eksekutif
          </span>
          <span className="text-foreground relative">
            Siswa
            <motion.span
              className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-xl -z-10"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="font-rajdhani text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Memimpin dengan inovasi, berdedikasi untuk menciptakan masa depan
          pendidikan yang lebih baik melalui{" "}
          <span className="text-primary font-semibold">kepemimpinan visioner</span> dan{" "}
          <span className="text-secondary font-semibold">kolaboratif</span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <Button
            size="lg"
            className="font-rajdhani font-semibold text-lg px-10 py-7 bg-gradient-to-r from-primary via-accent to-secondary relative overflow-hidden group cursor-glow"
            onClick={() => {
              const aboutSection = document.querySelector("#about");
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            data-testid="button-explore"
          >
            <span className="relative z-10">Jelajahi Lebih Lanjut</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-secondary via-accent to-primary"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="font-rajdhani font-semibold text-lg px-10 py-7 border-2 border-primary/50 hover:border-primary backdrop-blur-sm neon-border transition-all duration-300 hover:scale-105"
            onClick={() => {
              const contactSection = document.querySelector("#contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            data-testid="button-contact"
          >
            Hubungi Kami
          </Button>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            { value: "40+", label: "Anggota Aktif" },
            { value: "25+", label: "Program Kerja" },
            { value: "100%", label: "Dedikasi" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
            >
              <div className="font-orbitron text-3xl sm:text-4xl font-bold text-gradient-cyber mb-1">
                {stat.value}
              </div>
              <div className="font-rajdhani text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer bg-transparent border-none p-4 rounded-full neon-border"
        aria-label="Scroll to next section"
        data-testid="button-scroll-down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </motion.button>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
    </section>
  );
}

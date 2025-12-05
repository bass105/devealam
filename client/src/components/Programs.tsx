import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock, Zap, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion, useInView } from "framer-motion";
import type { WorkProgram } from "@shared/schema";

const placeholderPrograms = [
  {
    id: "1",
    title: "Pelatihan Kepemimpinan",
    description:
      "Program pengembangan kemampuan kepemimpinan untuk seluruh anggota BES melalui workshop intensif dan mentoring",
    status: "completed",
    date: "Januari 2024",
    order: 1,
  },
  {
    id: "2",
    title: "Festival Budaya Sekolah",
    description:
      "Penyelenggaraan festival seni dan budaya tahunan yang melibatkan seluruh siswa dalam berbagai pertunjukan kreatif",
    status: "completed",
    date: "Februari 2024",
    order: 2,
  },
  {
    id: "3",
    title: "Kampanye Peduli Lingkungan",
    description:
      "Gerakan hijau untuk meningkatkan kesadaran lingkungan dengan program daur ulang dan penghijauan sekolah",
    status: "in-progress",
    date: "Maret 2024",
    order: 3,
  },
  {
    id: "4",
    title: "Kompetisi Inovasi Siswa",
    description:
      "Lomba proyek inovatif untuk mendorong kreativitas dan kemampuan problem-solving siswa",
    status: "in-progress",
    date: "April 2024",
    order: 4,
  },
  {
    id: "5",
    title: "Bakti Sosial Komunitas",
    description:
      "Program pengabdian masyarakat dengan kegiatan sosial untuk membantu komunitas sekitar sekolah",
    status: "planned",
    date: "Mei 2024",
    order: 5,
  },
  {
    id: "6",
    title: "Tech & Innovation Expo",
    description:
      "Pameran teknologi dan inovasi untuk memperkenalkan perkembangan digital kepada siswa",
    status: "planned",
    date: "Juni 2024",
    order: 6,
  },
];

function TimelineNode({ status, index }: { status: string; index: number }) {
  const statusConfig = getStatusConfig(status);
  const StatusIcon = statusConfig.icon;
  
  return (
    <motion.div
      className={`absolute left-4 md:left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br ${statusConfig.color} border-4 border-background flex items-center justify-center z-20`}
      initial={{ scale: 0, rotate: -180 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
    >
      <StatusIcon className="w-5 h-5 text-white" />
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            "0 0 0 0 hsl(var(--primary) / 0.4)",
            "0 0 0 10px hsl(var(--primary) / 0)",
          ],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.div>
  );
}

function getStatusConfig(status: string) {
  switch (status) {
    case "completed":
      return {
        icon: CheckCircle2,
        color: "from-chart-2 to-chart-2/70",
        textColor: "text-chart-2",
        label: "Selesai",
        glowColor: "hsl(var(--chart-2))",
      };
    case "in-progress":
      return {
        icon: Clock,
        color: "from-chart-4 to-chart-4/70",
        textColor: "text-chart-4",
        label: "Berlangsung",
        glowColor: "hsl(var(--chart-4))",
      };
    default:
      return {
        icon: Circle,
        color: "from-muted to-muted/70",
        textColor: "text-muted-foreground",
        label: "Direncanakan",
        glowColor: "hsl(var(--muted))",
      };
  }
}

function ProgramCard({ 
  program, 
  index, 
  isEven 
}: { 
  program: WorkProgram; 
  index: number; 
  isEven: boolean;
}) {
  const statusConfig = getStatusConfig(program.status);
  const StatusIcon = statusConfig.icon;
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true });

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${isEven ? "md:pr-1/2" : "md:pl-1/2"}`}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      data-testid={`program-${index}`}
    >
      <div className="flex items-start">
        <div
          className={`flex-1 ${
            isEven ? "md:pr-16" : "md:pl-16"
          } pl-16 md:pl-0`}
        >
          <Card
            className={`relative p-6 bg-card/30 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 group overflow-hidden cursor-glow ${
              !isEven ? "md:ml-16" : ""
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="led-corner top-left" />
            <div className="led-corner top-right" />

            <div className="relative">
              <div className="flex items-start justify-between mb-4 gap-4">
                <div className="flex-1">
                  <motion.h3 
                    className="font-orbitron font-bold text-xl text-foreground mb-2 group-hover:text-gradient-cyber transition-all duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {program.title}
                  </motion.h3>
                  <p className="font-rajdhani text-sm text-primary/80 mb-1 flex items-center gap-2">
                    <Zap className="w-3 h-3" />
                    {program.date}
                  </p>
                </div>
                <motion.div
                  className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r ${statusConfig.color} neon-border`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <StatusIcon className="w-4 h-4 text-white" />
                  <span className="font-rajdhani font-semibold text-xs text-white">
                    {statusConfig.label}
                  </span>
                </motion.div>
              </div>

              <p className="font-rajdhani text-base text-muted-foreground leading-relaxed mb-4">
                {program.description}
              </p>

              <motion.div
                className="flex items-center gap-2 text-primary/60 group-hover:text-primary transition-colors"
                whileHover={{ x: 5 }}
              >
                <span className="font-rajdhani text-sm">Lihat Detail</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </div>

            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            />
          </Card>
        </div>
      </div>

      <TimelineNode status={program.status} index={index} />
    </motion.div>
  );
}

export function Programs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { data: programs = placeholderPrograms } = useQuery<WorkProgram[]>({
    queryKey: ["/api/programs"],
  });

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-cyber-gradient relative overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-15" />
      
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <motion.div
        className="absolute left-1/4 top-20 w-32 h-32 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-1/4 bottom-20 w-40 h-40 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--secondary) / 0.2) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border-pink mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-4 h-4 text-accent" />
            <span className="font-rajdhani text-sm text-accent">Roadmap 2024</span>
          </motion.div>

          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Program{" "}
            <span className="text-gradient-cyber neon-text">Kerja</span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Inisiatif dan kegiatan yang dirancang untuk mengembangkan potensi siswa
          </p>

          <div className="flex justify-center gap-6 mt-8">
            {[
              { status: "completed", label: "Selesai" },
              { status: "in-progress", label: "Berlangsung" },
              { status: "planned", label: "Direncanakan" },
            ].map((item, i) => {
              const config = getStatusConfig(item.status);
              return (
                <motion.div
                  key={item.status}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${config.color}`} />
                  <span className="font-rajdhani text-sm text-muted-foreground">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="relative">
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-secondary rounded-full"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ originY: 0 }}
          />
          
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 rounded-full overflow-hidden"
            style={{ transform: "translateX(-50%)" }}
          >
            <motion.div
              className="absolute w-full h-20 bg-gradient-to-b from-white/50 to-transparent"
              animate={{ y: ["-100%", "500%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          <div className="space-y-12">
            {programs.map((program, index) => {
              const isEven = index % 2 === 0;
              return (
                <ProgramCard 
                  key={program.id} 
                  program={program} 
                  index={index} 
                  isEven={isEven} 
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

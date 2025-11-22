import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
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

export function Programs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { data: programs = placeholderPrograms } = useQuery<WorkProgram[]>({
    queryKey: ["/api/programs"],
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "completed":
        return {
          icon: CheckCircle2,
          color: "from-chart-2 to-chart-2/70",
          textColor: "text-chart-2",
          label: "Selesai",
        };
      case "in-progress":
        return {
          icon: Clock,
          color: "from-chart-4 to-chart-4/70",
          textColor: "text-chart-4",
          label: "Berlangsung",
        };
      default:
        return {
          icon: Circle,
          color: "from-muted to-muted/70",
          textColor: "text-muted-foreground",
          label: "Direncanakan",
        };
    }
  };

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Program{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Kerja
            </span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Inisiatif dan kegiatan yang dirancang untuk mengembangkan potensi siswa
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-secondary" />

          <div className="space-y-12">
            {programs.map((program, index) => {
              const statusConfig = getStatusConfig(program.status);
              const StatusIcon = statusConfig.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={program.id}
                  className={`relative ${
                    isEven ? "md:pr-1/2" : "md:pl-1/2"
                  } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                  data-testid={`program-${index}`}
                >
                  <div className="flex items-start">
                    <div
                      className={`flex-1 ${
                        isEven ? "md:pr-12" : "md:pl-12"
                      } pl-12 md:pl-0`}
                    >
                      <Card
                        className={`p-6 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover-elevate ${
                          !isEven ? "md:ml-12" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="font-orbitron font-bold text-xl text-foreground mb-2">
                              {program.title}
                            </h3>
                            <p className="font-rajdhani text-sm text-muted-foreground mb-3">
                              {program.date}
                            </p>
                          </div>
                          <div
                            className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r ${statusConfig.color}`}
                          >
                            <StatusIcon className="w-4 h-4 text-white" />
                            <span className="font-rajdhani font-semibold text-xs text-white">
                              {statusConfig.label}
                            </span>
                          </div>
                        </div>

                        <p className="font-rajdhani text-base text-muted-foreground leading-relaxed">
                          {program.description}
                        </p>
                      </Card>
                    </div>
                  </div>

                  <div
                    className={`absolute left-4 md:left-1/2 top-0 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br ${statusConfig.color} border-4 border-background flex items-center justify-center shadow-lg`}
                  >
                    <StatusIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

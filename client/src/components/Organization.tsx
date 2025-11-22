import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import type { TeamMember } from "@shared/schema";

import presidentImg from "@assets/generated_images/student_president_headshot.png";
import vicePresidentImg from "@assets/generated_images/vice_president_headshot.png";
import secretaryImg from "@assets/generated_images/secretary_headshot.png";
import treasurerImg from "@assets/generated_images/treasurer_headshot.png";
import eventsImg from "@assets/generated_images/events_coordinator_headshot.png";
import mediaImg from "@assets/generated_images/media_coordinator_headshot.png";

const placeholderTeam = [
  {
    id: "1",
    name: "Ahmad Rizki",
    position: "Ketua",
    division: "Kepemimpinan",
    photo: presidentImg,
    order: 1,
  },
  {
    id: "2",
    name: "Siti Rahma",
    position: "Wakil Ketua",
    division: "Kepemimpinan",
    photo: vicePresidentImg,
    order: 2,
  },
  {
    id: "3",
    name: "Budi Santoso",
    position: "Sekretaris",
    division: "Administrasi",
    photo: secretaryImg,
    order: 3,
  },
  {
    id: "4",
    name: "Dewi Lestari",
    position: "Bendahara",
    division: "Keuangan",
    photo: treasurerImg,
    order: 4,
  },
  {
    id: "5",
    name: "Eko Prasetyo",
    position: "Koordinator Acara",
    division: "Event & Program",
    photo: eventsImg,
    order: 5,
  },
  {
    id: "6",
    name: "Fatimah Zahra",
    position: "Koordinator Media",
    division: "Komunikasi",
    photo: mediaImg,
    order: 6,
  },
];

export function Organization() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const { data: team = placeholderTeam } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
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

  const leaders = team.filter((member) => member.order <= 2);
  const coordinators = team.filter((member) => member.order > 2);

  return (
    <section
      id="organization"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Struktur{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Organisasi
            </span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Tim inti yang memimpin dan mengelola berbagai program BES
          </p>
        </div>

        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {leaders.map((member, index) => (
              <Card
                key={member.id}
                className={`group relative overflow-hidden bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer ${
                  isVisible ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedMember(member)}
                data-testid={`team-member-${index}`}
              >
                <div className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                      <Avatar className="w-32 h-32 border-4 border-primary/50 relative z-10">
                        <AvatarImage src={member.photo} alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-2xl font-orbitron">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    <h3 className="font-orbitron font-bold text-2xl text-foreground mb-2">
                      {member.name}
                    </h3>

                    <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary to-accent mb-2">
                      <span className="font-rajdhani font-bold text-sm text-primary-foreground">
                        {member.position}
                      </span>
                    </div>

                    <p className="font-rajdhani text-base text-muted-foreground">
                      {member.division}
                    </p>
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-secondary hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coordinators.map((member, index) => (
              <Card
                key={member.id}
                className={`group relative overflow-hidden bg-card/50 backdrop-blur-sm border-2 hover:border-secondary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-secondary/20 cursor-pointer ${
                  isVisible ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${(index + 2) * 0.1}s` }}
                onClick={() => setSelectedMember(member)}
                data-testid={`team-coordinator-${index}`}
              >
                <div className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-accent rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                      <Avatar className="w-20 h-20 border-4 border-secondary/50 relative z-10">
                        <AvatarImage src={member.photo} alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-br from-secondary to-accent text-secondary-foreground text-lg font-orbitron">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-orbitron font-bold text-xl text-foreground mb-1 truncate">
                        {member.name}
                      </h3>

                      <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-secondary/80 to-accent/80 mb-1">
                        <span className="font-rajdhani font-semibold text-xs text-secondary-foreground">
                          {member.position}
                        </span>
                      </div>

                      <p className="font-rajdhani text-sm text-muted-foreground">
                        {member.division}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

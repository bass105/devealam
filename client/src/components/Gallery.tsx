import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import type { GalleryItem } from "@shared/schema";

import collaborationImg from "@assets/generated_images/student_collaboration_activity.png";
import eventImg from "@assets/generated_images/event_organization_activity.png";
import workshopImg from "@assets/generated_images/leadership_workshop.png";
import serviceImg from "@assets/generated_images/community_service_activity.png";
import sportsImg from "@assets/generated_images/sports_tournament_event.png";
import scienceImg from "@assets/generated_images/science_fair_exhibition.png";
import culturalImg from "@assets/generated_images/cultural_performance.png";
import environmentImg from "@assets/generated_images/environmental_campaign.png";
import achievementImg from "@assets/generated_images/achievement_ceremony.png";

const placeholderGallery = [
  {
    id: "1",
    title: "Workshop Kepemimpinan",
    description: "Pelatihan kepemimpinan untuk anggota BES",
    image: workshopImg,
    category: "Workshop",
  },
  {
    id: "2",
    title: "Kegiatan Kolaborasi",
    description: "Siswa berkolaborasi dalam proyek tim",
    image: collaborationImg,
    category: "Kegiatan",
  },
  {
    id: "3",
    title: "Organisasi Event",
    description: "Persiapan acara sekolah besar",
    image: eventImg,
    category: "Event",
  },
  {
    id: "4",
    title: "Bakti Sosial",
    description: "Program pengabdian masyarakat",
    image: serviceImg,
    category: "Sosial",
  },
  {
    id: "5",
    title: "Turnamen Olahraga",
    description: "Kompetisi olahraga antar kelas",
    image: sportsImg,
    category: "Olahraga",
  },
  {
    id: "6",
    title: "Pameran Sains",
    description: "Presentasi proyek sains inovatif",
    image: scienceImg,
    category: "Akademik",
  },
  {
    id: "7",
    title: "Pentas Budaya",
    description: "Pertunjukan seni dan budaya",
    image: culturalImg,
    category: "Budaya",
  },
  {
    id: "8",
    title: "Kampanye Lingkungan",
    description: "Aksi peduli lingkungan hidup",
    image: environmentImg,
    category: "Lingkungan",
  },
  {
    id: "9",
    title: "Upacara Prestasi",
    description: "Penghargaan untuk siswa berprestasi",
    image: achievementImg,
    category: "Prestasi",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { data: gallery = placeholderGallery } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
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

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (selectedImage === null) return;

    if (direction === "prev") {
      setSelectedImage(
        selectedImage === 0 ? gallery.length - 1 : selectedImage - 1
      );
    } else {
      setSelectedImage(
        selectedImage === gallery.length - 1 ? 0 : selectedImage + 1
      );
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;

      if (e.key === "ArrowLeft") navigateLightbox("prev");
      if (e.key === "ArrowRight") navigateLightbox("next");
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-background relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Galeri{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Kegiatan
            </span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Dokumentasi berbagai kegiatan dan pencapaian Badan Eksekutif Siswa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <Card
              key={item.id}
              className={`group relative overflow-hidden bg-card border-2 hover:border-primary/50 transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 ${
                isVisible ? "animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(index)}
              data-testid={`gallery-item-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm mb-2">
                  <span className="font-rajdhani font-semibold text-xs text-primary-foreground">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-orbitron font-bold text-lg text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="font-rajdhani text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-5xl w-full p-0 bg-background/95 backdrop-blur-xl border-2 border-primary/30">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-50 bg-background/80 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground"
                onClick={closeLightbox}
                data-testid="button-close-lightbox"
              >
                <X className="w-6 h-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-background/80 backdrop-blur-sm"
                onClick={() => navigateLightbox("prev")}
                data-testid="button-prev-image"
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-background/80 backdrop-blur-sm"
                onClick={() => navigateLightbox("next")}
                data-testid="button-next-image"
              >
                <ChevronRight className="w-8 h-8" />
              </Button>

              <div className="p-8">
                <img
                  src={gallery[selectedImage].image}
                  alt={gallery[selectedImage].title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />
                <div className="mt-6 text-center">
                  <div className="inline-block px-4 py-1 rounded-full bg-primary/20 backdrop-blur-sm mb-3">
                    <span className="font-rajdhani font-semibold text-sm text-primary">
                      {gallery[selectedImage].category}
                    </span>
                  </div>
                  <h3 className="font-orbitron font-bold text-2xl text-foreground mb-2">
                    {gallery[selectedImage].title}
                  </h3>
                  <p className="font-rajdhani text-lg text-muted-foreground">
                    {gallery[selectedImage].description}
                  </p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

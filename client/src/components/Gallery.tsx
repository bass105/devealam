import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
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
    order: 1,
  },
  {
    id: "2",
    title: "Kegiatan Kolaborasi",
    description: "Siswa berkolaborasi dalam proyek tim",
    image: collaborationImg,
    category: "Kegiatan",
    order: 2,
  },
  {
    id: "3",
    title: "Organisasi Event",
    description: "Persiapan acara sekolah besar",
    image: eventImg,
    category: "Event",
    order: 3,
  },
  {
    id: "4",
    title: "Bakti Sosial",
    description: "Program pengabdian masyarakat",
    image: serviceImg,
    category: "Sosial",
    order: 4,
  },
  {
    id: "5",
    title: "Turnamen Olahraga",
    description: "Kompetisi olahraga antar kelas",
    image: sportsImg,
    category: "Olahraga",
    order: 5,
  },
  {
    id: "6",
    title: "Pameran Sains",
    description: "Presentasi proyek sains inovatif",
    image: scienceImg,
    category: "Akademik",
    order: 6,
  },
  {
    id: "7",
    title: "Pentas Budaya",
    description: "Pertunjukan seni dan budaya",
    image: culturalImg,
    category: "Budaya",
    order: 7,
  },
  {
    id: "8",
    title: "Kampanye Lingkungan",
    description: "Aksi peduli lingkungan hidup",
    image: environmentImg,
    category: "Lingkungan",
    order: 8,
  },
  {
    id: "9",
    title: "Upacara Prestasi",
    description: "Penghargaan untuk siswa berprestasi",
    image: achievementImg,
    category: "Prestasi",
    order: 9,
  },
];

function GalleryCard({ 
  item, 
  index, 
  onClick 
}: { 
  item: GalleryItem; 
  index: number; 
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="group relative overflow-hidden bg-card/30 backdrop-blur-sm border border-primary/20 hover:border-primary/60 transition-all duration-500 cursor-pointer hover-lift"
        onClick={onClick}
        data-testid={`gallery-item-${index}`}
      >
        <div className="led-corner top-left" />
        <div className="led-corner top-right" />
        
        <div className="aspect-[4/3] overflow-hidden relative">
          <motion.img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <motion.div
            className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50"
            initial={false}
            whileHover={{ borderColor: "hsl(var(--primary) / 0.5)" }}
          />
          
          <motion.div
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <Maximize2 className="w-5 h-5 text-primary" />
          </motion.div>

          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>

        <motion.div 
          className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
          initial={false}
        >
          <motion.div 
            className="inline-block px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm mb-2 neon-border"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-rajdhani font-semibold text-xs text-primary-foreground">
              {item.category}
            </span>
          </motion.div>
          <h3 className="font-orbitron font-bold text-lg text-foreground mb-1 neon-text">
            {item.title}
          </h3>
          <p className="font-rajdhani text-sm text-muted-foreground">
            {item.description}
          </p>
        </motion.div>

        <div className="absolute top-4 left-4 flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                backgroundColor: ["#a855f7", "#22d3ee", "#ec4899"][i],
                transitionDelay: `${i * 100}ms`,
                animation: "led-blink 1.5s ease-in-out infinite",
                animationDelay: `${i * 200}ms`,
              }}
            />
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { data: gallery = placeholderGallery } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
  });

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
      className="py-24 sm:py-32 bg-cyber-dark relative overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-dense opacity-10" />
      
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />

      <div className="absolute top-10 left-10 flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-1 h-8 rounded-full"
            style={{
              background: `linear-gradient(180deg, hsl(var(--primary)), transparent)`,
              opacity: 0.5,
              animation: "led-blink 2s ease-in-out infinite",
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute top-10 right-10 flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-1 h-8 rounded-full"
            style={{
              background: `linear-gradient(180deg, hsl(var(--secondary)), transparent)`,
              opacity: 0.5,
              animation: "led-blink 2s ease-in-out infinite",
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border-cyan mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-4 h-4 text-secondary" />
            <span className="font-rajdhani text-sm text-secondary">Dokumentasi</span>
          </motion.div>

          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider">
            Galeri{" "}
            <span className="text-gradient-cyber neon-text">Kegiatan</span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Dokumentasi berbagai kegiatan dan pencapaian Badan Eksekutif Siswa
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
            <DialogContent className="max-w-5xl w-full p-0 bg-background/98 backdrop-blur-2xl border border-primary/30 neon-border overflow-hidden">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-50 bg-black/50 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground neon-border"
                  onClick={closeLightbox}
                  data-testid="button-close-lightbox"
                >
                  <X className="w-6 h-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 backdrop-blur-sm neon-border"
                  onClick={() => navigateLightbox("prev")}
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 backdrop-blur-sm neon-border"
                  onClick={() => navigateLightbox("next")}
                  data-testid="button-next-image"
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>

                <div className="p-8">
                  <motion.img
                    key={selectedImage}
                    src={gallery[selectedImage].image}
                    alt={gallery[selectedImage].title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className="mt-6 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="inline-block px-4 py-1 rounded-full bg-primary/20 backdrop-blur-sm mb-3 neon-border">
                      <span className="font-rajdhani font-semibold text-sm text-primary">
                        {gallery[selectedImage].category}
                      </span>
                    </div>
                    <h3 className="font-orbitron font-bold text-2xl text-foreground mb-2 neon-text">
                      {gallery[selectedImage].title}
                    </h3>
                    <p className="font-rajdhani text-lg text-muted-foreground">
                      {gallery[selectedImage].description}
                    </p>
                  </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}

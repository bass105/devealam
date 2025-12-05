import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Organigram3D } from "@/components/three/Organigram3D";
import { Programs } from "@/components/Programs";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <Organigram3D />
      <Programs />
      <Footer />
    </div>
  );
}

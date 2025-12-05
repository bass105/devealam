import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { MemberCylinder } from "@/components/three/MemberCylinder";
import { Programs } from "@/components/Programs";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="scan-line" />
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <MemberCylinder />
      <Programs />
      <Footer />
    </div>
  );
}

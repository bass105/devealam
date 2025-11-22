import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Organization } from "@/components/Organization";
import { Programs } from "@/components/Programs";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <Organization />
      <Programs />
      <Footer />
    </div>
  );
}

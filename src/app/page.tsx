// src/app/page.tsx
import Header from "@/app/components/Header";
import HeroCarousel from "@/app/components/HeroCarousel";
import Trendscape from "@/app/components/Trendscape";
import Services from "@/app/components/Services";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroCarousel />
      <Trendscape />
      <Services />
      <Footer />
    </div>
  );
}
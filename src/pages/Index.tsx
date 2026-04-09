import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import HeatMapSection from "@/components/HeatMapSection";
import VegetationSection from "@/components/VegetationSection";
import ComparisonSection from "@/components/ComparisonSection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <StatsSection />
    <HeatMapSection />
    <VegetationSection />
    <ComparisonSection />
    <FooterSection />
  </div>
);

export default Index;

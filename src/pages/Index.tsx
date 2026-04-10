import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import HeatMapSection from "@/components/HeatMapSection";
import VegetationSection from "@/components/VegetationSection";
import ComparisonSection from "@/components/ComparisonSection";
import FooterSection from "@/components/FooterSection";
import CitySelector from "@/components/CitySelector";
import SatelliteMapSection from "@/components/SatelliteMapSection";
import { useCityData } from "@/hooks/useCityData";

const Index = () => {
  const { selectedCity, setSelectedCity, data, cities } = useCityData();

  return (
    <div className="min-h-screen bg-transparent relative">
      <AnimatedBackground />
      <Navbar />
      <HeroSection cityName={data.name} />
      <div className="py-8 sticky top-16 z-40 bg-background/90 backdrop-blur-md border-b border-border/40">
        <CitySelector selected={selectedCity} onSelect={setSelectedCity} cities={cities} />
      </div>
      <StatsSection stats={data.stats} />
      <SatelliteMapSection cityKey={selectedCity} cityName={data.name} />
      <HeatMapSection heatMap={data.heatMap} cityName={data.name} />
      <VegetationSection vegetation={data.vegetation} cityName={data.name} />
      <ComparisonSection comparison={data.comparison} cityName={data.name} />
      <FooterSection />
    </div>
  );
};

export default Index;

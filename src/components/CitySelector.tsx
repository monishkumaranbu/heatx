import { CityKey } from "@/hooks/useCityData";
import { MapPin } from "lucide-react";

const cityLabels: Record<CityKey, string> = {
  chennai: "Chennai",
  bangalore: "Bangalore",
  delhi: "Delhi",
};

interface CitySelectorProps {
  selected: CityKey;
  onSelect: (city: CityKey) => void;
  cities: CityKey[];
}

const CitySelector = ({ selected, onSelect, cities }: CitySelectorProps) => (
  <div className="flex items-center justify-center gap-2 flex-wrap">
    <MapPin className="w-4 h-4 text-secondary" />
    {cities.map((city) => (
      <button
        key={city}
        onClick={() => onSelect(city)}
        className={`px-5 py-2.5 rounded-full text-sm font-display font-semibold transition-all ${
          selected === city
            ? "bg-primary text-primary-foreground shadow-md"
            : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
        }`}
      >
        {cityLabels[city]}
      </button>
    ))}
  </div>
);

export default CitySelector;

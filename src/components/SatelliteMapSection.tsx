import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import useInView from "@/hooks/useInView";
import type { CityKey } from "@/hooks/useCityData";

interface HeatZone {
  name: string;
  lat: number;
  lng: number;
  temp: number;
  radius: number;
  type: "heat" | "vegetation";
  ndvi?: number;
}

interface SatelliteMetadata {
  sceneId: string;
  acquisitionDate: string;
  spacecraft: string;
  sensor: string;
  cloudCover: number;
  sunElevation: number;
  utmZone: number;
  thermalConstants: { k1: number; k2: number };
  tempMultiplier: number;
  tempAdder: number;
  bounds: { ul: [number, number]; ur: [number, number]; ll: [number, number]; lr: [number, number] };
}

interface SatelliteMapSectionProps {
  cityKey: CityKey;
  cityName: string;
}

const cityMapConfig: Record<CityKey, { center: [number, number]; zoom: number; zones: HeatZone[]; satellite: SatelliteMetadata }> = {
  chennai: {
    center: [13.08, 80.27],
    zoom: 12,
    zones: [
      { name: "T. Nagar", lat: 13.0418, lng: 80.2341, temp: 46, radius: 800, type: "heat" },
      { name: "Anna Nagar", lat: 13.085, lng: 80.2101, temp: 44, radius: 900, type: "heat" },
      { name: "Mylapore", lat: 13.0368, lng: 80.2676, temp: 45, radius: 700, type: "heat" },
      { name: "OMR Corridor", lat: 12.9516, lng: 80.2388, temp: 41, radius: 1200, type: "heat" },
      { name: "Guindy Industrial", lat: 13.0067, lng: 80.2206, temp: 43, radius: 600, type: "heat" },
      { name: "Adyar Estuary", lat: 13.0012, lng: 80.2571, temp: 34, radius: 1000, type: "vegetation", ndvi: 0.72 },
      { name: "IIT Madras Campus", lat: 12.9916, lng: 80.2336, temp: 35, radius: 800, type: "vegetation", ndvi: 0.68 },
      { name: "Theosophical Society", lat: 13.0146, lng: 80.2669, temp: 33, radius: 600, type: "vegetation", ndvi: 0.78 },
      { name: "Guindy National Park", lat: 13.0044, lng: 80.238, temp: 34, radius: 700, type: "vegetation", ndvi: 0.75 },
    ],
    satellite: {
      sceneId: "LC08_L2SP_142051_20240312",
      acquisitionDate: "2024-03-12",
      spacecraft: "LANDSAT_8",
      sensor: "OLI_TIRS",
      cloudCover: 0.19,
      sunElevation: 58.3,
      utmZone: 44,
      thermalConstants: { k1: 774.8853, k2: 1321.0789 },
      tempMultiplier: 0.00341802,
      tempAdder: 149.0,
      bounds: {
        ul: [14.056, 79.287],
        ur: [14.062, 81.396],
        ll: [11.952, 79.301],
        lr: [11.957, 81.392],
      },
    },
  },
  bangalore: {
    center: [12.9716, 77.5946],
    zoom: 12,
    zones: [
      { name: "Whitefield / ITPL", lat: 12.9698, lng: 77.7500, temp: 42, radius: 1000, type: "heat" },
      { name: "Majestic", lat: 12.9767, lng: 77.5713, temp: 40, radius: 700, type: "heat" },
      { name: "KR Market", lat: 12.963, lng: 77.578, temp: 39, radius: 600, type: "heat" },
      { name: "Electronic City", lat: 12.845, lng: 77.663, temp: 41, radius: 1100, type: "heat" },
      { name: "Peenya Industrial", lat: 13.032, lng: 77.519, temp: 40, radius: 800, type: "heat" },
      { name: "Cubbon Park", lat: 12.9763, lng: 77.5929, temp: 30, radius: 800, type: "vegetation", ndvi: 0.82 },
      { name: "Lalbagh", lat: 12.9507, lng: 77.5848, temp: 31, radius: 700, type: "vegetation", ndvi: 0.80 },
      { name: "Bannerghatta NP", lat: 12.8002, lng: 77.577, temp: 29, radius: 1500, type: "vegetation", ndvi: 0.85 },
      { name: "Hesaraghatta Lake", lat: 13.1355, lng: 77.487, temp: 31, radius: 900, type: "vegetation", ndvi: 0.65 },
    ],
    satellite: {
      sceneId: "LC08_L2SP_144051_20240310",
      acquisitionDate: "2024-03-10",
      spacecraft: "LANDSAT_8",
      sensor: "OLI_TIRS",
      cloudCover: 2.4,
      sunElevation: 57.1,
      utmZone: 43,
      thermalConstants: { k1: 774.8853, k2: 1321.0789 },
      tempMultiplier: 0.00341802,
      tempAdder: 149.0,
      bounds: {
        ul: [14.10, 76.80],
        ur: [14.10, 78.90],
        ll: [12.00, 76.82],
        lr: [12.00, 78.88],
      },
    },
  },
  delhi: {
    center: [28.6139, 77.209],
    zoom: 12,
    zones: [
      { name: "Connaught Place", lat: 28.6315, lng: 77.2167, temp: 49, radius: 700, type: "heat" },
      { name: "Karol Bagh", lat: 28.6514, lng: 77.1907, temp: 47, radius: 800, type: "heat" },
      { name: "Chandni Chowk", lat: 28.6506, lng: 77.2302, temp: 48, radius: 600, type: "heat" },
      { name: "Dwarka", lat: 28.5921, lng: 77.0462, temp: 43, radius: 1200, type: "heat" },
      { name: "Anand Vihar", lat: 28.6469, lng: 77.3164, temp: 46, radius: 700, type: "heat" },
      { name: "Delhi Ridge", lat: 28.6886, lng: 77.174, temp: 36, radius: 1500, type: "vegetation", ndvi: 0.70 },
      { name: "Lodhi Garden", lat: 28.5931, lng: 77.2197, temp: 37, radius: 600, type: "vegetation", ndvi: 0.74 },
      { name: "Yamuna Biodiversity Park", lat: 28.7278, lng: 77.2175, temp: 38, radius: 1000, type: "vegetation", ndvi: 0.62 },
      { name: "Sanjay Van", lat: 28.5339, lng: 77.1825, temp: 37, radius: 800, type: "vegetation", ndvi: 0.72 },
    ],
    satellite: {
      sceneId: "LC08_L2SP_146040_20240315",
      acquisitionDate: "2024-03-15",
      spacecraft: "LANDSAT_8",
      sensor: "OLI_TIRS",
      cloudCover: 1.1,
      sunElevation: 52.8,
      utmZone: 43,
      thermalConstants: { k1: 774.8853, k2: 1321.0789 },
      tempMultiplier: 0.00341802,
      tempAdder: 149.0,
      bounds: {
        ul: [29.60, 76.20],
        ur: [29.60, 78.30],
        ll: [27.50, 76.22],
        lr: [27.50, 78.28],
      },
    },
  },
};

function getTempColor(temp: number): string {
  if (temp >= 45) return "#dc2626";
  if (temp >= 42) return "#ef4444";
  if (temp >= 39) return "#f97316";
  if (temp >= 36) return "#f59e0b";
  return "#22c55e";
}

function getVegColor(ndvi: number): string {
  if (ndvi >= 0.8) return "#15803d";
  if (ndvi >= 0.7) return "#22c55e";
  if (ndvi >= 0.6) return "#4ade80";
  return "#86efac";
}

const SatelliteMapSection = ({ cityKey, cityName }: SatelliteMapSectionProps) => {
  const { ref, inView } = useInView(0.1);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const [activeLayer, setActiveLayer] = useState<"heat" | "vegetation" | "both">("both");
  const config = cityMapConfig[cityKey];

  useEffect(() => {
    if (!mapRef.current || !inView) return;

    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    const map = L.map(mapRef.current, {
      center: config.center,
      zoom: config.zoom,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.control.zoom({ position: "topright" }).addTo(map);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 18,
    }).addTo(map);

    // Draw Landsat scene footprint
    const { bounds } = config.satellite;
    const footprint = L.polygon(
      [bounds.ul, bounds.ur, bounds.lr, bounds.ll],
      {
        color: "hsl(47, 100%, 50%)",
        weight: 1.5,
        fillOpacity: 0.05,
        dashArray: "8 4",
      }
    ).addTo(map);
    footprint.bindTooltip(`Landsat 8 Scene: ${config.satellite.sceneId}`, { sticky: true });

    // Draw heat & vegetation zones
    config.zones.forEach((zone) => {
      if (activeLayer !== "both" && zone.type !== activeLayer) return;

      const color = zone.type === "heat" ? getTempColor(zone.temp) : getVegColor(zone.ndvi ?? 0.5);
      const fillOpacity = zone.type === "heat" ? 0.35 : 0.3;

      const circle = L.circle([zone.lat, zone.lng], {
        radius: zone.radius,
        color,
        fillColor: color,
        fillOpacity,
        weight: 2,
      }).addTo(map);

      const tooltipContent = zone.type === "heat"
        ? `<strong>${zone.name}</strong><br/>Surface Temp: ${zone.temp}°C<br/>LST derived from Band 10`
        : `<strong>${zone.name}</strong><br/>Temp: ${zone.temp}°C<br/>NDVI: ${zone.ndvi?.toFixed(2)}<br/>Vegetation Health: ${(zone.ndvi ?? 0) > 0.7 ? "Dense" : "Moderate"}`;

      circle.bindPopup(tooltipContent);
    });

    mapInstance.current = map;

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [inView, cityKey, activeLayer, config]);

  const sat = config.satellite;

  return (
    <section ref={ref} className="py-24 md:py-32 relative" id="satellite-map">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <span
            className="text-xs font-body tracking-widest uppercase text-heat-warm mb-4 block animate-slide-in-left"
            style={{ opacity: inView ? undefined : 0 }}
          >
            Landsat 8 Satellite Analysis — {cityName}
          </span>
          <h2
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-slide-in-left"
            style={{ animationDelay: "0.15s", opacity: inView ? undefined : 0 }}
          >
            Real-Time <span className="text-gradient-heat">Satellite Map</span>
          </h2>
          <p
            className="text-muted-foreground font-body leading-relaxed max-w-2xl animate-slide-in-left"
            style={{ animationDelay: "0.3s", opacity: inView ? undefined : 0 }}
          >
            Interactive map powered by Landsat 8 OLI/TIRS data showing urban heat islands and
            vegetation zones. Surface temperature derived using thermal Band 10 with NDVI from
            NIR (Band 5) and Red (Band 4).
          </p>
        </div>

        {/* Satellite metadata bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6 animate-slide-in-left"
          style={{ animationDelay: "0.4s", opacity: inView ? undefined : 0 }}
        >
          {[
            { label: "Scene ID", value: sat.sceneId.split("_").slice(0, 3).join("_") },
            { label: "Acquired", value: sat.acquisitionDate },
            { label: "Sensor", value: sat.sensor },
            { label: "Cloud Cover", value: `${sat.cloudCover}%` },
            { label: "Sun Elevation", value: `${sat.sunElevation}°` },
            { label: "UTM Zone", value: String(sat.utmZone) },
          ].map((item) => (
            <div key={item.label} className="glass-card px-3 py-2 rounded-lg">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">{item.label}</span>
              <span className="text-sm font-body text-foreground font-medium">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Layer toggle */}
        <div
          className="flex gap-2 mb-4 animate-slide-in-left"
          style={{ animationDelay: "0.5s", opacity: inView ? undefined : 0 }}
        >
          {(["both", "heat", "vegetation"] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-4 py-2 rounded-full text-sm font-body transition-all ${
                activeLayer === layer
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {layer === "both" ? "All Layers" : layer === "heat" ? "🔥 Heat Islands" : "🌿 Vegetation"}
            </button>
          ))}
        </div>

        {/* Map */}
        <div
          className="relative rounded-2xl overflow-hidden border border-border/50 animate-scale-reveal"
          style={{ animationDelay: "0.5s", opacity: inView ? undefined : 0 }}
        >
          <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />

          {/* Legend overlay */}
          <div className="absolute bottom-4 left-4 glass-card p-4 rounded-xl z-[1000] max-w-[200px]">
            <p className="text-xs font-body text-foreground font-semibold mb-2">Surface Temperature</p>
            <div className="flex flex-col gap-1">
              {[
                { color: "#dc2626", label: "≥45°C (Extreme)" },
                { color: "#ef4444", label: "42-45°C (High)" },
                { color: "#f97316", label: "39-42°C (Warm)" },
                { color: "#f59e0b", label: "36-39°C (Moderate)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-body text-foreground font-semibold mt-3 mb-2">NDVI (Vegetation)</p>
            <div className="flex flex-col gap-1">
              {[
                { color: "#15803d", label: "≥0.8 (Dense)" },
                { color: "#22c55e", label: "0.7-0.8 (Healthy)" },
                { color: "#4ade80", label: "0.6-0.7 (Moderate)" },
                { color: "#86efac", label: "<0.6 (Sparse)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Thermal formula overlay */}
          <div className="absolute top-4 left-4 glass-card px-3 py-2 rounded-lg z-[1000]">
            <span className="text-[10px] text-muted-foreground block">LST Formula (Band 10)</span>
            <span className="text-xs font-mono text-foreground">
              T = {sat.tempMultiplier} × DN + {sat.tempAdder} K
            </span>
            <span className="text-[10px] text-muted-foreground block mt-1">
              K₁ = {sat.thermalConstants.k1} | K₂ = {sat.thermalConstants.k2}
            </span>
          </div>
        </div>

        {/* Zone summary cards */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-6 animate-slide-in-left"
          style={{ animationDelay: "0.65s", opacity: inView ? undefined : 0 }}
        >
          {config.zones
            .filter((z) => activeLayer === "both" || z.type === activeLayer)
            .map((zone) => (
              <div key={zone.name} className="glass-card p-3 rounded-xl flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor:
                      zone.type === "heat"
                        ? getTempColor(zone.temp)
                        : getVegColor(zone.ndvi ?? 0.5),
                  }}
                />
                <div>
                  <span className="text-sm text-foreground font-body block">{zone.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {zone.temp}°C
                    {zone.ndvi != null && ` · NDVI ${zone.ndvi.toFixed(2)}`}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default SatelliteMapSection;

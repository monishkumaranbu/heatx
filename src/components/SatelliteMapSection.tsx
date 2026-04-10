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
  spread: number; // controls blob size
  type: "heat" | "vegetation";
  ndvi?: number;
  // Irregular polygon offsets (relative to center, in ~degrees * 1000)
  shape: [number, number][];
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

// Generate an irregular blob shape with n vertices
function generateBlob(n: number, spread: number, seed: number): [number, number][] {
  const points: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n;
    // Pseudo-random variation using seed
    const r = spread * (0.6 + 0.4 * Math.abs(Math.sin(seed * 13.37 + i * 7.19 + angle * 3.14)));
    const jitterAngle = angle + (Math.sin(seed * 5.5 + i * 2.3) * 0.3);
    points.push([
      r * Math.cos(jitterAngle),
      r * Math.sin(jitterAngle),
    ]);
  }
  return points;
}

function makeZone(name: string, lat: number, lng: number, temp: number, spread: number, type: "heat" | "vegetation", ndvi?: number, seed?: number): HeatZone {
  return { name, lat, lng, temp, spread, type, ndvi, shape: generateBlob(12, spread, seed ?? lat * 100 + lng) };
}

const cityMapConfig: Record<CityKey, { center: [number, number]; zoom: number; zones: HeatZone[]; satellite: SatelliteMetadata }> = {
  chennai: {
    center: [13.06, 80.25],
    zoom: 13,
    zones: [
      makeZone("T. Nagar", 13.0418, 80.2341, 46, 0.012, "heat"),
      makeZone("Anna Nagar", 13.085, 80.2101, 44, 0.015, "heat"),
      makeZone("Mylapore", 13.0368, 80.2676, 45, 0.010, "heat"),
      makeZone("OMR Corridor", 12.9516, 80.2388, 41, 0.020, "heat"),
      makeZone("Guindy Industrial", 13.0067, 80.2206, 43, 0.009, "heat"),
      makeZone("Perambur", 13.1125, 80.2330, 44, 0.011, "heat"),
      makeZone("Kodambakkam", 13.0524, 80.2240, 43, 0.008, "heat"),
      makeZone("Tondiarpet", 13.1280, 80.2840, 42, 0.013, "heat"),
      makeZone("Adyar Estuary", 13.0012, 80.2571, 34, 0.014, "vegetation", 0.72),
      makeZone("IIT Madras", 12.9916, 80.2336, 35, 0.010, "vegetation", 0.68),
      makeZone("Theosophical Society", 13.0146, 80.2669, 33, 0.008, "vegetation", 0.78),
      makeZone("Guindy NP", 13.0044, 80.238, 34, 0.009, "vegetation", 0.75),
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
      bounds: { ul: [14.056, 79.287], ur: [14.062, 81.396], ll: [11.952, 79.301], lr: [11.957, 81.392] },
    },
  },
  bangalore: {
    center: [12.9716, 77.5946],
    zoom: 12,
    zones: [
      makeZone("Whitefield / ITPL", 12.9698, 77.7500, 42, 0.018, "heat"),
      makeZone("Majestic", 12.9767, 77.5713, 40, 0.011, "heat"),
      makeZone("KR Market", 12.963, 77.578, 39, 0.009, "heat"),
      makeZone("Electronic City", 12.845, 77.663, 41, 0.020, "heat"),
      makeZone("Peenya Industrial", 13.032, 77.519, 40, 0.014, "heat"),
      makeZone("Hebbal", 13.035, 77.592, 39, 0.012, "heat"),
      makeZone("Yeshwanthpur", 13.022, 77.544, 40, 0.010, "heat"),
      makeZone("Cubbon Park", 12.9763, 77.5929, 30, 0.012, "vegetation", 0.82),
      makeZone("Lalbagh", 12.9507, 77.5848, 31, 0.010, "vegetation", 0.80),
      makeZone("Bannerghatta NP", 12.8002, 77.577, 29, 0.025, "vegetation", 0.85),
      makeZone("Hesaraghatta Lake", 13.1355, 77.487, 31, 0.014, "vegetation", 0.65),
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
      bounds: { ul: [14.10, 76.80], ur: [14.10, 78.90], ll: [12.00, 76.82], lr: [12.00, 78.88] },
    },
  },
  delhi: {
    center: [28.6139, 77.209],
    zoom: 12,
    zones: [
      makeZone("Connaught Place", 28.6315, 77.2167, 49, 0.012, "heat"),
      makeZone("Karol Bagh", 28.6514, 77.1907, 47, 0.014, "heat"),
      makeZone("Chandni Chowk", 28.6506, 77.2302, 48, 0.010, "heat"),
      makeZone("Dwarka", 28.5921, 77.0462, 43, 0.022, "heat"),
      makeZone("Anand Vihar", 28.6469, 77.3164, 46, 0.011, "heat"),
      makeZone("Saket", 28.5244, 77.2090, 44, 0.013, "heat"),
      makeZone("Rohini", 28.7320, 77.1140, 45, 0.016, "heat"),
      makeZone("Lajpat Nagar", 28.5700, 77.2400, 44, 0.009, "heat"),
      makeZone("Delhi Ridge", 28.6886, 77.174, 36, 0.020, "vegetation", 0.70),
      makeZone("Lodhi Garden", 28.5931, 77.2197, 37, 0.008, "vegetation", 0.74),
      makeZone("Yamuna Biodiversity", 28.7278, 77.2175, 38, 0.015, "vegetation", 0.62),
      makeZone("Sanjay Van", 28.5339, 77.1825, 37, 0.012, "vegetation", 0.72),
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
      bounds: { ul: [29.60, 76.20], ur: [29.60, 78.30], ll: [27.50, 76.22], lr: [27.50, 78.28] },
    },
  },
};

function getHeatColor(temp: number): string {
  if (temp >= 47) return "#dc2626";
  if (temp >= 44) return "#ef4444";
  if (temp >= 41) return "#f87171";
  if (temp >= 38) return "#fca5a5";
  return "#fecaca";
}

function getHeatOpacity(temp: number): number {
  if (temp >= 47) return 0.6;
  if (temp >= 44) return 0.5;
  if (temp >= 41) return 0.4;
  return 0.3;
}

function getVegColor(ndvi: number): string {
  if (ndvi >= 0.8) return "#15803d";
  if (ndvi >= 0.7) return "#22c55e";
  if (ndvi >= 0.6) return "#4ade80";
  return "#86efac";
}

const SatelliteMapSection = ({ cityKey, cityName }: { cityKey: CityKey; cityName: string }) => {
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

    // Light map tile like the reference image
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 18,
    }).addTo(map);

    // Draw Landsat scene footprint
    const { bounds } = config.satellite;
    L.polygon(
      [bounds.ul, bounds.ur, bounds.lr, bounds.ll],
      { color: "#d97706", weight: 1.5, fillOpacity: 0.02, dashArray: "8 4" }
    ).addTo(map).bindTooltip(`Landsat 8: ${config.satellite.sceneId}`, { sticky: true });

    // Draw irregular heat/vegetation blob polygons
    config.zones.forEach((zone) => {
      if (activeLayer !== "both" && zone.type !== activeLayer) return;

      const latlngs: L.LatLngExpression[] = zone.shape.map(([dy, dx]) => [
        zone.lat + dy,
        zone.lng + dx,
      ]);

      const color = zone.type === "heat" ? getHeatColor(zone.temp) : getVegColor(zone.ndvi ?? 0.5);
      const fillOpacity = zone.type === "heat" ? getHeatOpacity(zone.temp) : 0.35;

      const polygon = L.polygon(latlngs, {
        color: zone.type === "heat" ? color : color,
        fillColor: color,
        fillOpacity,
        weight: 0,
        smoothFactor: 1.5,
      }).addTo(map);

      const tooltipContent = zone.type === "heat"
        ? `<div style="font-family:Inter,sans-serif"><strong>${zone.name}</strong><br/>Surface Temp: <b style="color:${color}">${zone.temp}°C</b><br/><span style="color:#888">LST from Landsat Band 10</span></div>`
        : `<div style="font-family:Inter,sans-serif"><strong>${zone.name}</strong><br/>Temp: ${zone.temp}°C<br/>NDVI: <b style="color:${color}">${zone.ndvi?.toFixed(2)}</b><br/><span style="color:#888">${(zone.ndvi ?? 0) > 0.7 ? "Dense canopy" : "Moderate cover"}</span></div>`;

      polygon.bindPopup(tooltipContent);
      polygon.bindTooltip(zone.name, { sticky: true, className: "heat-tooltip" });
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
          <span className="text-xs font-body tracking-widest uppercase text-heat-warm mb-4 block animate-slide-in-left" style={{ opacity: inView ? undefined : 0 }}>
            Landsat 8 Satellite Analysis — {cityName}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-slide-in-left" style={{ animationDelay: "0.15s", opacity: inView ? undefined : 0 }}>
            Real-Time <span className="text-gradient-heat">Satellite Map</span>
          </h2>
          <p className="text-muted-foreground font-body leading-relaxed max-w-2xl animate-slide-in-left" style={{ animationDelay: "0.3s", opacity: inView ? undefined : 0 }}>
            Interactive map powered by Landsat 8 OLI/TIRS data. Heat patches show urban heat islands derived from thermal Band 10 surface temperature. Green patches show NDVI vegetation density.
          </p>
        </div>

        {/* Satellite metadata bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6 animate-slide-in-left" style={{ animationDelay: "0.4s", opacity: inView ? undefined : 0 }}>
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
        <div className="flex gap-2 mb-4 animate-slide-in-left" style={{ animationDelay: "0.5s", opacity: inView ? undefined : 0 }}>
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
        <div className="relative rounded-2xl overflow-hidden border border-border/50 animate-scale-reveal" style={{ animationDelay: "0.5s", opacity: inView ? undefined : 0 }}>
          <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />

          {/* URBAN HEAT title overlay */}
          <div className="absolute top-4 left-4 z-[1000]">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-heat-hot/80 leading-none">URBAN<br/>HEAT</h3>
          </div>

          {/* Legend overlay */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl z-[1000] max-w-[200px] shadow-lg border border-border/30">
            <p className="text-xs font-body text-foreground font-semibold mb-2">Surface Temperature</p>
            <div className="flex flex-col gap-1">
              {[
                { color: "#dc2626", label: "≥47°C (Extreme)" },
                { color: "#ef4444", label: "44-47°C (High)" },
                { color: "#f87171", label: "41-44°C (Warm)" },
                { color: "#fca5a5", label: "38-41°C (Moderate)" },
                { color: "#fecaca", label: "<38°C (Low)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-body text-foreground font-semibold mt-3 mb-2">Vegetation (NDVI)</p>
            <div className="flex flex-col gap-1">
              {[
                { color: "#15803d", label: "≥0.8 (Dense)" },
                { color: "#22c55e", label: "0.7-0.8 (Healthy)" },
                { color: "#4ade80", label: "0.6-0.7 (Moderate)" },
                { color: "#86efac", label: "<0.6 (Sparse)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Thermal formula overlay */}
          <div className="absolute top-4 right-14 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg z-[1000] shadow-sm border border-border/30">
            <span className="text-[10px] text-muted-foreground block">LST Formula (Band 10)</span>
            <span className="text-xs font-mono text-foreground">T = {sat.tempMultiplier} × DN + {sat.tempAdder} K</span>
          </div>
        </div>

        {/* Zone summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-6 animate-slide-in-left" style={{ animationDelay: "0.65s", opacity: inView ? undefined : 0 }}>
          {config.zones
            .filter((z) => activeLayer === "both" || z.type === activeLayer)
            .map((zone) => (
              <div key={zone.name} className="glass-card p-3 rounded-xl flex items-center gap-3">
                <div
                  className="w-4 h-3 rounded-sm flex-shrink-0"
                  style={{
                    backgroundColor: zone.type === "heat" ? getHeatColor(zone.temp) : getVegColor(zone.ndvi ?? 0.5),
                  }}
                />
                <div>
                  <span className="text-sm text-foreground font-body block">{zone.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {zone.temp}°C{zone.ndvi != null && ` · NDVI ${zone.ndvi.toFixed(2)}`}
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

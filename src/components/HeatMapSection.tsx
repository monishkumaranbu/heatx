import heatmapImage from "@/assets/heatmap-overlay.jpg";
import useInView from "@/hooks/useInView";

interface HeatMapSectionProps {
  heatMap: {
    maxTemp: string;
    coolTemp: string;
    description: string;
    zones: { label: string; temp: string }[];
  };
  cityName: string;
}

const zoneColors = ["bg-heat-hot", "bg-heat-warm", "bg-heat-mild", "bg-primary"];

const HeatMapSection = ({ heatMap, cityName }: HeatMapSectionProps) => {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden" id="heat-map">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-xs font-body tracking-widest uppercase text-heat-warm mb-4 block animate-slide-in-left" style={{ opacity: inView ? undefined : 0 }}>
              Thermal Analysis — {cityName}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 animate-slide-in-left" style={{ animationDelay: "0.15s", opacity: inView ? undefined : 0 }}>
              Mapping the <span className="text-gradient-heat">Heat</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8 animate-slide-in-left" style={{ animationDelay: "0.3s", opacity: inView ? undefined : 0 }}>
              {heatMap.description}
            </p>

            <div className="animate-slide-in-left" style={{ animationDelay: "0.45s", opacity: inView ? undefined : 0 }}>
              <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
                <span>Cool</span><span>Warm</span><span>Hot</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--gradient-contrast)" }}>
                <div className="h-full w-full animate-heat-shimmer bg-foreground/10" />
              </div>
              <div className="flex justify-between text-xs font-body text-muted-foreground mt-2">
                <span>{heatMap.coolTemp}</span><span>{heatMap.maxTemp}</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 animate-slide-in-left" style={{ animationDelay: "0.6s", opacity: inView ? undefined : 0 }}>
              {heatMap.zones.map((zone, i) => (
                <div key={zone.label} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${zoneColors[i]}`} />
                  <div>
                    <span className="text-sm text-foreground font-body">{zone.label}</span>
                    <span className="block text-xs text-muted-foreground">{zone.temp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-scale-reveal" style={{ opacity: inView ? undefined : 0, animationDelay: "0.3s" }}>
            <div className="relative rounded-2xl overflow-hidden border border-border/50">
              <img src={heatmapImage} alt={`Thermal heat map of ${cityName}`} width={1200} height={800} loading="lazy" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute top-1/4 left-1/4 flex items-center gap-2 glass-card px-3 py-1.5 animate-pulse-glow">
                <div className="w-2 h-2 rounded-full bg-heat-hot" />
                <span className="text-xs font-body text-foreground">{heatMap.maxTemp}</span>
              </div>
              <div className="absolute top-1/2 right-1/3 flex items-center gap-2 glass-card px-3 py-1.5 animate-pulse-glow" style={{ animationDelay: "1s" }}>
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-body text-foreground">{heatMap.coolTemp}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeatMapSection;

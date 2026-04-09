import heatmapImage from "@/assets/heatmap-overlay.jpg";
import useInView from "@/hooks/useInView";

const HeatMapSection = () => {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-xs font-body tracking-widest uppercase text-heat-warm mb-4 block animate-slide-in-left" style={{ opacity: inView ? undefined : 0 }}>
              Thermal Analysis
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 animate-slide-in-left" style={{ animationDelay: "0.15s", opacity: inView ? undefined : 0 }}>
              Mapping the <span className="text-gradient-heat">Heat</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8 animate-slide-in-left" style={{ animationDelay: "0.3s", opacity: inView ? undefined : 0 }}>
              Satellite thermal imaging reveals stark temperature contrasts between concrete-heavy urban cores and vegetated zones. Downtown areas can be up to 22°F hotter than nearby parks.
            </p>

            {/* Temperature scale */}
            <div className="animate-slide-in-left" style={{ animationDelay: "0.45s", opacity: inView ? undefined : 0 }}>
              <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
                <span>Cool</span>
                <span>Warm</span>
                <span>Hot</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--gradient-contrast)" }}>
                <div className="h-full w-full animate-heat-shimmer bg-foreground/10" />
              </div>
              <div className="flex justify-between text-xs font-body text-muted-foreground mt-2">
                <span>68°F</span>
                <span>85°F</span>
                <span>102°F</span>
              </div>
            </div>

            {/* Legend items */}
            <div className="mt-8 grid grid-cols-2 gap-4 animate-slide-in-left" style={{ animationDelay: "0.6s", opacity: inView ? undefined : 0 }}>
              {[
                { color: "bg-heat-hot", label: "Dense Urban", temp: "95-102°F" },
                { color: "bg-heat-warm", label: "Commercial", temp: "88-95°F" },
                { color: "bg-heat-mild", label: "Suburban", temp: "80-88°F" },
                { color: "bg-primary", label: "Green Zones", temp: "68-80°F" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div>
                    <span className="text-sm text-foreground font-body">{item.label}</span>
                    <span className="block text-xs text-muted-foreground">{item.temp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-reveal" style={{ opacity: inView ? undefined : 0, animationDelay: "0.3s" }}>
            <div className="relative rounded-2xl overflow-hidden border border-border/50">
              <img
                src={heatmapImage}
                alt="Thermal heat map of urban area"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

              {/* Floating data points */}
              <div className="absolute top-1/4 left-1/4 flex items-center gap-2 glass-card px-3 py-1.5 animate-pulse-glow">
                <div className="w-2 h-2 rounded-full bg-heat-hot" />
                <span className="text-xs font-body text-foreground">98°F</span>
              </div>
              <div className="absolute top-1/2 right-1/3 flex items-center gap-2 glass-card px-3 py-1.5 animate-pulse-glow" style={{ animationDelay: "1s" }}>
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-body text-foreground">72°F</span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 flex items-center gap-2 glass-card px-3 py-1.5 animate-pulse-glow" style={{ animationDelay: "2s" }}>
                <div className="w-2 h-2 rounded-full bg-heat-warm" />
                <span className="text-xs font-body text-foreground">89°F</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeatMapSection;

import useInView from "@/hooks/useInView";
import { ArrowRight } from "lucide-react";

const ComparisonSection = () => {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-fade-in-up" style={{ opacity: inView ? undefined : 0 }}>
            Before <ArrowRight className="inline w-8 h-8 text-muted-foreground mx-2" /> After
          </h2>
          <p className="text-muted-foreground font-body animate-fade-in-up" style={{ animationDelay: "0.15s", opacity: inView ? undefined : 0 }}>
            The transformation when cities invest in green infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Before */}
          <div className="glass-card p-8 relative overflow-hidden animate-slide-in-left" style={{ opacity: inView ? undefined : 0, animationDelay: "0.2s" }}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-heat" />
            <h3 className="text-2xl font-display font-bold text-heat-hot mb-6">Without Vegetation</h3>
            <ul className="space-y-4 font-body">
              {[
                { label: "Surface Temperature", value: "140°F+", sub: "on dark rooftops" },
                { label: "Air Quality Index", value: "Unhealthy", sub: "ozone buildup" },
                { label: "Energy Demand", value: "+20%", sub: "peak AC usage" },
                { label: "Flood Risk", value: "High", sub: "impervious surfaces" },
              ].map((item) => (
                <li key={item.label} className="flex justify-between items-start border-b border-border/30 pb-3">
                  <div>
                    <span className="text-sm text-foreground">{item.label}</span>
                    <span className="block text-xs text-muted-foreground">{item.sub}</span>
                  </div>
                  <span className="text-heat-hot font-display font-semibold text-sm">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="glass-card p-8 relative overflow-hidden animate-slide-in-right" style={{ opacity: inView ? undefined : 0, animationDelay: "0.35s" }}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-cool" />
            <h3 className="text-2xl font-display font-bold text-primary mb-6">With Green Infrastructure</h3>
            <ul className="space-y-4 font-body">
              {[
                { label: "Surface Temperature", value: "80°F", sub: "under tree canopy" },
                { label: "Air Quality Index", value: "Good", sub: "natural filtration" },
                { label: "Energy Demand", value: "-25%", sub: "passive cooling" },
                { label: "Flood Risk", value: "Low", sub: "natural absorption" },
              ].map((item) => (
                <li key={item.label} className="flex justify-between items-start border-b border-border/30 pb-3">
                  <div>
                    <span className="text-sm text-foreground">{item.label}</span>
                    <span className="block text-xs text-muted-foreground">{item.sub}</span>
                  </div>
                  <span className="text-primary font-display font-semibold text-sm">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;

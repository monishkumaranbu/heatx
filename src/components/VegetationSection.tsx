import useInView from "@/hooks/useInView";
import { TreePine, Flower2, Shrub, Building2 } from "lucide-react";

const solutions = [
  {
    icon: TreePine,
    title: "Urban Canopy",
    description: "Mature trees can cool surrounding areas by up to 10°F through evapotranspiration and shade.",
    impact: "10°F cooling",
    impactColor: "text-primary",
    barWidth: "85%",
    barColor: "bg-primary",
  },
  {
    icon: Flower2,
    title: "Green Roofs",
    description: "Vegetated rooftops reduce indoor temps by 6-8°F and cut AC energy use by 25%.",
    impact: "25% energy saved",
    impactColor: "text-heat-cool",
    barWidth: "70%",
    barColor: "bg-heat-cool",
  },
  {
    icon: Shrub,
    title: "Rain Gardens",
    description: "Bioswales and rain gardens absorb 70% of stormwater runoff while cooling microclimate.",
    impact: "70% absorption",
    impactColor: "text-heat-mild",
    barWidth: "75%",
    barColor: "bg-heat-mild",
  },
  {
    icon: Building2,
    title: "Cool Corridors",
    description: "Tree-lined streets create shaded pathways reducing pedestrian heat exposure by 36%.",
    impact: "36% less exposure",
    impactColor: "text-heat-cold",
    barWidth: "60%",
    barColor: "bg-heat-cold",
  },
];

const VegetationSection = () => {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-body tracking-widest uppercase text-primary mb-4 block animate-fade-in-up" style={{ opacity: inView ? undefined : 0 }}>
            Green Solutions
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s", opacity: inView ? undefined : 0 }}>
            Nature's <span className="text-gradient-cool">Cooling System</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: inView ? undefined : 0 }}>
            Strategic vegetation deployment transforms urban hotspots into livable spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((sol, i) => (
            <div
              key={sol.title}
              className="glass-card p-6 md:p-8 group hover:border-primary/30 transition-all animate-fade-in-up"
              style={{ animationDelay: `${0.15 * i}s`, opacity: inView ? undefined : 0 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <sol.icon className="w-6 h-6 text-primary animate-leaf-sway" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-1">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{sol.description}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground font-body">Effectiveness</span>
                  <span className={`text-sm font-display font-semibold ${sol.impactColor}`}>{sol.impact}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${sol.barColor} ${inView ? "animate-grow-up" : ""}`}
                    style={{ width: sol.barWidth, animationDelay: `${0.3 + 0.15 * i}s`, transformOrigin: "left" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VegetationSection;

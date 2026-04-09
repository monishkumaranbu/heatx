import useInView from "@/hooks/useInView";
import { TreePine, Flower2, Waves, ParkingSquare } from "lucide-react";

interface VegetationSectionProps {
  vegetation: { treeCanopy: number; greenRoofs: number; waterBodies: number; parks: number };
  cityName: string;
}

const items = [
  { key: "treeCanopy" as const, icon: TreePine, title: "Tree Canopy", desc: "Mature trees cooling through evapotranspiration and shade coverage.", color: "text-primary", barColor: "bg-primary" },
  { key: "greenRoofs" as const, icon: Flower2, title: "Green Roofs", desc: "Vegetated rooftops reducing indoor temps and cutting AC energy.", color: "text-heat-cool", barColor: "bg-heat-cool" },
  { key: "waterBodies" as const, icon: Waves, title: "Water Bodies", desc: "Lakes and wetlands acting as natural heat sinks and recharge zones.", color: "text-heat-cold", barColor: "bg-heat-cold" },
  { key: "parks" as const, icon: ParkingSquare, title: "Parks & Gardens", desc: "Public green spaces providing urban cool islands.", color: "text-heat-mild", barColor: "bg-heat-mild" },
];

const VegetationSection = ({ vegetation, cityName }: VegetationSectionProps) => {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="py-24 md:py-32 relative" id="solutions">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-body tracking-widest uppercase text-primary mb-4 block animate-fade-in-up" style={{ opacity: inView ? undefined : 0 }}>
            Green Solutions — {cityName}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s", opacity: inView ? undefined : 0 }}>
            Nature's <span className="text-gradient-cool">Cooling System</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: inView ? undefined : 0 }}>
            Strategic vegetation deployment transforms {cityName}'s hotspots into livable spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((sol, i) => (
            <div key={sol.key} className="glass-card p-6 md:p-8 group hover:border-primary/30 transition-all animate-fade-in-up" style={{ animationDelay: `${0.15 * i}s`, opacity: inView ? undefined : 0 }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <sol.icon className={`w-6 h-6 ${sol.color} animate-leaf-sway`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-1">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{sol.desc}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground font-body">Effectiveness</span>
                  <span className={`text-sm font-display font-semibold ${sol.color}`}>{vegetation[sol.key]}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${sol.barColor} ${inView ? "animate-grow-up" : ""}`}
                    style={{ width: `${vegetation[sol.key]}%`, animationDelay: `${0.3 + 0.15 * i}s`, transformOrigin: "left" }}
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

import useInView from "@/hooks/useInView";
import useCountUp from "@/hooks/useCountUp";
import { Thermometer, TreePine, Wind, Droplets } from "lucide-react";

const stats = [
  { icon: Thermometer, value: 12, suffix: "°F", label: "Hotter than rural areas", color: "text-heat-hot" },
  { icon: TreePine, value: 40, suffix: "%", label: "Temperature reduction with tree canopy", color: "text-primary" },
  { icon: Wind, value: 25, suffix: "%", label: "Energy savings from urban forests", color: "text-heat-cold" },
  { icon: Droplets, value: 70, suffix: "%", label: "Stormwater absorbed by green spaces", color: "text-heat-cool" },
];

const StatCard = ({ icon: Icon, value, suffix, label, color, delay, inView }: {
  icon: typeof Thermometer; value: number; suffix: string; label: string; color: string; delay: number; inView: boolean;
}) => {
  const count = useCountUp(value, 2000, inView);

  return (
    <div
      className="glass-card p-6 md:p-8 animate-fade-in-up group hover:border-primary/30 transition-colors"
      style={{ animationDelay: `${delay}s`, opacity: inView ? undefined : 0 }}
    >
      <Icon className={`w-8 h-8 ${color} mb-4 group-hover:scale-110 transition-transform`} />
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-4xl md:text-5xl font-display font-bold text-foreground">{count}</span>
        <span className="text-2xl font-display font-bold text-muted-foreground">{suffix}</span>
      </div>
      <p className="text-sm text-muted-foreground font-body">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const { ref, inView } = useInView(0.2);

  return (
    <section ref={ref} className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-fade-in-up" style={{ opacity: inView ? undefined : 0 }}>
            The Numbers That <span className="text-gradient-heat">Matter</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: inView ? undefined : 0 }}>
            Urban heat islands are intensifying — but green solutions offer measurable relief.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={0.1 * i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

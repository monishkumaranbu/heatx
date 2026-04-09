import heroImage from "@/assets/hero-urban-heat.jpg";
import { Thermometer, Leaf } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Urban heat island contrasted with green vegetation"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Floating heat particles */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-heat-hot/10 animate-float blur-3xl" />
      <div className="absolute top-40 right-20 w-40 h-40 rounded-full bg-heat-warm/10 animate-float blur-3xl" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-40 left-1/3 w-24 h-24 rounded-full bg-primary/15 animate-float blur-2xl" style={{ animationDelay: "4s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
            <div className="flex items-center gap-2 px-4 py-2 glass-card">
              <Thermometer className="w-4 h-4 text-heat-hot" />
              <span className="text-sm font-body text-muted-foreground">Urban Heat Islands</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass-card">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-body text-muted-foreground">Green Infrastructure</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] mb-6 animate-fade-in-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
            <span className="text-gradient-heat">Urban Heat</span>
            <br />
            <span className="text-foreground">meets</span>
            <br />
            <span className="text-gradient-cool">Vegetation</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-body leading-relaxed mb-10 animate-fade-in-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
            Understanding how urban green spaces combat rising temperatures and create resilient cities for the future.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.8s", opacity: 0 }}>
            <button className="px-8 py-4 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Explore Data
            </button>
            <button className="px-8 py-4 glass-card text-foreground font-display font-semibold hover:bg-card/80 transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up" style={{ animationDelay: "1.2s", opacity: 0 }}>
          <span className="text-xs text-muted-foreground font-body tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

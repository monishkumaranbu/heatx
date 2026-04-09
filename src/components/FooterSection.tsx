import { Leaf } from "lucide-react";

const FooterSection = () => (
  <footer className="py-16 border-t border-border/30">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-foreground">UrbanGreen</span>
        </div>
        <p className="text-sm text-muted-foreground font-body">
          Building cooler, greener cities through data-driven solutions.
        </p>
        <p className="text-xs text-muted-foreground font-body">© 2026 UrbanGreen</p>
      </div>
    </div>
  </footer>
);

export default FooterSection;

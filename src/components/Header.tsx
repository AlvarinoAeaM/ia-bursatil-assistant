import { TrendingUp, BarChart3, Brain } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
              <div className="relative bg-gradient-to-br from-primary to-accent p-2.5 rounded-xl">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Stock<span className="text-gradient">AI</span>
              </h1>
              <p className="text-xs text-muted-foreground">Análisis Predictivo</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm font-medium">Mercado Abierto</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border/50">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono">v1.0</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

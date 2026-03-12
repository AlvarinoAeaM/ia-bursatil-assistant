import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Target, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { PredictionResult, StockData } from "@/types/stock";
import { cn } from "@/lib/utils";

interface PredictionCardProps {
  prediction: PredictionResult;
  stockData: StockData;
}

const PredictionCard = ({ prediction, stockData }: PredictionCardProps) => {
  const directionConfig = {
    up: {
      icon: TrendingUp,
      label: "SUBE",
      color: "text-success",
      bg: "bg-success/10",
      border: "border-success/30",
      glow: "glow-success",
    },
    down: {
      icon: TrendingDown,
      label: "BAJA",
      color: "text-destructive",
      bg: "bg-destructive/10",
      border: "border-destructive/30",
      glow: "glow-destructive",
    },
    neutral: {
      icon: Minus,
      label: "NEUTRAL",
      color: "text-warning",
      bg: "bg-warning/10",
      border: "border-warning/30",
      glow: "",
    },
  };

  const recommendationConfig = {
    buy: { label: "COMPRAR", color: "bg-success text-success-foreground" },
    sell: { label: "VENDER", color: "bg-destructive text-destructive-foreground" },
    hold: { label: "MANTENER", color: "bg-warning text-warning-foreground" },
  };

  const riskConfig = {
    low: { label: "Bajo", color: "text-success", icon: CheckCircle2 },
    medium: { label: "Medio", color: "text-warning", icon: Info },
    high: { label: "Alto", color: "text-destructive", icon: AlertTriangle },
  };

  const config = directionConfig[prediction.direction];
  const recConfig = recommendationConfig[prediction.recommendation];
  const risk = riskConfig[prediction.riskLevel];
  const DirectionIcon = config.icon;
  const RiskIcon = risk.icon;

  const priceChange = prediction.targetPrice - stockData.currentPrice;
  const percentChange = (priceChange / stockData.currentPrice) * 100;

  return (
    <Card className={cn("glass-card p-6 animate-scale-in", config.glow)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className={cn("p-3 rounded-xl", config.bg, config.border, "border")}>
            <DirectionIcon className={cn("w-8 h-8", config.color)} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xl font-bold">{stockData.symbol}</span>
              <Badge className={recConfig.color}>{recConfig.label}</Badge>
            </div>
            <p className={cn("text-sm font-medium", config.color)}>
              Pronóstico: {config.label}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-xs text-muted-foreground mb-1">Confianza</p>
          <div className="flex items-center gap-2">
            <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-1000", 
                  prediction.confidence >= 70 ? "bg-success" : 
                  prediction.confidence >= 50 ? "bg-warning" : "bg-destructive"
                )}
                style={{ width: `${prediction.confidence}%` }}
              />
            </div>
            <span className="font-mono text-sm font-semibold">{prediction.confidence}%</span>
          </div>
        </div>
      </div>

      {/* Price Target */}
      <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-secondary/30 border border-border/50">
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Precio Actual</p>
          <p className="font-mono text-lg font-semibold">${stockData.currentPrice.toFixed(2)}</p>
        </div>
        <div className="text-center border-x border-border/50">
          <p className="text-xs text-muted-foreground mb-1 flex items-center justify-center gap-1">
            <Target className="w-3 h-3" />
            Precio Objetivo
          </p>
          <p className={cn("font-mono text-lg font-bold", config.color)}>
            ${prediction.targetPrice.toFixed(2)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Variación Esperada</p>
          <p className={cn("font-mono text-lg font-semibold", config.color)}>
            {percentChange >= 0 ? "+" : ""}{percentChange.toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Technical Analysis Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
          <p className="text-xs text-muted-foreground mb-1">Tendencia</p>
          <p className="font-medium text-sm">{prediction.technicalAnalysis.trend}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
          <p className="text-xs text-muted-foreground mb-1">Momentum</p>
          <p className="font-medium text-sm">{prediction.technicalAnalysis.momentum}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
          <p className="text-xs text-muted-foreground mb-1">Soporte</p>
          <p className="font-mono text-sm">${prediction.technicalAnalysis.support.toFixed(2)}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
          <p className="text-xs text-muted-foreground mb-1">Resistencia</p>
          <p className="font-mono text-sm">${prediction.technicalAnalysis.resistance.toFixed(2)}</p>
        </div>
      </div>

      {/* Risk Level */}
      <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
        <RiskIcon className={cn("w-4 h-4", risk.color)} />
        <span className="text-sm text-muted-foreground">Nivel de Riesgo:</span>
        <span className={cn("font-medium text-sm", risk.color)}>{risk.label}</span>
      </div>

      {/* Reasoning */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Análisis y Razonamiento:</h4>
        <ul className="space-y-2">
          {prediction.reasoning.map((reason, index) => (
            <li 
              key={index} 
              className="flex items-start gap-2 text-sm animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-primary mt-1">•</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default PredictionCard;

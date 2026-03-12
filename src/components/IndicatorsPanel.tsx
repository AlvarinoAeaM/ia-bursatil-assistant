import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StockData } from "@/types/stock";
import { Activity, TrendingUp, TrendingDown, BarChart3, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

interface IndicatorsPanelProps {
  stockData: StockData;
}

const IndicatorsPanel = ({ stockData }: IndicatorsPanelProps) => {
  const getRSIStatus = (rsi: number) => {
    if (rsi >= 70) return { label: "Sobrecompra", color: "text-destructive", bg: "bg-destructive" };
    if (rsi <= 30) return { label: "Sobreventa", color: "text-success", bg: "bg-success" };
    return { label: "Neutral", color: "text-warning", bg: "bg-warning" };
  };

  const getMACDStatus = (macd: number, signal: number) => {
    if (macd > signal) return { label: "Alcista", color: "text-success", icon: TrendingUp };
    if (macd < signal) return { label: "Bajista", color: "text-destructive", icon: TrendingDown };
    return { label: "Neutral", color: "text-warning", icon: Activity };
  };

  const getSMAStatus = (price: number, sma: number) => {
    const diff = ((price - sma) / sma) * 100;
    if (diff > 2) return { label: `+${diff.toFixed(1)}% sobre SMA`, color: "text-success" };
    if (diff < -2) return { label: `${diff.toFixed(1)}% bajo SMA`, color: "text-destructive" };
    return { label: "En SMA", color: "text-muted-foreground" };
  };

  const rsiStatus = getRSIStatus(stockData.rsi);
  const macdStatus = getMACDStatus(stockData.macd, stockData.macdSignal);
  const sma20Status = getSMAStatus(stockData.currentPrice, stockData.sma20);
  const sma50Status = getSMAStatus(stockData.currentPrice, stockData.sma50);
  const MACDIcon = macdStatus.icon;

  const formatVolume = (vol: number) => {
    if (vol >= 1e9) return `${(vol / 1e9).toFixed(2)}B`;
    if (vol >= 1e6) return `${(vol / 1e6).toFixed(2)}M`;
    if (vol >= 1e3) return `${(vol / 1e3).toFixed(2)}K`;
    return vol.toString();
  };

  const formatMarketCap = (cap: number) => {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`;
    return `$${cap}`;
  };

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <BarChart3 className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">Indicadores Técnicos</h3>
          <p className="text-sm text-muted-foreground">Resumen del análisis</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* RSI */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">RSI (14)</span>
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-medium", rsiStatus.color)}>{rsiStatus.label}</span>
              <span className="font-mono font-semibold">{stockData.rsi.toFixed(1)}</span>
            </div>
          </div>
          <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
            <div className="absolute inset-0 flex">
              <div className="w-[30%] bg-success/30" />
              <div className="w-[40%] bg-warning/30" />
              <div className="w-[30%] bg-destructive/30" />
            </div>
            <div 
              className={cn("absolute top-0 h-full w-1 rounded-full transition-all", rsiStatus.bg)}
              style={{ left: `${stockData.rsi}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 (Sobreventa)</span>
            <span>50</span>
            <span>100 (Sobrecompra)</span>
          </div>
        </div>

        {/* MACD */}
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">MACD</span>
            <div className="flex items-center gap-2">
              <MACDIcon className={cn("w-4 h-4", macdStatus.color)} />
              <span className={cn("text-xs font-medium", macdStatus.color)}>{macdStatus.label}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">MACD Line</p>
              <p className="font-mono font-semibold">{stockData.macd.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Signal Line</p>
              <p className="font-mono font-semibold">{stockData.macdSignal.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Moving Averages */}
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Medias Móviles</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">SMA 20</span>
                <span className={cn("text-xs", sma20Status.color)}>{sma20Status.label}</span>
              </div>
              <p className="font-mono font-semibold">${stockData.sma20.toFixed(2)}</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">SMA 50</span>
                <span className={cn("text-xs", sma50Status.color)}>{sma50Status.label}</span>
              </div>
              <p className="font-mono font-semibold">${stockData.sma50.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Volume & Market Cap */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-secondary/50">
              <Activity className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Volumen</p>
              <p className="font-mono font-semibold">{formatVolume(stockData.volume)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-secondary/50">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Market Cap</p>
              <p className="font-mono font-semibold">{formatMarketCap(stockData.marketCap)}</p>
            </div>
          </div>
        </div>

        {/* P/E Ratio */}
        {stockData.peRatio > 0 && (
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">P/E Ratio</span>
              <span className="font-mono font-semibold">{stockData.peRatio.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default IndicatorsPanel;

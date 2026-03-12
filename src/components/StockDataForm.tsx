import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Search, TrendingUp, Activity, DollarSign, BarChart2 } from "lucide-react";
import { StockData, PredictionPeriod } from "@/types/stock";
import { toast } from "sonner";

interface StockDataFormProps {
  onAnalyze: (data: StockData, period: PredictionPeriod) => void;
  isLoading: boolean;
}

const StockDataForm = ({ onAnalyze, isLoading }: StockDataFormProps) => {
  const [period, setPeriod] = useState<PredictionPeriod>("5d");
  const [formData, setFormData] = useState<Partial<StockData>>({
    symbol: "",
    currentPrice: undefined,
    percentChange: undefined,
    volume: undefined,
    rsi: undefined,
    macd: undefined,
    macdSignal: undefined,
    sma20: undefined,
    sma50: undefined,
    marketCap: undefined,
    peRatio: undefined,
  });

  const handleInputChange = (field: keyof StockData, value: string) => {
    const numValue = value === "" ? undefined : parseFloat(value);
    setFormData(prev => ({ ...prev, [field]: field === "symbol" ? value.toUpperCase() : numValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.symbol || !formData.currentPrice) {
      toast.error("Por favor ingresa al menos el símbolo y precio actual");
      return;
    }

    const stockData: StockData = {
      symbol: formData.symbol || "",
      currentPrice: formData.currentPrice || 0,
      priceChange: 0,
      percentChange: formData.percentChange || 0,
      volume: formData.volume || 0,
      avgVolume: formData.volume || 0,
      marketCap: formData.marketCap || 0,
      peRatio: formData.peRatio || 0,
      eps: 0,
      high52Week: 0,
      low52Week: 0,
      rsi: formData.rsi || 50,
      macd: formData.macd || 0,
      macdSignal: formData.macdSignal || 0,
      sma20: formData.sma20 || formData.currentPrice || 0,
      sma50: formData.sma50 || formData.currentPrice || 0,
      sma200: formData.currentPrice || 0,
      beta: 1,
    };

    onAnalyze(stockData, period);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split("\n");
        const headers = lines[0].split(",").map(h => h.trim().toLowerCase());
        const values = lines[1].split(",").map(v => v.trim());
        
        const data: Partial<StockData> = {};
        headers.forEach((header, index) => {
          const value = values[index];
          if (header.includes("symbol") || header.includes("ticker")) {
            data.symbol = value.toUpperCase();
          } else if (header.includes("price") || header.includes("close")) {
            data.currentPrice = parseFloat(value);
          } else if (header.includes("change") && header.includes("%")) {
            data.percentChange = parseFloat(value);
          } else if (header.includes("volume")) {
            data.volume = parseFloat(value);
          } else if (header.includes("rsi")) {
            data.rsi = parseFloat(value);
          } else if (header === "macd") {
            data.macd = parseFloat(value);
          } else if (header.includes("signal")) {
            data.macdSignal = parseFloat(value);
          } else if (header.includes("sma20") || header.includes("sma_20")) {
            data.sma20 = parseFloat(value);
          } else if (header.includes("sma50") || header.includes("sma_50")) {
            data.sma50 = parseFloat(value);
          } else if (header.includes("market") && header.includes("cap")) {
            data.marketCap = parseFloat(value);
          } else if (header.includes("pe") || header.includes("p/e")) {
            data.peRatio = parseFloat(value);
          }
        });

        setFormData(data);
        toast.success("Datos CSV cargados correctamente");
      } catch {
        toast.error("Error al procesar el archivo CSV");
      }
    };
    reader.readAsText(file);
  };

  const loadSampleData = () => {
    setFormData({
      symbol: "AAPL",
      currentPrice: 178.50,
      percentChange: 2.35,
      volume: 52340000,
      rsi: 58.4,
      macd: 1.25,
      macdSignal: 0.89,
      sma20: 175.20,
      sma50: 172.80,
      marketCap: 2850000000000,
      peRatio: 28.5,
    });
    toast.success("Datos de ejemplo cargados");
  };

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Search className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Datos de la Acción</h2>
            <p className="text-sm text-muted-foreground">Ingresa los indicadores financieros</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={loadSampleData}>
            Ejemplo
          </Button>
          <label>
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleCSVUpload}
            />
            <Button variant="outline" size="sm" asChild>
              <span className="cursor-pointer">
                <Upload className="w-4 h-4 mr-1" />
                CSV
              </span>
            </Button>
          </label>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="w-3.5 h-3.5" />
              Símbolo
            </Label>
            <Input
              placeholder="AAPL"
              value={formData.symbol || ""}
              onChange={(e) => handleInputChange("symbol", e.target.value)}
              className="font-mono uppercase bg-secondary/50 border-border/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="w-3.5 h-3.5" />
              Precio Actual ($)
            </Label>
            <Input
              type="number"
              step="0.01"
              placeholder="178.50"
              value={formData.currentPrice || ""}
              onChange={(e) => handleInputChange("currentPrice", e.target.value)}
              className="font-mono bg-secondary/50 border-border/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <Activity className="w-3.5 h-3.5" />
              Variación (%)
            </Label>
            <Input
              type="number"
              step="0.01"
              placeholder="2.35"
              value={formData.percentChange || ""}
              onChange={(e) => handleInputChange("percentChange", e.target.value)}
              className="font-mono bg-secondary/50 border-border/50"
            />
          </div>
        </div>

        {/* Technical Indicators */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <BarChart2 className="w-4 h-4" />
            Indicadores Técnicos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">RSI (0-100)</Label>
              <Input
                type="number"
                step="0.1"
                placeholder="58.4"
                value={formData.rsi || ""}
                onChange={(e) => handleInputChange("rsi", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">MACD</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="1.25"
                value={formData.macd || ""}
                onChange={(e) => handleInputChange("macd", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">MACD Signal</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.89"
                value={formData.macdSignal || ""}
                onChange={(e) => handleInputChange("macdSignal", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Volumen</Label>
              <Input
                type="number"
                placeholder="52340000"
                value={formData.volume || ""}
                onChange={(e) => handleInputChange("volume", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
          </div>
        </div>

        {/* Moving Averages */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Medias Móviles</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">SMA 20</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="175.20"
                value={formData.sma20 || ""}
                onChange={(e) => handleInputChange("sma20", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">SMA 50</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="172.80"
                value={formData.sma50 || ""}
                onChange={(e) => handleInputChange("sma50", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Market Cap ($B)</Label>
              <Input
                type="number"
                placeholder="2850"
                value={formData.marketCap ? formData.marketCap / 1000000000 : ""}
                onChange={(e) => handleInputChange("marketCap", String(parseFloat(e.target.value) * 1000000000))}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">P/E Ratio</Label>
              <Input
                type="number"
                step="0.1"
                placeholder="28.5"
                value={formData.peRatio || ""}
                onChange={(e) => handleInputChange("peRatio", e.target.value)}
                className="font-mono bg-secondary/50 border-border/50"
              />
            </div>
          </div>
        </div>

        {/* Period Selection & Submit */}
        <div className="flex flex-col sm:flex-row gap-4 items-end pt-4 border-t border-border/50">
          <div className="space-y-2 flex-1 w-full sm:w-auto">
            <Label className="text-muted-foreground">Periodo de Predicción</Label>
            <Select value={period} onValueChange={(v) => setPeriod(v as PredictionPeriod)}>
              <SelectTrigger className="bg-secondary/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1d">1 Día</SelectItem>
                <SelectItem value="5d">5 Días</SelectItem>
                <SelectItem value="30d">30 Días</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button 
            type="submit" 
            variant="glow" 
            size="lg" 
            className="w-full sm:w-auto"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Analizando...
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4" />
                Analizar con IA
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default StockDataForm;

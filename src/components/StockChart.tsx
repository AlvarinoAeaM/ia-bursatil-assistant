import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, ReferenceLine } from "recharts";
import { StockData, PredictionResult } from "@/types/stock";
import { TrendingUp } from "lucide-react";

interface StockChartProps {
  stockData: StockData;
  prediction: PredictionResult;
  period: string;
}

const StockChart = ({ stockData, prediction, period }: StockChartProps) => {
  // Generate simulated historical data and prediction
  const generateChartData = () => {
    const data = [];
    const basePrice = stockData.currentPrice;
    const days = period === "1d" ? 24 : period === "5d" ? 5 : 30;
    const isHourly = period === "1d";
    
    // Historical data (simulated)
    for (let i = days; i > 0; i--) {
      const variation = (Math.random() - 0.5) * basePrice * 0.02;
      data.push({
        label: isHourly ? `${24 - i}:00` : `D-${i}`,
        price: basePrice - (i * basePrice * 0.002) + variation,
        type: "historical",
      });
    }
    
    // Current price
    data.push({
      label: isHourly ? "Ahora" : "Hoy",
      price: basePrice,
      type: "current",
    });
    
    // Predicted price
    const predictionDays = period === "1d" ? 1 : period === "5d" ? 5 : 30;
    const priceStep = (prediction.targetPrice - basePrice) / predictionDays;
    
    for (let i = 1; i <= predictionDays; i++) {
      const variation = (Math.random() - 0.5) * Math.abs(priceStep) * 0.3;
      data.push({
        label: isHourly ? `+${i}h` : `+${i}d`,
        price: basePrice + (priceStep * i) + variation,
        predicted: basePrice + (priceStep * i) + variation,
        type: "prediction",
      });
    }
    
    return data;
  };

  const chartData = generateChartData();
  const minPrice = Math.min(...chartData.map(d => d.price || d.predicted || 0)) * 0.995;
  const maxPrice = Math.max(...chartData.map(d => d.price || d.predicted || 0)) * 1.005;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl">
          <p className="text-xs text-muted-foreground mb-1">{label}</p>
          <p className="font-mono font-semibold text-primary">
            ${(data.price || data.predicted)?.toFixed(2)}
          </p>
          {data.type === "prediction" && (
            <p className="text-xs text-muted-foreground mt-1">Predicción IA</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">Gráfico de Predicción</h3>
          <p className="text-sm text-muted-foreground">
            Histórico y proyección para {period === "1d" ? "1 día" : period === "5d" ? "5 días" : "30 días"}
          </p>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="predictionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={prediction.direction === "up" ? "hsl(160, 84%, 39%)" : "hsl(0, 72%, 55%)"} stopOpacity={0.3} />
                <stop offset="95%" stopColor={prediction.direction === "up" ? "hsl(160, 84%, 39%)" : "hsl(0, 72%, 55%)"} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
            <XAxis 
              dataKey="label" 
              stroke="hsl(215, 20%, 55%)" 
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              domain={[minPrice, maxPrice]}
              stroke="hsl(215, 20%, 55%)"
              fontSize={12}
              tickLine={false}
              tickFormatter={(value) => `$${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine 
              y={stockData.currentPrice} 
              stroke="hsl(215, 20%, 55%)" 
              strokeDasharray="5 5"
              label={{ value: "Actual", fill: "hsl(215, 20%, 55%)", fontSize: 10 }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(173, 80%, 50%)"
              strokeWidth={2}
              fill="url(#priceGradient)"
              dot={false}
              activeDot={{ r: 4, fill: "hsl(173, 80%, 50%)" }}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke={prediction.direction === "up" ? "hsl(160, 84%, 39%)" : "hsl(0, 72%, 55%)"}
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#predictionGradient)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Histórico</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${prediction.direction === "up" ? "bg-success" : "bg-destructive"}`} />
          <span className="text-xs text-muted-foreground">Predicción IA</span>
        </div>
      </div>
    </Card>
  );
};

export default StockChart;

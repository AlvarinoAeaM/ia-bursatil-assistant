import { useState } from "react";
import Header from "@/components/Header";
import StockDataForm from "@/components/StockDataForm";
import PredictionCard from "@/components/PredictionCard";
import StockChart from "@/components/StockChart";
import IndicatorsPanel from "@/components/IndicatorsPanel";
import { StockData, PredictionResult, PredictionPeriod } from "@/types/stock";
import { analyzeStock } from "@/lib/stockAnalysis";
import { Brain, BarChart3, Zap, Shield } from "lucide-react";

const Index = () => {
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [period, setPeriod] = useState<PredictionPeriod>("5d");
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (data: StockData, selectedPeriod: PredictionPeriod) => {
    setIsLoading(true);
    setPeriod(selectedPeriod);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = analyzeStock(data, selectedPeriod);
    setStockData(data);
    setPrediction(result);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Hero Section - shown when no analysis yet */}
        {!prediction && !isLoading && (
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by AI</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Análisis <span className="text-gradient">Inteligente</span> de Acciones
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Ingresa los datos financieros de cualquier acción y obtén un pronóstico detallado 
              con recomendaciones de compra, venta o mantenimiento basadas en análisis técnico.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
              <div className="p-4 rounded-xl bg-card/50 border border-border/50">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Brain className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-medium mb-1">Análisis IA</h3>
                <p className="text-sm text-muted-foreground">Algoritmos avanzados de predicción</p>
              </div>
              <div className="p-4 rounded-xl bg-card/50 border border-border/50">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-5 h-5 text-success" />
                </div>
                <h3 className="font-medium mb-1">Indicadores Técnicos</h3>
                <p className="text-sm text-muted-foreground">RSI, MACD, SMA y más</p>
              </div>
              <div className="p-4 rounded-xl bg-card/50 border border-border/50">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-5 h-5 text-warning" />
                </div>
                <h3 className="font-medium mb-1">Gestión de Riesgo</h3>
                <p className="text-sm text-muted-foreground">Evaluación de niveles de riesgo</p>
              </div>
            </div>
          </div>
        )}

        {/* Data Form */}
        <div className="mb-8">
          <StockDataForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* Results Section */}
        {(prediction && stockData) && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <PredictionCard prediction={prediction} stockData={stockData} />
              <StockChart stockData={stockData} prediction={prediction} period={period} />
            </div>
            <div>
              <IndicatorsPanel stockData={stockData} />
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full animate-pulse" />
              <div className="relative bg-card p-6 rounded-2xl border border-border/50">
                <Brain className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </div>
            <p className="mt-6 text-lg font-medium">Analizando datos...</p>
            <p className="text-sm text-muted-foreground">La IA está procesando los indicadores técnicos</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground">
            StockAI - Herramienta de análisis predictivo. Los pronósticos son orientativos y no constituyen asesoría financiera.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

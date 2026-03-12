import { StockData, PredictionResult, PredictionPeriod } from "@/types/stock";

export function analyzeStock(data: StockData, period: PredictionPeriod): PredictionResult {
  const reasoning: string[] = [];
  let bullishScore = 0;
  let bearishScore = 0;

  // RSI Analysis
  if (data.rsi < 30) {
    bullishScore += 2;
    reasoning.push(`RSI en ${data.rsi.toFixed(1)} indica sobreventa - posible rebote alcista.`);
  } else if (data.rsi > 70) {
    bearishScore += 2;
    reasoning.push(`RSI en ${data.rsi.toFixed(1)} indica sobrecompra - posible corrección a la baja.`);
  } else if (data.rsi > 50) {
    bullishScore += 1;
    reasoning.push(`RSI en ${data.rsi.toFixed(1)} muestra momentum positivo moderado.`);
  } else {
    bearishScore += 1;
    reasoning.push(`RSI en ${data.rsi.toFixed(1)} muestra momentum negativo moderado.`);
  }

  // MACD Analysis
  const macdDiff = data.macd - data.macdSignal;
  if (macdDiff > 0) {
    bullishScore += 2;
    reasoning.push(`MACD (${data.macd.toFixed(2)}) sobre la línea de señal (${data.macdSignal.toFixed(2)}) - señal alcista.`);
  } else {
    bearishScore += 2;
    reasoning.push(`MACD (${data.macd.toFixed(2)}) bajo la línea de señal (${data.macdSignal.toFixed(2)}) - señal bajista.`);
  }

  // SMA Analysis
  if (data.currentPrice > data.sma20 && data.currentPrice > data.sma50) {
    bullishScore += 2;
    reasoning.push(`Precio ($${data.currentPrice.toFixed(2)}) sobre SMA20 y SMA50 - tendencia alcista confirmada.`);
  } else if (data.currentPrice < data.sma20 && data.currentPrice < data.sma50) {
    bearishScore += 2;
    reasoning.push(`Precio ($${data.currentPrice.toFixed(2)}) bajo SMA20 y SMA50 - tendencia bajista confirmada.`);
  } else if (data.currentPrice > data.sma20) {
    bullishScore += 1;
    reasoning.push(`Precio sobre SMA20 pero bajo SMA50 - tendencia mixta con sesgo alcista a corto plazo.`);
  } else {
    bearishScore += 1;
    reasoning.push(`Precio bajo SMA20 pero sobre SMA50 - tendencia mixta con presión bajista a corto plazo.`);
  }

  // Golden/Death Cross
  if (data.sma20 > data.sma50) {
    bullishScore += 1;
    reasoning.push("SMA20 sobre SMA50 sugiere fortaleza en tendencia de mediano plazo.");
  } else {
    bearishScore += 1;
    reasoning.push("SMA20 bajo SMA50 sugiere debilidad en tendencia de mediano plazo.");
  }

  // Recent price change
  if (data.percentChange > 2) {
    bullishScore += 1;
    reasoning.push(`Cambio reciente de +${data.percentChange.toFixed(2)}% muestra fuerte momentum comprador.`);
  } else if (data.percentChange < -2) {
    bearishScore += 1;
    reasoning.push(`Cambio reciente de ${data.percentChange.toFixed(2)}% muestra fuerte presión vendedora.`);
  }

  // P/E Ratio (if available)
  if (data.peRatio > 0) {
    if (data.peRatio < 15) {
      bullishScore += 1;
      reasoning.push(`P/E ratio de ${data.peRatio.toFixed(1)} sugiere posible subvaluación.`);
    } else if (data.peRatio > 30) {
      bearishScore += 1;
      reasoning.push(`P/E ratio de ${data.peRatio.toFixed(1)} sugiere posible sobrevaluación.`);
    }
  }

  // Calculate direction and confidence
  const totalScore = bullishScore + bearishScore;
  const netScore = bullishScore - bearishScore;
  const confidence = Math.min(Math.round((Math.abs(netScore) / totalScore) * 100 + 50), 95);

  let direction: "up" | "down" | "neutral";
  let recommendation: "buy" | "sell" | "hold";

  if (netScore >= 3) {
    direction = "up";
    recommendation = "buy";
  } else if (netScore <= -3) {
    direction = "down";
    recommendation = "sell";
  } else if (netScore > 0) {
    direction = "up";
    recommendation = "hold";
  } else if (netScore < 0) {
    direction = "down";
    recommendation = "hold";
  } else {
    direction = "neutral";
    recommendation = "hold";
  }

  // Calculate target price based on period
  const periodMultiplier = period === "1d" ? 0.02 : period === "5d" ? 0.05 : 0.12;
  const priceChangePercent = (netScore / totalScore) * periodMultiplier * 100;
  const targetPrice = data.currentPrice * (1 + priceChangePercent / 100);

  // Calculate support and resistance
  const volatility = Math.abs(data.currentPrice - data.sma20) / data.sma20;
  const support = data.currentPrice * (1 - volatility - 0.02);
  const resistance = data.currentPrice * (1 + volatility + 0.02);

  // Determine risk level
  let riskLevel: "low" | "medium" | "high";
  if (data.rsi > 70 || data.rsi < 30 || Math.abs(netScore) <= 1) {
    riskLevel = "high";
  } else if (Math.abs(netScore) >= 4) {
    riskLevel = "low";
  } else {
    riskLevel = "medium";
  }

  // Determine trend and momentum descriptions
  const trend = direction === "up" ? "Alcista" : direction === "down" ? "Bajista" : "Lateral";
  const momentum = data.rsi > 50 ? "Positivo" : data.rsi < 50 ? "Negativo" : "Neutral";

  return {
    direction,
    confidence,
    recommendation,
    targetPrice,
    reasoning,
    technicalAnalysis: {
      trend,
      momentum,
      volatility: volatility > 0.05 ? "Alta" : volatility > 0.02 ? "Media" : "Baja",
      support,
      resistance,
    },
    riskLevel,
  };
}

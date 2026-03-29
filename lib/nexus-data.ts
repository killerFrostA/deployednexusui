export const NEXUS_DATA = {
  kpis: [
    { label: "Signal Coverage", value: "47.3%", delta: "+2.1%", up: true, sparkline: [30, 35, 32, 40, 38, 44, 47] },
    { label: "Active Regime", value: "Risk-Off", delta: null, up: false, sparkline: [60, 55, 50, 45, 40, 38, 35] },
    { label: "Trade Signal Rate", value: "62.8%", delta: "+5.4%", up: true, sparkline: [45, 48, 52, 55, 58, 60, 63] },
    { label: "Pattern Accuracy", value: "74.1%", delta: "+1.2%", up: true, sparkline: [68, 70, 69, 72, 71, 73, 74] },
    { label: "Sentiment Score", value: "+0.68", delta: "-0.04", up: false, sparkline: [0.72, 0.75, 0.73, 0.70, 0.69, 0.71, 0.68] },
  ],

  agent1: {
    currencyStrength: [
      { currency: "USD", score: 2.4 },
      { currency: "EUR", score: 1.1 },
      { currency: "GBP", score: -0.3 },
      { currency: "JPY", score: -1.8 },
      { currency: "CHF", score: -0.9 },
    ],
    events: [
      { time: "08:30 UTC", currency: "USD", event: "Non-Farm Payrolls", impact: "HIGH", actual: "256K", forecast: "164K", surprise: 92, up: true },
      { time: "10:00 UTC", currency: "USD", event: "CPI YoY", impact: "HIGH", actual: "3.2%", forecast: "3.4%", surprise: -0.2, up: false },
      { time: "09:30 UTC", currency: "EUR", event: "GDP Flash QoQ", impact: "MED", actual: "0.3%", forecast: "0.2%", surprise: 0.1, up: true },
      { time: "09:00 UTC", currency: "GBP", event: "Manufacturing PMI", impact: "MED", actual: "47.2", forecast: "48.1", surprise: -0.9, up: false },
      { time: "11:00 UTC", currency: "USD", event: "Retail Sales MoM", impact: "HIGH", actual: "0.6%", forecast: "0.4%", surprise: 0.2, up: true },
    ],
    signalConsistency: { strong: 38, neutral: 24, weak: 38 },
    macro: {
      rate: "5.50%",
      rateChange: "+0.25",
      inflation: "3.2%",
      rateVsAvg: "+0.75",
    },
  },

  agent2: {
    regimeData: {
      dates: ["Feb 01", "Feb 04", "Feb 07", "Feb 10", "Feb 13", "Feb 16", "Feb 19", "Feb 22", "Feb 25", "Feb 28", "Mar 03", "Mar 06", "Mar 09", "Mar 12", "Mar 15", "Mar 18", "Mar 21", "Mar 24", "Mar 27", "Mar 30", "Apr 02", "Apr 05", "Apr 08", "Apr 11", "Apr 14", "Apr 17", "Apr 20", "Apr 23", "Apr 26", "Apr 29"],
      vix: [18, 19, 22, 25, 28, 30, 32, 35, 33, 30, 28, 25, 22, 20, 19, 21, 24, 27, 30, 33, 35, 38, 36, 33, 30, 28, 26, 24, 23, 24],
      dxy: [42, 43, 45, 48, 50, 52, 55, 58, 56, 53, 50, 48, 45, 43, 42, 44, 47, 50, 53, 56, 58, 61, 59, 56, 53, 50, 48, 46, 44, 45],
      gold: [55, 57, 60, 63, 66, 69, 72, 75, 73, 70, 67, 64, 61, 58, 56, 59, 62, 65, 68, 71, 74, 77, 75, 72, 69, 66, 63, 61, 59, 60],
      us10y: [50, 48, 45, 42, 39, 36, 33, 30, 32, 35, 38, 41, 44, 47, 49, 46, 43, 40, 37, 34, 31, 28, 30, 33, 36, 39, 42, 44, 46, 45],
    },
    indicators: [
      { name: "VIX", value: "24.3", delta: "+3.2", up: true, sparkline: [18, 20, 22, 25, 23, 24, 24] },
      { name: "DXY", value: "103.2", delta: "+0.8", up: true, sparkline: [102, 102.5, 103, 103.5, 103.2, 103.1, 103.2] },
      { name: "GOLD", value: "$2,041", delta: "+18", up: true, sparkline: [2010, 2015, 2025, 2030, 2035, 2038, 2041] },
      { name: "US10Y", value: "4.68%", delta: "-0.05", up: false, sparkline: [4.75, 4.73, 4.71, 4.70, 4.69, 4.68, 4.68] },
    ],
    regime: "RISK-OFF",
    confidence: 82,
  },

  agent3: {
    candles: [
      { o: 1.0910, h: 1.0925, l: 1.0905, c: 1.0920 },
      { o: 1.0920, h: 1.0935, l: 1.0915, c: 1.0930 },
      { o: 1.0930, h: 1.0940, l: 1.0920, c: 1.0925 },
      { o: 1.0925, h: 1.0930, l: 1.0910, c: 1.0915 },
      { o: 1.0915, h: 1.0928, l: 1.0908, c: 1.0922 },
      { o: 1.0922, h: 1.0945, l: 1.0918, c: 1.0940 },
      { o: 1.0940, h: 1.0958, l: 1.0935, c: 1.0950 },
      { o: 1.0950, h: 1.0960, l: 1.0942, c: 1.0945 },
      { o: 1.0945, h: 1.0955, l: 1.0930, c: 1.0935 },
      { o: 1.0935, h: 1.0948, l: 1.0925, c: 1.0942 },
      { o: 1.0942, h: 1.0955, l: 1.0938, c: 1.0950 },
      { o: 1.0950, h: 1.0965, l: 1.0945, c: 1.0960 },
      { o: 1.0960, h: 1.0970, l: 1.0950, c: 1.0955 },
      { o: 1.0955, h: 1.0962, l: 1.0940, c: 1.0942 },
      { o: 1.0942, h: 1.0950, l: 1.0930, c: 1.0935 },
      { o: 1.0935, h: 1.0945, l: 1.0920, c: 1.0925 },
      { o: 1.0925, h: 1.0940, l: 1.0920, c: 1.0938 },
      { o: 1.0938, h: 1.0955, l: 1.0932, c: 1.0948 },
      { o: 1.0948, h: 1.0965, l: 1.0945, c: 1.0960 },
      { o: 1.0960, h: 1.0975, l: 1.0952, c: 1.0968 },
    ],
    signals: [
      { pair: "EURUSD", rsi: 58.3, macd: "up", bb: "Mid", signal: "TRADE", status: "green" },
      { pair: "USDJPY", rsi: 72.1, macd: "down", bb: "Upper", signal: "NO TRADE", status: "red" },
      { pair: "GBPUSD", rsi: 44.6, macd: "up", bb: "Lower", signal: "TRADE", status: "green" },
      { pair: "USDCHF", rsi: 51.2, macd: "flat", bb: "Mid", signal: "NEUTRAL", status: "neutral" },
    ],
    falseSignalRate: 18.4,
    signalDelay: "340ms",
    dailySignals: 12,
  },

  agent4: {
    patterns: [
      { name: "Head & Shoulders", confidence: 74, pair: "GBPUSD", timeframe: "1H" },
      { name: "Double Top", confidence: 81, pair: "USDJPY", timeframe: "4H" },
      { name: "Bull Flag", confidence: 67, pair: "AUDUSD", timeframe: "1H" },
      { name: "Ascending Triangle", confidence: 88, pair: "EURUSD", timeframe: "4H" },
    ],
    radar: {
      labels: ["Symmetry", "Amplitude", "Duration", "Vol. Profile", "Slope Ratio", "Clarity"],
      values: [0.82, 0.67, 0.74, 0.59, 0.88, 0.71],
    },
    diagnosis: "EURUSD 4H — Ascending Triangle detected with 88% confidence. Breakout probability: HIGH. Recommended action: Monitor neckline at 1.0952.",
  },

  agent5: {
    news: [
      { sentiment: "BULL", headline: "Fed signals potential rate pause amid cooling inflation data", pair: "EURUSD", confidence: 91, time: "2m ago", source: "Reuters" },
      { sentiment: "BEAR", headline: "UK recession fears grow as manufacturing PMI contracts further", pair: "GBPUSD", confidence: 87, time: "8m ago", source: "Bloomberg" },
      { sentiment: "BULL", headline: "Strong US jobs data boosts dollar sentiment across majors", pair: "USDJPY", confidence: 84, time: "15m ago", source: "FX Street" },
      { sentiment: "NEUTRAL", headline: "ECB members divided on next policy move, sources say", pair: "EURUSD", confidence: 62, time: "28m ago", source: "Reuters" },
      { sentiment: "BEAR", headline: "Japan intervention concerns resurface as yen weakens past 155", pair: "USDJPY", confidence: 79, time: "42m ago", source: "Bloomberg" },
      { sentiment: "BULL", headline: "Swiss franc gains on safe-haven flows amid geopolitical tensions", pair: "USDCHF", confidence: 73, time: "1h ago", source: "FX Street" },
    ],
    sentimentByCurrency: [
      { currency: "USD", score: 0.72 },
      { currency: "EUR", score: 0.41 },
      { currency: "GBP", score: -0.28 },
      { currency: "JPY", score: -0.55 },
      { currency: "CHF", score: 0.10 },
    ],
    signalStrength: { strong: 42, moderate: 31, weak: 27 },
    coverage: {
      sourcesActive: 14,
      articlesProcessed: 847,
      consensusRate: "73.2%",
      directionalAccuracy: "68.5%",
    },
  },
}

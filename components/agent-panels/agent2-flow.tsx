"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

const lineColors = {
  vix: "#EF4444",
  dxy: "#D4A04A",
  gold: "#E8B84B",
  us10y: "#C89030",
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ v, i }))
  return (
    <div className="h-8 w-16">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
          <defs>
            <linearGradient id={`ind-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#ind-${color.replace("#", "")})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ color: string; name: string; value: number }>; label?: string }) {
  if (!active || !payload) return null
  return (
    <div className="backdrop-blur-xl bg-black/80 border border-amber-400/15 rounded-xl px-3 py-2 text-xs">
      <p className="text-amber-200/40 mb-1 font-mono">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-amber-100/60">{entry.name}:</span>
          <span className="text-amber-50 font-mono font-medium">{entry.value.toFixed(1)}</span>
        </div>
      ))}
    </div>
  )
}

export function Agent2Flow() {
  const { regimeData, indicators, regime, confidence } = NEXUS_DATA.agent2
  const chartData = regimeData.dates.map((date, i) => ({
    date,
    VIX: regimeData.vix[i],
    DXY: regimeData.dxy[i],
    GOLD: regimeData.gold[i],
    US10Y: regimeData.us10y[i],
  }))

  const indicatorColors = [lineColors.vix, lineColors.dxy, lineColors.gold, lineColors.us10y]

  return (
    <div className="flex flex-col gap-5">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-amber-50">FLOW / Risk Regime</h2>
        <p className="text-xs text-amber-200/35 mt-0.5">Agent 2 -- Cross-Asset Flow Analysis & Regime Detection</p>
      </div>

      {/* Multi-line Chart */}
      <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-amber-50 mb-4">Normalized Asset Performance (0-100)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                {Object.entries(lineColors).map(([key, color]) => (
                  <linearGradient key={key} id={`flow-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.15} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,160,74,0.06)" />
              <XAxis
                dataKey="date"
                tick={{ fill: "rgba(212,160,74,0.3)", fontSize: 10 }}
                axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                tickLine={false}
                interval={4}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "rgba(212,160,74,0.3)", fontSize: 10 }}
                axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                tickLine={false}
                width={30}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ paddingTop: 8 }}
                formatter={(value: string) => <span className="text-xs text-amber-200/40">{value}</span>}
              />
              <Area type="monotone" dataKey="VIX" stroke={lineColors.vix} strokeWidth={2} fill="url(#flow-vix)" dot={false} />
              <Area type="monotone" dataKey="DXY" stroke={lineColors.dxy} strokeWidth={2} fill="url(#flow-dxy)" dot={false} />
              <Area type="monotone" dataKey="GOLD" stroke={lineColors.gold} strokeWidth={2} fill="url(#flow-gold)" dot={false} />
              <Area type="monotone" dataKey="US10Y" stroke={lineColors.us10y} strokeWidth={2} fill="url(#flow-us10y)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Indicator Cards */}
      <div className="grid grid-cols-4 gap-3">
        {indicators.map((ind, i) => (
          <Card
            key={ind.name}
            className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-4 transition-all duration-500 hover:bg-amber-400/[0.05] hover:-translate-y-0.5 hover:border-amber-400/15"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider font-medium">{ind.name}</p>
                <p className="text-lg font-bold text-amber-50 font-mono mt-1">{ind.value}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {ind.up ? (
                    <TrendingUp className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-400" />
                  )}
                  <span className={`text-xs font-mono font-medium ${ind.up ? "text-emerald-400" : "text-red-400"}`}>
                    {ind.delta}
                  </span>
                </div>
              </div>
              <MiniSparkline data={ind.sparkline} color={indicatorColors[i]} />
            </div>
          </Card>
        ))}
      </div>

      {/* Regime Badge */}
      <Card className="bg-amber-400/[0.06] border border-amber-400/20 rounded-2xl p-5">
        <div className="flex items-center justify-center gap-4">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400" />
          </span>
          <span className="text-lg font-bold text-amber-300 tracking-wide">{regime} REGIME</span>
          <span className="text-amber-200/25">--</span>
          <span className="text-sm text-amber-100/50">
            Confidence: <span className="text-amber-300 font-mono font-bold">{confidence}%</span>
          </span>
        </div>
      </Card>
    </div>
  )
}

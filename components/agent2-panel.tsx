"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ReferenceArea,
} from "recharts"

const lineData = NEXUS_DATA.agent2.regimeData.dates.map((date, i) => ({
  date,
  VIX: NEXUS_DATA.agent2.regimeData.vix[i],
  DXY: NEXUS_DATA.agent2.regimeData.dxy[i],
  GOLD: NEXUS_DATA.agent2.regimeData.gold[i],
  US10Y: NEXUS_DATA.agent2.regimeData.us10y[i],
}))

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 60
    const y = 20 - ((v - min) / range) * 18
    return `${x},${y}`
  }).join(" ")
  return (
    <svg width="60" height="22" viewBox="0 0 60 22" className="inline-block">
      <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  )
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (active && payload?.length) {
    return (
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-3">
        <p className="text-white/60 text-xs mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm" style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function Agent2Panel() {
  const { indicators, regime, confidence } = NEXUS_DATA.agent2
  const colors = { VIX: "#EF4444", DXY: "#0EA5E9", GOLD: "#F59E0B", US10Y: "#8B5CF6" }

  return (
    <div className="flex flex-col gap-6">
      {/* Multi-line chart */}
      <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Risk Regime Indicators</h3>
        <p className="text-white/50 text-sm mb-5">Normalized 0-100 scale - Last 30 trading days</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <defs>
              <linearGradient id="riskOffFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} interval={4} />
            <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} width={35} />
            <Tooltip content={<ChartTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value: string) => <span className="text-white/70 text-xs ml-1">{value}</span>}
            />
            <ReferenceArea x1="Mar 18" x2="Apr 11" fill="url(#riskOffFill)" stroke="#F59E0B" strokeOpacity={0.15} strokeDasharray="3 3" />
            <Line type="monotone" dataKey="VIX" stroke={colors.VIX} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="DXY" stroke={colors.DXY} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="GOLD" stroke={colors.GOLD} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="US10Y" stroke={colors.US10Y} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Indicator cards */}
      <div className="grid grid-cols-4 gap-4">
        {indicators.map((ind, i) => {
          const colorMap: Record<string, string> = { VIX: "#EF4444", DXY: "#0EA5E9", GOLD: "#F59E0B", US10Y: "#8B5CF6" }
          const c = colorMap[ind.name] || "#0EA5E9"
          return (
            <Card key={i} className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-5 transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5">
              <p className="text-white/50 text-xs mb-1">{ind.name}</p>
              <p className="text-2xl font-mono font-semibold text-white">{ind.value}</p>
              <div className="flex items-center justify-between mt-2">
                <span className={`text-sm font-mono ${ind.up ? "text-emerald-400" : "text-red-400"}`}>
                  {ind.up ? "\u25B2" : "\u25BC"} {ind.delta}
                </span>
                <MiniSparkline data={ind.sparkline} color={c} />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Regime badge */}
      <Card className="backdrop-blur-xl bg-amber-500/10 border border-amber-400/25 rounded-3xl p-6">
        <div className="flex items-center justify-center gap-4">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-amber-400/40 animate-ping" />
          </div>
          <span className="text-xl font-semibold text-amber-300 tracking-wide">
            {regime} REGIME
          </span>
          <span className="text-white/50">|</span>
          <span className="text-white/70 font-mono">Confidence: {confidence}%</span>
        </div>
      </Card>
    </div>
  )
}

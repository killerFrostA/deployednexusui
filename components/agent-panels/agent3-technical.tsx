"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus, Clock, Zap } from "lucide-react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  ReferenceLine,
} from "recharts"

export function Agent3Technical() {
  const { candles, signals, falseSignalRate, signalDelay, dailySignals } = NEXUS_DATA.agent3

  const candleData = candles.map((c, i) => {
    const bull = c.c >= c.o
    return {
      index: i + 1,
      low: c.l,
      bodyBottom: Math.min(c.o, c.c),
      bodyHeight: Math.abs(c.c - c.o),
      high: c.h,
      bull,
      fill: bull ? "#10B981" : "#EF4444",
    }
  })

  return (
    <div className="flex flex-col gap-5">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-amber-50">Technical / Microstructure</h2>
        <p className="text-xs text-amber-200/35 mt-0.5">Agent 3 -- Price Action Analysis & Signal Generation</p>
      </div>

      <div className="flex gap-5">
        {/* Left - Chart */}
        <div className="flex-[55] min-w-0">
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5 h-full">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-amber-50">EURUSD -- 1H Candle Analysis</h3>
              <p className="text-[11px] text-amber-200/30 mt-0.5">Last 20 candles</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={candleData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,160,74,0.06)" />
                  <XAxis
                    dataKey="index"
                    tick={{ fill: "rgba(212,160,74,0.3)", fontSize: 9 }}
                    axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={["dataMin - 0.001", "dataMax + 0.001"]}
                    tick={{ fill: "rgba(212,160,74,0.3)", fontSize: 9 }}
                    axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                    tickLine={false}
                    width={52}
                    tickFormatter={(v: number) => v.toFixed(4)}
                  />
                  <ReferenceLine y={1.0950} stroke="rgba(212,160,74,0.12)" strokeDasharray="5 5" />
                  <Bar dataKey="bodyHeight" stackId="candle" radius={[3, 3, 0, 0]} barSize={12}>
                    {candleData.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right - Signals */}
        <div className="flex-[45] flex flex-col gap-4 min-w-0">
          {/* Signals Table */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-4">Microstructure Signals</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-amber-200/30 uppercase tracking-wider">
                    <th className="text-left pb-3 font-medium">Pair</th>
                    <th className="text-right pb-3 font-medium">RSI</th>
                    <th className="text-center pb-3 font-medium">MACD</th>
                    <th className="text-center pb-3 font-medium">BB</th>
                    <th className="text-right pb-3 font-medium">Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {signals.map((sig, i) => (
                    <tr key={i} className="border-t border-amber-400/[0.05] hover:bg-amber-400/[0.03] transition-colors">
                      <td className="py-3 font-semibold text-amber-100/70 font-mono">{sig.pair}</td>
                      <td className="py-3 text-right font-mono text-amber-50/60">{sig.rsi.toFixed(1)}</td>
                      <td className="py-3 text-center">
                        {sig.macd === "up" && <TrendingUp className="h-3.5 w-3.5 text-emerald-400 mx-auto" />}
                        {sig.macd === "down" && <TrendingDown className="h-3.5 w-3.5 text-red-400 mx-auto" />}
                        {sig.macd === "flat" && <Minus className="h-3.5 w-3.5 text-amber-200/25 mx-auto" />}
                      </td>
                      <td className="py-3 text-center text-amber-200/40">{sig.bb}</td>
                      <td className="py-3 text-right">
                        <Badge
                          className={`text-[10px] rounded-xl border ${
                            sig.status === "green"
                              ? "bg-emerald-500/20 text-emerald-400 border-emerald-400/30"
                              : sig.status === "red"
                                ? "bg-red-500/20 text-red-400 border-red-400/30"
                                : "bg-amber-200/10 text-amber-200/40 border-amber-200/10"
                          }`}
                        >
                          {sig.signal}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* False Signal Rate Gauge */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-3">False Signal Rate</h3>
            <div className="flex items-center justify-center py-3">
              <div className="relative w-32 h-16 overflow-hidden">
                <svg viewBox="0 0 120 60" className="w-full h-full">
                  <path
                    d="M10,55 A50,50 0 0,1 110,55"
                    fill="none"
                    stroke="rgba(212,160,74,0.1)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10,55 A50,50 0 0,1 110,55"
                    fill="none"
                    stroke="url(#gaugeGradientGold)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(falseSignalRate / 100) * 157} 157`}
                  />
                  <defs>
                    <linearGradient id="gaugeGradientGold" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="50%" stopColor="#D4A04A" />
                      <stop offset="100%" stopColor="#EF4444" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-end justify-center pb-0">
                  <span className="text-xl font-bold text-amber-50 font-mono">{falseSignalRate}%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* KPI Pills */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                <Clock className="h-4 w-4 text-amber-400" />
              </div>
              <div>
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider">Sig-Exec Delay</p>
                <p className="text-sm font-bold text-amber-50 font-mono">{signalDelay}</p>
              </div>
            </Card>
            <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                <Zap className="h-4 w-4 text-amber-300" />
              </div>
              <div>
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider">Daily Signals</p>
                <p className="text-sm font-bold text-amber-50 font-mono">{dailySignals}</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

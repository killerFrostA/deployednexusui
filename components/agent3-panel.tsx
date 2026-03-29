"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from "recharts"

const candleData = NEXUS_DATA.agent3.candles.map((c, i) => {
  const bullish = c.c >= c.o
  return {
    name: `C${i + 1}`,
    low: c.l,
    high: c.h,
    open: c.o,
    close: c.c,
    body: [Math.min(c.o, c.c), Math.max(c.o, c.c)],
    fill: bullish ? "#10B981" : "#EF4444",
    bullish,
  }
})

function CandleTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { open: number; close: number; high: number; low: number } }> }) {
  if (active && payload?.length) {
    const d = payload[0].payload
    return (
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <span className="text-white/50">O:</span><span className="text-white font-mono">{d.open.toFixed(4)}</span>
          <span className="text-white/50">H:</span><span className="text-white font-mono">{d.high.toFixed(4)}</span>
          <span className="text-white/50">L:</span><span className="text-white font-mono">{d.low.toFixed(4)}</span>
          <span className="text-white/50">C:</span><span className="text-white font-mono">{d.close.toFixed(4)}</span>
        </div>
      </div>
    )
  }
  return null
}

function GaugeArc({ value, max = 100 }: { value: number; max?: number }) {
  const pct = value / max
  const angle = pct * 180
  const rad = (a: number) => (a * Math.PI) / 180
  const r = 60
  const cx = 70
  const cy = 70

  const bgPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`

  const endAngle = 180 - angle
  const ex = cx + r * Math.cos(rad(endAngle))
  const ey = cy - r * Math.sin(rad(endAngle))
  const largeArc = angle > 180 ? 1 : 0
  const valuePath = `M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey}`

  return (
    <svg viewBox="0 0 140 80" className="w-full max-w-[180px]">
      <path d={bgPath} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round" />
      <path d={valuePath} fill="none" stroke="#0EA5E9" strokeWidth="12" strokeLinecap="round" />
      <text x="70" y="68" textAnchor="middle" fill="white" fontSize="18" fontFamily="var(--font-jetbrains)" fontWeight="600">
        {value}%
      </text>
    </svg>
  )
}

export function Agent3Panel() {
  const minPrice = Math.min(...NEXUS_DATA.agent3.candles.map(c => c.l))
  const maxPrice = Math.max(...NEXUS_DATA.agent3.candles.map(c => c.h))
  const padding = (maxPrice - minPrice) * 0.1

  return (
    <div className="grid grid-cols-9 gap-6">
      {/* Left - Candlestick */}
      <div className="col-span-5">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 h-full">
          <h3 className="text-lg font-semibold text-white mb-1">EURUSD -- 1H Candle Analysis</h3>
          <p className="text-white/50 text-sm mb-5">20 candle simulated view</p>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={candleData} barGap={0}>
              <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis
                domain={[minPrice - padding, maxPrice + padding]}
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                tickFormatter={(v: number) => v.toFixed(3)}
                axisLine={false}
                tickLine={false}
                width={58}
              />
              <Tooltip content={<CandleTooltip />} cursor={false} />
              <ReferenceLine y={NEXUS_DATA.agent3.candles[NEXUS_DATA.agent3.candles.length - 1].c} stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
              <Bar dataKey="body" radius={[3, 3, 3, 3]} barSize={8}>
                {candleData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Right - Signals */}
      <div className="col-span-4 flex flex-col gap-6">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Microstructure Signals</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/50 border-b border-white/10">
                <th className="text-left pb-3 font-medium">Pair</th>
                <th className="text-right pb-3 font-medium">RSI</th>
                <th className="text-center pb-3 font-medium">MACD</th>
                <th className="text-center pb-3 font-medium">BB</th>
                <th className="text-right pb-3 font-medium">Signal</th>
              </tr>
            </thead>
            <tbody>
              {NEXUS_DATA.agent3.signals.map((s, i) => (
                <tr
                  key={i}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200"
                  style={i % 2 === 1 ? { background: "rgba(255,255,255,0.02)" } : undefined}
                >
                  <td className="py-3 font-mono text-white/90 font-semibold text-xs">{s.pair}</td>
                  <td className={`py-3 text-right font-mono text-xs ${s.rsi > 70 ? "text-red-400" : s.rsi < 30 ? "text-emerald-400" : "text-white/70"}`}>
                    {s.rsi.toFixed(1)}
                  </td>
                  <td className="py-3 text-center">
                    <span className={`text-sm ${s.macd === "up" ? "text-emerald-400" : s.macd === "down" ? "text-red-400" : "text-white/40"}`}>
                      {s.macd === "up" ? "\u25B2" : s.macd === "down" ? "\u25BC" : "--"}
                    </span>
                  </td>
                  <td className="py-3 text-center text-white/60 text-xs">{s.bb}</td>
                  <td className="py-3 text-right">
                    <Badge
                      className={`text-[10px] border rounded-full px-2.5 py-0.5 ${
                        s.status === "green"
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-400/30"
                          : s.status === "red"
                            ? "bg-red-500/15 text-red-400 border-red-400/30"
                            : "bg-white/10 text-white/60 border-white/20"
                      }`}
                    >
                      {s.signal}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">False Signal Rate</h3>
          <div className="flex items-center justify-center">
            <GaugeArc value={NEXUS_DATA.agent3.falseSignalRate} />
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-5">
            <p className="text-white/50 text-xs mb-1">Signal-to-Execution</p>
            <p className="text-xl font-mono font-semibold text-sky-400">{NEXUS_DATA.agent3.signalDelay}</p>
          </Card>
          <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-5">
            <p className="text-white/50 text-xs mb-1">Daily Trade Signals</p>
            <p className="text-xl font-mono font-semibold text-emerald-400">{NEXUS_DATA.agent3.dailySignals}</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

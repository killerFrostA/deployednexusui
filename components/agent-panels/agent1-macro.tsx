"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from "recharts"

const impactColors: Record<string, string> = {
  HIGH: "bg-red-500/20 text-red-400 border-red-400/30",
  MED: "bg-amber-500/20 text-amber-300 border-amber-400/30",
  LOW: "bg-amber-200/10 text-amber-200/50 border-amber-200/10",
}

export function Agent1Macro() {
  const { currencyStrength, events, signalConsistency, macro } = NEXUS_DATA.agent1
  const barData = currencyStrength.map((c) => ({
    currency: c.currency,
    score: c.score,
    fill: c.score > 0 ? "#10B981" : c.score > -0.5 ? "#D4A04A" : "#EF4444",
  }))

  const donutData = [
    { name: "Strong", value: signalConsistency.strong, fill: "#10B981" },
    { name: "Neutral", value: signalConsistency.neutral, fill: "#D4A04A" },
    { name: "Weak", value: signalConsistency.weak, fill: "#EF4444" },
  ]

  return (
    <div className="flex flex-col gap-5">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-amber-50">Macro Events</h2>
        <p className="text-xs text-amber-200/35 mt-0.5">Agent 1 -- Economic Intelligence & Currency Strength</p>
      </div>

      <div className="flex gap-5">
        {/* Left Column - 60% */}
        <div className="flex-[3] flex flex-col gap-5 min-w-0">
          {/* Currency Strength Chart */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-amber-50">Currency Strength Rankings</h3>
              <p className="text-[11px] text-amber-200/30 mt-0.5">Weighted Surprise Scores -- Today</p>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,160,74,0.06)" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[-2.5, 3]}
                    tick={{ fill: "rgba(212,160,74,0.35)", fontSize: 10 }}
                    axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="currency"
                    tick={{ fill: "rgba(255,248,230,0.6)", fontSize: 11, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    width={40}
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                    {barData.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Events Table */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-4">Key Economic Events Today</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-amber-200/30 uppercase tracking-wider">
                    <th className="text-left pb-3 font-medium">Time</th>
                    <th className="text-left pb-3 font-medium">Ccy</th>
                    <th className="text-left pb-3 font-medium">Event</th>
                    <th className="text-left pb-3 font-medium">Impact</th>
                    <th className="text-right pb-3 font-medium">Actual</th>
                    <th className="text-right pb-3 font-medium">Forecast</th>
                    <th className="text-right pb-3 font-medium">Surprise</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event, i) => (
                    <tr
                      key={i}
                      className="border-t border-amber-400/[0.05] hover:bg-amber-400/[0.03] transition-colors duration-200"
                    >
                      <td className="py-3 font-mono text-amber-200/40">{event.time}</td>
                      <td className="py-3 font-semibold text-amber-100/70">{event.currency}</td>
                      <td className="py-3 text-amber-50/70">{event.event}</td>
                      <td className="py-3">
                        <Badge className={`${impactColors[event.impact]} text-[10px] rounded-xl border`}>
                          {event.impact}
                        </Badge>
                      </td>
                      <td className="py-3 text-right font-mono text-amber-50/70">{event.actual}</td>
                      <td className="py-3 text-right font-mono text-amber-200/40">{event.forecast}</td>
                      <td className="py-3 text-right">
                        <span className={`inline-flex items-center gap-1 font-mono font-medium ${event.up ? "text-emerald-400" : "text-red-400"}`}>
                          {event.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {typeof event.surprise === "number" ? (event.surprise > 0 ? "+" : "") + event.surprise : event.surprise}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right Column - 40% */}
        <div className="flex-[2] flex flex-col gap-5 min-w-0">
          {/* Signal Consistency Donut */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-3">Signal Consistency</h3>
            <div className="h-44 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    innerRadius={50}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} fillOpacity={0.8} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {donutData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.fill }} />
                  <span className="text-[11px] text-amber-200/40">{d.name} {d.value}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* FRED Macro Cards */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-3">FRED Macro Regime</h3>
            <div className="flex flex-col gap-3">
              <div className="bg-amber-400/[0.04] rounded-xl p-3 border border-amber-400/[0.08]">
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider">USD Interest Rate</p>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-lg font-bold text-amber-50 font-mono">{macro.rate}</span>
                  <span className="text-xs text-emerald-400 font-mono">{macro.rateChange} 3M</span>
                </div>
              </div>
              <div className="bg-amber-400/[0.04] rounded-xl p-3 border border-amber-400/[0.08]">
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider">USD Inflation YoY</p>
                <span className="text-lg font-bold text-amber-50 font-mono">{macro.inflation}</span>
              </div>
              <div className="bg-amber-400/[0.04] rounded-xl p-3 border border-amber-400/[0.08]">
                <p className="text-[10px] text-amber-200/30 uppercase tracking-wider">Rate vs 1Y Avg</p>
                <span className="text-lg font-bold text-amber-300 font-mono">{macro.rateVsAvg}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

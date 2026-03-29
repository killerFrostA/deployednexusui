"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts"

const barData = NEXUS_DATA.agent1.currencyStrength.map((c) => ({
  currency: c.currency,
  score: c.score,
  fill: c.score > 0.5 ? "#10B981" : c.score < -0.5 ? "#EF4444" : "#F59E0B",
}))

const donutData = [
  { name: "Strong", value: NEXUS_DATA.agent1.signalConsistency.strong, color: "#0EA5E9" },
  { name: "Neutral", value: NEXUS_DATA.agent1.signalConsistency.neutral, color: "#64748B" },
  { name: "Weak", value: NEXUS_DATA.agent1.signalConsistency.weak, color: "#F59E0B" },
]

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { currency: string } }> }) {
  if (active && payload?.length) {
    return (
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-2">
        <p className="text-white text-sm font-medium">
          {payload[0].payload.currency}: {payload[0].value > 0 ? "+" : ""}{payload[0].value.toFixed(1)}
        </p>
      </div>
    )
  }
  return null
}

export function Agent1Panel() {
  return (
    <div className="grid grid-cols-5 gap-6">
      {/* Left column */}
      <div className="col-span-3 flex flex-col gap-6">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-1">Currency Strength Rankings</h3>
          <p className="text-white/50 text-sm mb-5">Weighted Surprise Scores - Today</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} layout="vertical" margin={{ left: 8 }}>
              <XAxis type="number" domain={[-3, 3]} tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="currency" tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: "var(--font-jetbrains)" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={22}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Key Economic Events Today</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/50 border-b border-white/10">
                  <th className="text-left pb-3 font-medium">Time</th>
                  <th className="text-left pb-3 font-medium">CCY</th>
                  <th className="text-left pb-3 font-medium">Event</th>
                  <th className="text-left pb-3 font-medium">Impact</th>
                  <th className="text-right pb-3 font-medium">Actual</th>
                  <th className="text-right pb-3 font-medium">Fcst</th>
                  <th className="text-right pb-3 font-medium">Surprise</th>
                </tr>
              </thead>
              <tbody>
                {NEXUS_DATA.agent1.events.map((e, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200"
                    style={i % 2 === 1 ? { background: "rgba(255,255,255,0.02)" } : undefined}
                  >
                    <td className="py-3 font-mono text-white/70 text-xs">{e.time}</td>
                    <td className="py-3 font-mono text-white/90 font-semibold text-xs">{e.currency}</td>
                    <td className="py-3 text-white/80">{e.event}</td>
                    <td className="py-3">
                      <Badge
                        className={`text-[10px] border rounded-full px-2 py-0.5 ${
                          e.impact === "HIGH"
                            ? "bg-red-500/15 text-red-400 border-red-400/30"
                            : e.impact === "MED"
                              ? "bg-amber-500/15 text-amber-400 border-amber-400/30"
                              : "bg-white/10 text-white/60 border-white/20"
                        }`}
                      >
                        {e.impact}
                      </Badge>
                    </td>
                    <td className="py-3 text-right font-mono text-white/90 text-xs">{e.actual}</td>
                    <td className="py-3 text-right font-mono text-white/50 text-xs">{e.forecast}</td>
                    <td className={`py-3 text-right font-mono text-xs ${e.up ? "text-emerald-400" : "text-red-400"}`}>
                      {e.up ? "\u25B2" : "\u25BC"} {e.surprise > 0 ? "+" : ""}{typeof e.surprise === "number" ? e.surprise : e.surprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Right column */}
      <div className="col-span-2 flex flex-col gap-6">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Signal Consistency</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {donutData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-2">
                        <p className="text-white text-sm">{payload[0].name}: {payload[0].value}%</p>
                      </div>
                    ) : null
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-5 mt-2">
            {donutData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-white/60 text-xs">{d.name} {d.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">FRED Macro Regime</h3>
          <div className="flex flex-col gap-3">
            {[
              { label: "USD Interest Rate", value: NEXUS_DATA.agent1.macro.rate, sub: `${NEXUS_DATA.agent1.macro.rateChange} 3M change`, color: "text-sky-400" },
              { label: "USD Inflation YoY", value: NEXUS_DATA.agent1.macro.inflation, sub: null, color: "text-amber-400" },
              { label: "Rate vs 1Y Avg", value: NEXUS_DATA.agent1.macro.rateVsAvg, sub: null, color: "text-emerald-400" },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-white/50 text-xs mb-1">{item.label}</p>
                <p className={`text-xl font-mono font-semibold ${item.color}`}>{item.value}</p>
                {item.sub && <p className="text-white/40 text-xs mt-1">{item.sub}</p>}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

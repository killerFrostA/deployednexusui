"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie,
} from "recharts"

const sentimentBarData = NEXUS_DATA.agent5.sentimentByCurrency.map((c) => ({
  currency: c.currency,
  score: c.score,
  fill: c.score > 0.2 ? "#10B981" : c.score < -0.2 ? "#EF4444" : "#64748B",
}))

const strengthData = [
  { name: "Strong", value: NEXUS_DATA.agent5.signalStrength.strong, color: "#0EA5E9" },
  { name: "Moderate", value: NEXUS_DATA.agent5.signalStrength.moderate, color: "#F59E0B" },
  { name: "Weak", value: NEXUS_DATA.agent5.signalStrength.weak, color: "#64748B" },
]

function SentimentTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { currency: string } }> }) {
  if (active && payload?.length) {
    return (
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-2">
        <p className="text-white text-sm">{payload[0].payload.currency}: {payload[0].value > 0 ? "+" : ""}{payload[0].value.toFixed(2)}</p>
      </div>
    )
  }
  return null
}

export function Agent5Panel() {
  const { news, coverage } = NEXUS_DATA.agent5

  return (
    <div className="flex flex-col gap-6">
      {/* Live News Feed */}
      <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Live News Sentiment Feed</h3>
        <div className="flex flex-col gap-3 max-h-[320px] overflow-y-auto pr-2 scrollbar-thin">
          {news.map((n, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-200"
              style={i % 2 === 1 ? { background: "rgba(255,255,255,0.03)" } : undefined}
            >
              <Badge
                className={`text-[10px] border rounded-full px-2.5 py-0.5 shrink-0 w-[68px] justify-center ${
                  n.sentiment === "BULL"
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-400/30"
                    : n.sentiment === "BEAR"
                      ? "bg-red-500/15 text-red-400 border-red-400/30"
                      : "bg-white/10 text-white/60 border-white/20"
                }`}
              >
                {n.sentiment}
              </Badge>
              <p className="text-white/80 text-sm flex-1 truncate">{n.headline}</p>
              <Badge className="text-[10px] bg-sky-500/15 text-sky-400 border border-sky-400/30 rounded-full px-2 py-0.5 shrink-0">
                {n.pair}
              </Badge>
              <span className="text-white/40 font-mono text-xs shrink-0 w-10 text-right">{n.confidence}%</span>
              <span className="text-white/30 text-xs shrink-0 w-14 text-right">{n.time}</span>
              <span className="text-white/20 text-xs shrink-0 w-16 text-right">{n.source}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Sentiment by currency */}
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Sentiment by Currency</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={sentimentBarData} layout="vertical" margin={{ left: 4 }}>
              <XAxis type="number" domain={[-1, 1]} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="currency" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "var(--font-jetbrains)" }} axisLine={false} tickLine={false} width={36} />
              <Tooltip content={<SentimentTooltip />} cursor={false} />
              <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={16}>
                {sentimentBarData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Signal strength donut */}
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Signal Strength</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={strengthData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {strengthData.map((entry, i) => (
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
          <div className="flex items-center justify-center gap-4 mt-1">
            {strengthData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-white/50 text-[10px]">{d.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Coverage stats */}
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Coverage Stats</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Sources Active", value: coverage.sourcesActive, color: "text-sky-400" },
              { label: "Articles", value: coverage.articlesProcessed, color: "text-emerald-400" },
              { label: "Consensus Rate", value: coverage.consensusRate, color: "text-amber-400" },
              { label: "Dir. Accuracy", value: coverage.directionalAccuracy, color: "text-violet-400" },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-3">
                <p className="text-white/40 text-[10px] mb-1">{s.label}</p>
                <p className={`text-lg font-mono font-semibold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

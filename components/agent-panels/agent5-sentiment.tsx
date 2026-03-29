"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Rss, FileText, Target, TrendingUp as TrendUp } from "lucide-react"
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

const sentimentColors: Record<string, { bg: string; text: string; border: string }> = {
  BULL: { bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-400/25" },
  BEAR: { bg: "bg-red-500/15", text: "text-red-400", border: "border-red-400/25" },
  NEUTRAL: { bg: "bg-amber-200/10", text: "text-amber-200/50", border: "border-amber-200/15" },
}

export function Agent5Sentiment() {
  const { news, sentimentByCurrency, signalStrength, coverage } = NEXUS_DATA.agent5

  const sentimentBarData = sentimentByCurrency.map((c) => ({
    currency: c.currency,
    score: c.score,
    fill: c.score > 0.2 ? "#10B981" : c.score < -0.1 ? "#EF4444" : "#8B7355",
  }))

  const donutData = [
    { name: "Strong", value: signalStrength.strong, fill: "#10B981" },
    { name: "Moderate", value: signalStrength.moderate, fill: "#D4A04A" },
    { name: "Weak", value: signalStrength.weak, fill: "#EF4444" },
  ]

  const coverageItems = [
    { label: "Sources Active", value: coverage.sourcesActive, icon: Rss, color: "text-amber-400", bg: "bg-amber-400/10" },
    { label: "Articles Processed", value: coverage.articlesProcessed, icon: FileText, color: "text-amber-300", bg: "bg-amber-300/10" },
    { label: "Consensus Rate", value: coverage.consensusRate, icon: Target, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Directional Acc.", value: coverage.directionalAccuracy, icon: TrendUp, color: "text-amber-400", bg: "bg-amber-400/10" },
  ]

  return (
    <div className="flex flex-col gap-5">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-amber-50">Sentiment / NLP</h2>
        <p className="text-xs text-amber-200/35 mt-0.5">Agent 5 -- News Sentiment Analysis & Natural Language Processing</p>
      </div>

      {/* News Feed */}
      <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-amber-50 mb-4">Live News Sentiment Feed</h3>
        <div className="flex flex-col gap-2.5">
          {news.map((item, i) => {
            const sc = sentimentColors[item.sentiment]
            return (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-amber-400/[0.02] rounded-xl border border-amber-400/[0.05] hover:bg-amber-400/[0.04] transition-all duration-200"
              >
                <Badge className={`${sc.bg} ${sc.text} ${sc.border} text-[9px] rounded-xl border flex-shrink-0 min-w-[52px] justify-center font-semibold`}>
                  {item.sentiment}
                </Badge>
                <p className="text-xs text-amber-50/60 flex-1 min-w-0 truncate">{item.headline}</p>
                <Badge className="bg-amber-400/10 text-amber-300/70 border-amber-400/15 text-[9px] rounded-lg border flex-shrink-0 font-mono">
                  {item.pair}
                </Badge>
                <span className="text-[10px] text-amber-200/25 font-mono flex-shrink-0 w-12 text-right">
                  {item.confidence}%
                </span>
                <span className="text-[10px] text-amber-200/20 flex-shrink-0 w-12 text-right">{item.time}</span>
                <span className="text-[10px] text-amber-200/15 flex-shrink-0 w-16 text-right truncate">{item.source}</span>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Bottom Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Sentiment by Currency */}
        <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-amber-50 mb-4">Sentiment by Currency</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentimentBarData} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,160,74,0.06)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[-0.8, 0.9]}
                  tick={{ fill: "rgba(212,160,74,0.3)", fontSize: 9 }}
                  axisLine={{ stroke: "rgba(212,160,74,0.08)" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="currency"
                  tick={{ fill: "rgba(255,248,230,0.5)", fontSize: 10, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                  width={35}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={16}>
                  {sentimentBarData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Signal Strength Distribution */}
        <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-amber-50 mb-3">Signal Strength Distribution</h3>
          <div className="h-36 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  innerRadius={40}
                  outerRadius={58}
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
          <div className="flex justify-center gap-3 mt-1">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.fill }} />
                <span className="text-[10px] text-amber-200/35">{d.name} {d.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Coverage Stats */}
        <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-amber-50 mb-3">Coverage Stats</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {coverageItems.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="bg-amber-400/[0.03] rounded-xl p-2.5 border border-amber-400/[0.06]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-6 h-6 rounded-lg ${item.bg} flex items-center justify-center`}>
                      <Icon className={`h-3 w-3 ${item.color}`} />
                    </div>
                  </div>
                  <p className="text-sm font-bold text-amber-50 font-mono">{item.value}</p>
                  <p className="text-[9px] text-amber-200/25 uppercase tracking-wider">{item.label}</p>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip,
} from "recharts"

const radarData = NEXUS_DATA.agent4.radar.labels.map((label, i) => ({
  label,
  value: NEXUS_DATA.agent4.radar.values[i],
  fullMark: 1,
}))

function PatternSVG({ pattern }: { pattern: string }) {
  const paths: Record<string, string> = {
    "Head & Shoulders": "M 5 35 L 15 20 L 25 30 L 35 8 L 45 30 L 55 20 L 65 35",
    "Double Top": "M 5 35 L 20 8 L 35 25 L 50 8 L 65 35",
    "Bull Flag": "M 5 35 L 15 10 L 20 12 L 30 18 L 40 15 L 50 20 L 55 18 L 65 5",
    "Ascending Triangle": "M 5 35 L 15 15 L 25 30 L 35 15 L 45 25 L 55 15 L 65 15",
  }
  return (
    <svg viewBox="0 0 70 40" className="w-full h-10">
      <path
        d={paths[pattern] || "M 5 35 L 35 10 L 65 35"}
        fill="none"
        stroke="rgba(14,165,233,0.6)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function getConfidenceColor(c: number) {
  if (c >= 80) return "text-emerald-400 bg-emerald-500/15 border-emerald-400/30"
  if (c >= 70) return "text-sky-400 bg-sky-500/15 border-sky-400/30"
  return "text-amber-400 bg-amber-500/15 border-amber-400/30"
}

export function Agent4Panel() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Left - Patterns */}
      <div className="flex flex-col gap-6">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-5">Pattern Recognition</h3>
          <div className="grid grid-cols-2 gap-4">
            {NEXUS_DATA.agent4.patterns.map((p, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                <PatternSVG pattern={p.name} />
                <h4 className="text-white font-medium text-sm mt-3">{p.name}</h4>
                <p className="text-white/40 text-xs mt-1">{p.pair} - {p.timeframe}</p>
                <Badge className={`text-[10px] border rounded-full px-2 py-0.5 mt-2 ${getConfidenceColor(p.confidence)}`}>
                  {p.confidence}% conf.
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Right - Radar + Diagnosis */}
      <div className="flex flex-col gap-6">
        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Morphological Feature Radar</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis
                dataKey="label"
                tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
              />
              <PolarRadiusAxis
                domain={[0, 1]}
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                axisLine={false}
              />
              <Tooltip
                content={({ active, payload }) =>
                  active && payload?.length ? (
                    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-2">
                      <p className="text-white text-sm">{payload[0].payload.label}: {(payload[0].value as number).toFixed(2)}</p>
                    </div>
                  ) : null
                }
              />
              <Radar
                name="Score"
                dataKey="value"
                stroke="#0EA5E9"
                fill="#0EA5E9"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="backdrop-blur-xl bg-sky-500/8 border border-sky-400/20 rounded-3xl p-6">
          <h3 className="text-sm font-semibold text-sky-400 mb-2">Geometric Diagnosis</h3>
          <p className="text-white/80 text-sm leading-relaxed">{NEXUS_DATA.agent4.diagnosis}</p>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"

const patternSVGs: Record<string, string> = {
  "Head & Shoulders": "M10,60 L30,20 L50,40 L70,10 L90,40 L110,20 L130,60",
  "Double Top": "M10,60 L40,15 L70,45 L100,15 L130,60",
  "Bull Flag": "M10,80 L40,20 L60,35 L80,25 L100,40 L130,30",
  "Ascending Triangle": "M10,70 L40,30 L50,60 L80,30 L90,50 L130,30",
}

const confidenceColor = (c: number) => {
  if (c >= 80) return { bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-400/25" }
  if (c >= 70) return { bg: "bg-amber-400/15", text: "text-amber-300", border: "border-amber-400/25" }
  return { bg: "bg-amber-200/10", text: "text-amber-200/60", border: "border-amber-200/15" }
}

export function Agent4Visual() {
  const { patterns, radar, diagnosis } = NEXUS_DATA.agent4

  const radarData = radar.labels.map((label, i) => ({
    subject: label,
    value: radar.values[i] * 100,
    fullMark: 100,
  }))

  return (
    <div className="flex flex-col gap-5">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-amber-50">Visual / Geometric Pattern</h2>
        <p className="text-xs text-amber-200/35 mt-0.5">Agent 4 -- Pattern Recognition & Morphological Analysis</p>
      </div>

      <div className="flex gap-5">
        {/* Left - Pattern Grid */}
        <div className="flex-1 min-w-0">
          <div className="grid grid-cols-2 gap-3">
            {patterns.map((pattern) => {
              const colors = confidenceColor(pattern.confidence)
              return (
                <Card
                  key={pattern.name}
                  className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-4 transition-all duration-500 hover:bg-amber-400/[0.05] hover:-translate-y-0.5 hover:border-amber-400/15 group"
                >
                  {/* Pattern SVG */}
                  <div className="h-20 mb-3 flex items-center justify-center">
                    <svg viewBox="0 0 140 90" className="w-full h-full opacity-60 group-hover:opacity-80 transition-opacity">
                      <path
                        d={patternSVGs[pattern.name] || "M10,45 L130,45"}
                        fill="none"
                        stroke="#D4A04A"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.7"
                      />
                      <line
                        x1="10" y1="30" x2="130" y2="30"
                        stroke="rgba(212,160,74,0.12)"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  <h4 className="text-sm font-semibold text-amber-50 mb-1">{pattern.name}</h4>
                  <p className="text-[10px] text-amber-200/30 mb-3 font-mono">
                    {pattern.pair} -- {pattern.timeframe}
                  </p>

                  <Badge className={`${colors.bg} ${colors.text} ${colors.border} text-[10px] rounded-xl border font-mono`}>
                    {pattern.confidence}% Confidence
                  </Badge>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Right - Radar + Diagnosis */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Radar Chart */}
          <Card className="bg-white/[0.04] border border-amber-400/[0.08] rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-50 mb-2">Morphological Feature Radar</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                  <PolarGrid stroke="rgba(212,160,74,0.1)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "rgba(212,160,74,0.45)", fontSize: 10 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="#D4A04A"
                    fill="#D4A04A"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Diagnosis */}
          <Card className="bg-amber-400/[0.06] border border-amber-400/15 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-400/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-amber-50 mb-1.5">Geometric Diagnosis</h4>
                <p className="text-xs text-amber-100/50 leading-relaxed">{diagnosis}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

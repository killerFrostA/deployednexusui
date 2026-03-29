"use client"

import { useState, useEffect } from "react"
import { NEXUS_DATA } from "@/lib/nexus-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Newspaper,
  Waves,
  BarChart3,
  Eye,
  MessageSquare,
  Settings,
  TrendingUp,
  TrendingDown,
  Minus,
  Hexagon,
} from "lucide-react"
import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { Agent1Macro } from "@/components/agent-panels/agent1-macro"
import { Agent2Flow } from "@/components/agent-panels/agent2-flow"
import { Agent3Technical } from "@/components/agent-panels/agent3-technical"
import { Agent4Visual } from "@/components/agent-panels/agent4-visual"
import { Agent5Sentiment } from "@/components/agent-panels/agent5-sentiment"

const AGENTS = [
  { id: "agent1", label: "Macro Events", icon: Newspaper, color: "#D4A04A" },
  { id: "agent2", label: "FLOW / Risk", icon: Waves, color: "#E8B84B" },
  { id: "agent3", label: "Technical", icon: BarChart3, color: "#C89030" },
  { id: "agent4", label: "Visual", icon: Eye, color: "#B8860B" },
  { id: "agent5", label: "Sentiment", icon: MessageSquare, color: "#D4A04A" },
]

function AnimatedValue({ value, className }: { value: string; className?: string }) {
  const [displayed, setDisplayed] = useState(value)
  useEffect(() => {
    setDisplayed(value)
  }, [value])
  return <span className={className}>{displayed}</span>
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ v, i }))
  return (
    <div className="h-8 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
          <defs>
            <linearGradient id={`spark-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#spark-${color.replace("#", "")})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function FXNexusDashboard() {
  const [activeAgent, setActiveAgent] = useState("agent1")
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }) + " UTC"
      )
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  const kpiColors = ["#D4A04A", "#E8B84B", "#C89030", "#B8860B", "#D4A04A"]

  return (
    <div className="h-screen relative overflow-hidden flex flex-col">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/crm-background.jpg')`,
        }}
      />
      <div className="bg-black/50 absolute inset-0" />

      {/* Navbar */}
      <header className="relative z-20 flex-shrink-0">
        <div className="backdrop-blur-2xl bg-white/[0.05] border-b border-amber-400/10">
          <div className="flex items-center justify-between px-6 h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Hexagon className="h-7 w-7 text-amber-400" />
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent leading-tight">
                  FX-NEXUS
                </h1>
                <p className="text-[10px] text-amber-200/40 font-medium tracking-wider uppercase leading-tight">
                  Multi-Agent Intelligence
                </p>
              </div>
            </div>

            {/* Agent Tabs */}
            <nav className="flex items-center gap-1">
              {AGENTS.map((agent) => {
                const Icon = agent.icon
                const isActive = activeAgent === agent.id
                return (
                  <button
                    key={agent.id}
                    onClick={() => setActiveAgent(agent.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-amber-400/10 text-amber-100 border border-amber-400/20 shadow-lg"
                        : "text-white/40 hover:text-amber-200/70 hover:bg-amber-400/[0.06]"
                    }`}
                    style={isActive ? { boxShadow: `0 0 20px ${agent.color}15` } : {}}
                  >
                    <Icon className="h-4 w-4" style={isActive ? { color: agent.color } : {}} />
                    <span className="hidden lg:inline">{agent.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* Live Status */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
                </span>
                <span className="text-xs text-amber-200/50 font-mono">{currentTime}</span>
                <Badge className="bg-amber-500/20 text-amber-300 border-amber-400/30 text-[10px] font-semibold rounded-xl">
                  LIVE
                </Badge>
              </div>
              <button className="p-2 rounded-xl text-white/30 hover:text-amber-300/60 hover:bg-amber-400/[0.06] transition-all duration-300">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col min-h-0 p-4 gap-4">
        {/* KPI Bar */}
        <div className="flex-shrink-0 grid grid-cols-5 gap-3">
          {NEXUS_DATA.kpis.map((kpi, i) => (
            <Card
              key={i}
              className="backdrop-blur-xl bg-white/[0.05] border border-amber-400/10 rounded-2xl p-4 transition-all duration-500 hover:bg-amber-400/[0.06] hover:-translate-y-0.5 hover:border-amber-400/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-amber-200/40 font-medium uppercase tracking-wider truncate">
                    {kpi.label}
                  </p>
                  <p className="text-xl font-bold text-amber-50 font-mono mt-1">
                    <AnimatedValue value={kpi.value} />
                  </p>
                  {kpi.delta && (
                    <div className="flex items-center gap-1 mt-1">
                      {kpi.up ? (
                        <TrendingUp className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-400" />
                      )}
                      <span
                        className={`text-xs font-mono font-medium ${
                          kpi.up ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {kpi.delta}
                      </span>
                    </div>
                  )}
                  {!kpi.delta && (
                    <div className="flex items-center gap-1 mt-1">
                      <Minus className="h-3 w-3 text-amber-200/20" />
                      <span className="text-xs text-amber-200/20 font-mono">--</span>
                    </div>
                  )}
                </div>
                <MiniSparkline
                  data={kpi.sparkline}
                  color={kpiColors[i]}
                />
              </div>
            </Card>
          ))}
        </div>

        {/* Agent Content Area */}
        <div className="flex-1 min-h-0 flex gap-4">
          {/* Sidebar */}
          <div className="flex-shrink-0 w-14 lg:w-52">
            <Card className="backdrop-blur-xl bg-white/[0.05] border border-amber-400/10 rounded-2xl h-full flex flex-col p-2 lg:p-3">
              <ScrollArea className="flex-1">
                <nav className="flex flex-col gap-1">
                  {AGENTS.map((agent) => {
                    const Icon = agent.icon
                    const isActive = activeAgent === agent.id
                    return (
                      <button
                        key={agent.id}
                        onClick={() => setActiveAgent(agent.id)}
                        className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 w-full text-left ${
                          isActive
                            ? "bg-amber-400/10 text-amber-100 border border-amber-400/15"
                            : "text-white/35 hover:text-amber-200/60 hover:bg-amber-400/[0.04]"
                        }`}
                      >
                        <div
                          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor: isActive ? `${agent.color}18` : "transparent",
                          }}
                        >
                          <Icon className="h-4 w-4" style={{ color: isActive ? agent.color : undefined }} />
                        </div>
                        <div className="hidden lg:block min-w-0">
                          <p className="truncate text-xs font-semibold">{agent.label}</p>
                          <p className="text-[10px] text-amber-200/25 truncate">Agent {agent.id.slice(-1)}</p>
                        </div>
                        {isActive && (
                          <div
                            className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: agent.color, boxShadow: `0 0 8px ${agent.color}` }}
                          />
                        )}
                      </button>
                    )
                  })}
                </nav>
              </ScrollArea>
            </Card>
          </div>

          {/* Main Panel */}
          <div className="flex-1 min-w-0">
            <Card className="backdrop-blur-xl bg-white/[0.05] border border-amber-400/10 rounded-2xl h-full overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-5">
                  {activeAgent === "agent1" && <Agent1Macro />}
                  {activeAgent === "agent2" && <Agent2Flow />}
                  {activeAgent === "agent3" && <Agent3Technical />}
                  {activeAgent === "agent4" && <Agent4Visual />}
                  {activeAgent === "agent5" && <Agent5Sentiment />}
                </div>
              </ScrollArea>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-20 flex-shrink-0">
        <div className="backdrop-blur-2xl bg-white/[0.03] border-t border-amber-400/[0.06] px-6 py-2.5">
          <div className="flex items-center justify-between text-[11px] text-amber-200/25">
            <div className="flex items-center gap-2">
              <Hexagon className="h-3 w-3 text-amber-400/40" />
              <span className="font-semibold text-amber-200/35">FX-NEXUS</span>
              <span>v2.1.0</span>
              <span className="text-amber-200/10">|</span>
              <span>Last Pipeline Run: 2m ago</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Data: Forex Factory / FRED API / PostgreSQL / HuggingFace</span>
              <span className="text-amber-200/10">|</span>
              <span>All signals are for informational purposes only. Not financial advice.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

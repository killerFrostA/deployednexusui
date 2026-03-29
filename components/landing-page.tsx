"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  Hexagon,
  Newspaper,
  Waves,
  BarChart3,
  Eye,
  MessageSquare,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  TrendingUp,
  Brain,
  Activity,
} from "lucide-react"

/* ---------- animated counter ---------- */
function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const step = Math.ceil(target / 60)
          const timer = setInterval(() => {
            start += step
            if (start >= target) {
              start = target
              clearInterval(timer)
            }
            setCount(start)
          }, 20)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

/* ---------- floating particle ---------- */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20"
          style={{
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            backgroundColor: "#D4A04A",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float-particle ${8 + Math.random() * 12}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ---------- agent data ---------- */
const AGENTS = [
  {
    id: 1,
    icon: Newspaper,
    name: "Macro Events",
    tag: "MACRO",
    desc: "Monitors central bank decisions, GDP releases, CPI data, and geopolitical events in real-time. Scores impact severity and maps causal chains across currencies.",
    features: ["Central bank tracking", "Economic calendar", "Impact scoring", "Causal mapping"],
  },
  {
    id: 2,
    icon: Waves,
    name: "FLOW / Risk Regime",
    tag: "FLOW",
    desc: "Detects real-time shifts in institutional order flow, risk-on/risk-off regimes, and cross-asset correlations to identify emerging trend changes before they print.",
    features: ["Regime detection", "Flow analysis", "Correlation matrix", "Carry monitor"],
  },
  {
    id: 3,
    icon: BarChart3,
    name: "Technical / Microstructure",
    tag: "TECH",
    desc: "Fuses multi-timeframe technicals with microstructure signals: order book imbalance, tick clustering, and volatility compression for precision entries.",
    features: ["Multi-TF analysis", "Order book depth", "Signal generation", "Volatility gauges"],
  },
  {
    id: 4,
    icon: Eye,
    name: "Visual / Geometric",
    tag: "VISUAL",
    desc: "Computer vision agent that scans charts for harmonic patterns, Elliott waves, Wyckoff schematics, and supply/demand zones with confidence scoring.",
    features: ["Pattern recognition", "Harmonic detection", "Wave counting", "Zone mapping"],
  },
  {
    id: 5,
    icon: MessageSquare,
    name: "Sentiment / NLP",
    tag: "NLP",
    desc: "Processes live newsfeeds, social media, and institutional research through fine-tuned NLP models to extract directional bias and positioning signals.",
    features: ["News processing", "Social sentiment", "Positioning data", "Bias extraction"],
  },
]

const STATS = [
  { value: 5, suffix: "", label: "AI Agents", prefix: "" },
  { value: 200, suffix: "+", label: "Data Sources", prefix: "" },
  { value: 99, suffix: "%", label: "Uptime SLA", prefix: "" },
  { value: 50, suffix: "ms", label: "Avg Latency", prefix: "<" },
]

const FEATURES = [
  {
    icon: Brain,
    title: "Multi-Agent Architecture",
    desc: "Five specialized AI agents work in concert, each contributing domain expertise to a unified intelligence layer.",
  },
  {
    icon: Zap,
    title: "Real-Time Pipeline",
    desc: "Sub-second data ingestion from Forex Factory, FRED API, and live newsfeeds powers continuous signal generation.",
  },
  {
    icon: Shield,
    title: "Institutional Grade",
    desc: "Built for prop desks and hedge funds. End-to-end encryption, audit logs, and SOC 2 compliance ready.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    desc: "28 major and cross currency pairs, 12 central banks, and macro data from 40+ economies monitored 24/5.",
  },
  {
    icon: Activity,
    title: "Adaptive Signals",
    desc: "Each agent self-calibrates based on regime context. Signals shift weight dynamically as market conditions evolve.",
  },
  {
    icon: TrendingUp,
    title: "Confluence Engine",
    desc: "Proprietary scoring fuses all five agent outputs into a single high-conviction trade thesis with risk parameters.",
  },
]

export function LandingPage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-amber-50 overflow-x-hidden">
      <FloatingParticles />

      {/* -------- NAVBAR -------- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrollY > 40
            ? "backdrop-blur-2xl bg-[#0A0A0A]/80 border-b border-amber-400/10 shadow-2xl shadow-amber-900/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 h-18">
          <div className="flex items-center gap-3">
            <Hexagon className="h-7 w-7 text-amber-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
              FX-NEXUS
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-amber-200/50">
            <a href="#agents" className="hover:text-amber-200 transition-colors duration-300">Agents</a>
            <a href="#features" className="hover:text-amber-200 transition-colors duration-300">Features</a>
            <a href="#stats" className="hover:text-amber-200 transition-colors duration-300">Performance</a>
          </nav>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold bg-amber-400/10 text-amber-200 border border-amber-400/20 hover:bg-amber-400/20 hover:text-amber-100 transition-all duration-300"
          >
            Launch App
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* -------- HERO -------- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,160,74,0.08) 0%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage: `linear-gradient(rgba(212,160,74,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,74,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Announcement */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/[0.06] border border-amber-400/15 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            <span className="text-xs text-amber-200/60 font-medium">v2.1 -- Five-Agent Confluence Engine Now Live</span>
            <ChevronRight className="h-3 w-3 text-amber-400/50" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-balance">
            <span className="text-amber-50">Forex Intelligence,</span>
            <br />
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
              Amplified by AI
            </span>
          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-amber-200/40 leading-relaxed text-pretty">
            Five specialized AI agents monitor macro events, order flow, technicals, chart geometry, and sentiment in
            real-time -- converging into one actionable trading thesis.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-amber-500 to-orange-500 text-[#0A0A0A] hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              Open Dashboard
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <a
              href="#agents"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-medium text-amber-200/60 border border-amber-400/15 hover:border-amber-400/30 hover:text-amber-200 hover:bg-amber-400/[0.04] transition-all duration-300"
            >
              Explore Agents
            </a>
          </div>

          {/* Dashboard Preview Glow */}
          <div className="mt-20 relative">
            <div
              className="absolute -inset-8 rounded-3xl opacity-30 blur-3xl"
              aria-hidden="true"
              style={{ background: "radial-gradient(ellipse at center, rgba(212,160,74,0.15), transparent 70%)" }}
            />
            <div className="relative backdrop-blur-xl bg-white/[0.03] border border-amber-400/10 rounded-3xl p-2 shadow-2xl">
              <div className="bg-[#0D0D0D]/80 rounded-2xl p-6">
                <div className="grid grid-cols-5 gap-3">
                  {["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD", "USD/CHF"].map((pair, i) => {
                    const values = ["1.0847", "1.2634", "149.52", "0.6521", "0.8789"]
                    const deltas = ["+0.12%", "-0.08%", "+0.34%", "+0.05%", "-0.11%"]
                    const up = [true, false, true, true, false]
                    return (
                      <div key={pair} className="bg-white/[0.03] border border-amber-400/[0.06] rounded-xl p-4">
                        <p className="text-[10px] text-amber-200/30 font-medium uppercase tracking-wider">{pair}</p>
                        <p className="text-lg font-bold text-amber-50 font-mono mt-1">{values[i]}</p>
                        <p className={`text-xs font-mono mt-1 ${up[i] ? "text-emerald-400" : "text-red-400"}`}>
                          {deltas[i]}
                        </p>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-4 grid grid-cols-5 gap-3">
                  {AGENTS.map((a) => {
                    const Icon = a.icon
                    return (
                      <div key={a.id} className="flex items-center gap-2 bg-white/[0.02] rounded-xl px-3 py-2 border border-amber-400/[0.04]">
                        <Icon className="h-3.5 w-3.5 text-amber-400/50" />
                        <span className="text-[10px] text-amber-200/30 font-medium">{a.tag}</span>
                        <span className="ml-auto text-[10px] text-emerald-400/60 font-mono">Active</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------- STATS BAR -------- */}
      <section id="stats" className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="text-center backdrop-blur-xl bg-white/[0.03] border border-amber-400/[0.08] rounded-2xl py-8 px-4 hover:border-amber-400/20 hover:bg-amber-400/[0.04] transition-all duration-500"
              >
                <p className="text-4xl md:text-5xl font-bold font-mono bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </p>
                <p className="text-sm text-amber-200/35 mt-2 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------- AGENTS SHOWCASE -------- */}
      <section id="agents" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-amber-400/70 tracking-wider uppercase mb-4">The Intelligence Layer</p>
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Five Agents.{" "}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                One Thesis.
              </span>
            </h2>
            <p className="mt-4 text-lg text-amber-200/35 max-w-2xl mx-auto text-pretty">
              Each agent is a domain specialist. Together they form a multi-perspective view of the forex market that no single model can replicate.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {AGENTS.map((agent, i) => {
              const Icon = agent.icon
              return (
                <div
                  key={agent.id}
                  className="group backdrop-blur-xl bg-white/[0.03] border border-amber-400/[0.08] rounded-2xl p-6 md:p-8 hover:border-amber-400/20 hover:bg-amber-400/[0.04] transition-all duration-500 hover:-translate-y-0.5"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Icon + Number */}
                    <div className="flex items-center gap-4 md:w-64 flex-shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-amber-400/[0.08] border border-amber-400/15 flex items-center justify-center group-hover:bg-amber-400/15 transition-all duration-500">
                        <Icon className="h-6 w-6 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-[10px] text-amber-400/50 font-mono font-semibold tracking-wider">AGENT {agent.id}</p>
                        <h3 className="text-lg font-bold text-amber-50">{agent.name}</h3>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="flex-1">
                      <p className="text-amber-200/40 leading-relaxed">{agent.desc}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {agent.features.map((f) => (
                          <span
                            key={f}
                            className="text-[11px] font-medium px-3 py-1.5 rounded-xl bg-amber-400/[0.06] border border-amber-400/10 text-amber-200/50"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="hidden md:flex items-center self-center">
                      <ArrowRight className="h-5 w-5 text-amber-400/20 group-hover:text-amber-400/60 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* -------- FEATURES GRID -------- */}
      <section id="features" className="relative py-24 px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,160,74,0.04) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-amber-400/70 tracking-wider uppercase mb-4">Platform Capabilities</p>
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Built for{" "}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                Professionals
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="group backdrop-blur-xl bg-white/[0.03] border border-amber-400/[0.08] rounded-2xl p-6 hover:border-amber-400/20 hover:bg-amber-400/[0.04] transition-all duration-500 hover:-translate-y-0.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-400/[0.08] border border-amber-400/15 flex items-center justify-center mb-5 group-hover:bg-amber-400/15 transition-all duration-500">
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-50 mb-2">{feature.title}</h3>
                  <p className="text-sm text-amber-200/35 leading-relaxed">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* -------- CTA -------- */}
      <section className="relative py-32 px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(212,160,74,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-3xl mx-auto text-center relative">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Ready to{" "}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
              see the full picture?
            </span>
          </h2>
          <p className="mt-6 text-lg text-amber-200/35 text-pretty">
            Access the live dashboard and explore all five AI agents working in real-time across global forex markets.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-10 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-amber-500 to-orange-500 text-[#0A0A0A] hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              Launch Dashboard
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* -------- FOOTER -------- */}
      <footer className="border-t border-amber-400/[0.06] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Hexagon className="h-5 w-5 text-amber-400/60" />
            <span className="text-sm font-semibold text-amber-200/40">FX-NEXUS</span>
            <span className="text-xs text-amber-200/20">v2.1.0</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-amber-200/25">
            <span>All signals are for informational purposes only.</span>
            <span className="text-amber-200/10">|</span>
            <span>Not financial advice.</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-amber-200/25">
            <a href="#" className="hover:text-amber-200/50 transition-colors duration-300">Privacy</a>
            <a href="#" className="hover:text-amber-200/50 transition-colors duration-300">Terms</a>
            <a href="#" className="hover:text-amber-200/50 transition-colors duration-300">Docs</a>
          </div>
        </div>
      </footer>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.15; }
          25% { transform: translateY(-30px) translateX(15px); opacity: 0.3; }
          50% { transform: translateY(-10px) translateX(-10px); opacity: 0.1; }
          75% { transform: translateY(-40px) translateX(5px); opacity: 0.25; }
        }
      `}</style>
    </div>
  )
}

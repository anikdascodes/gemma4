import { useState, useEffect, type FormEvent } from "react";
import {
  Github,
  Sparkles,
  Zap,
  Network,
  ArrowRight,
  RefreshCw,
  Eye,
  Settings2,
  Workflow,
  Cpu,
  CheckCircle2,
  Terminal,
  GitMerge,
  BarChart3,
} from "lucide-react";

// ── Rotating placeholder repos ──────────────────────────────
const EXAMPLE_REPOS = [
  "https://github.com/tiangolo/fastapi",
  "https://github.com/langchain-ai/langchain",
  "https://github.com/pallets/flask",
  "https://github.com/django/django",
  "https://github.com/pydantic/pydantic",
];

// ── Agent definitions ───────────────────────────────────────
const AGENTS = [
  {
    icon: <Cpu size={22} className="text-emerald-300" />,
    name: "Lead Orchestrator",
    role: "Lead Agent",
    roleColor: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    glowClass: "hover:glow-emerald",
    bgColor: "bg-emerald-500/8",
    hoverBg: "hover:bg-emerald-500/10",
    iconBg: "bg-emerald-500/15 ring-1 ring-emerald-400/30",
    chips: ["Entry manifest", "Package routing", "Agent dispatch"],
    desc: "Generates entry point manifests, outlines core packages, and dispatches requests to sub-agents.",
  },
  {
    icon: <Eye size={22} className="text-blue-300" />,
    name: "Symbolic Explorer",
    role: "Explorer Agent",
    roleColor: "text-blue-400",
    borderColor: "border-blue-500/30",
    glowClass: "hover:glow-blue",
    bgColor: "bg-blue-500/8",
    hoverBg: "hover:bg-blue-500/10",
    iconBg: "bg-blue-500/15 ring-1 ring-blue-400/30",
    chips: ["AST parsing", "Symbol map", "Import chains"],
    desc: "Inspects file contents, extracts function signatures, maps symbol exports, and traces import chains.",
  },
  {
    icon: <Settings2 size={22} className="text-amber-300" />,
    name: "Refactor Engine",
    role: "Refactor Agent",
    roleColor: "text-amber-400",
    borderColor: "border-amber-500/30",
    glowClass: "hover:glow-amber",
    bgColor: "bg-amber-500/8",
    hoverBg: "hover:bg-amber-500/10",
    iconBg: "bg-amber-500/15 ring-1 ring-amber-400/30",
    chips: ["Complexity analysis", "Code smells", "Diff synthesis"],
    desc: "Analyzes complexity, suggests performance optimization, reduces code smells, and outputs refactored code.",
  },
  {
    icon: <Workflow size={22} className="text-fuchsia-300" />,
    name: "Mermaid Visualizer",
    role: "Visualize Agent",
    roleColor: "text-fuchsia-400",
    borderColor: "border-fuchsia-500/30",
    glowClass: "hover:glow-fuchsia",
    bgColor: "bg-fuchsia-500/8",
    hoverBg: "hover:bg-fuchsia-500/10",
    iconBg: "bg-fuchsia-500/15 ring-1 ring-fuchsia-400/30",
    chips: ["Mermaid diagrams", "Dependency graphs", "Architecture maps"],
    desc: "Transforms codebase architectures, dependency layouts, and user mockups into interactive Mermaid diagrams.",
  },
];

// ── How it works steps ──────────────────────────────────────
const HOW_IT_WORKS = [
  {
    num: "01",
    icon: <Github size={20} />,
    title: "Paste a GitHub URL",
    desc: "Drop any public repository URL — RepoGraph clones, parses, and indexes the AST in seconds.",
    color: "text-emerald-300",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/5",
  },
  {
    num: "02",
    icon: <Network size={20} />,
    title: "Swarm Analyzes",
    desc: "Four specialized Gemma 4 agents collaborate in parallel — mapping symbols, tracking imports, scoring complexity.",
    color: "text-blue-300",
    border: "border-blue-500/30",
    bg: "bg-blue-500/5",
  },
  {
    num: "03",
    icon: <Terminal size={20} />,
    title: "Ask Anything",
    desc: "Chat with the swarm. Generate architecture diagrams, request refactors, paste screenshots for vision analysis.",
    color: "text-fuchsia-300",
    border: "border-fuchsia-500/30",
    bg: "bg-fuchsia-500/5",
  },
];

// ── Feature items ───────────────────────────────────────────
const FEATURES = [
  {
    icon: <BarChart3 size={15} className="text-emerald-400" />,
    title: "1,850 Tokens/Second",
    desc: "Cerebras CS-3 silicon runs Gemma 4 31B at 23× GPU cloud speed. Analysis completes in seconds, not minutes.",
  },
  {
    icon: <GitMerge size={15} className="text-blue-400" />,
    title: "Direct File Ingestion",
    desc: "Clicking any file in the explorer mounts its raw source as agent context. Explorer analyzes real code, not metadata.",
  },
  {
    icon: <Sparkles size={15} className="text-fuchsia-400" />,
    title: "Multimodal Vision",
    desc: "Paste a UI screenshot or schema diagram directly into chat. Gemma 4 vision generates class structures and flows.",
  },
];

// ── Main component ──────────────────────────────────────────
export function LandingPage({
  onAnalyze,
  analyzing,
  onLaunchConsole,
  backendOnline,
  keySet,
  onOpenSettings,
}: {
  onAnalyze: (url: string) => void;
  analyzing: boolean;
  onLaunchConsole: () => void;
  backendOnline: boolean | null;
  keySet: boolean | null;
  onOpenSettings?: () => void;
}) {
  const [repoUrl, setRepoUrl] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  // Rotate placeholder every 3 seconds
  useEffect(() => {
    const id = setInterval(
      () => setPlaceholderIdx((i) => (i + 1) % EXAMPLE_REPOS.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!analyzing && repoUrl.trim()) onAnalyze(repoUrl.trim());
  };

  return (
    <div className="min-h-screen text-slate-100 overflow-x-hidden relative selection:bg-emerald-500/30 selection:text-emerald-200"
      style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.22 0.04 160), oklch(0.13 0.018 260) 60%)" }}>

      {/* ── Animated dot grid background ── */}
      <div className="fixed inset-0 dot-grid-bg opacity-[0.18] pointer-events-none" />

      {/* ── Ambient glow blobs ── */}
      <div className="fixed top-[-15%] left-[10%] w-[700px] h-[700px] rounded-full bg-emerald-500/[0.07] blur-[140px] pointer-events-none" />
      <div className="fixed top-[30%] right-[-15%] w-[600px] h-[600px] rounded-full bg-blue-500/[0.05] blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[30%] w-[500px] h-[500px] rounded-full bg-fuchsia-500/[0.04] blur-[110px] pointer-events-none" />

      {/* ══════════════════════════════════
          NAVBAR
      ══════════════════════════════════ */}
      <nav className="relative z-20 max-w-7xl mx-auto h-18 px-6 flex items-center justify-between"
        style={{ borderBottom: "1px solid color-mix(in oklab, white 5%, transparent)" }}>
        <div className="flex items-center gap-3 py-4">
          <div className="relative grid place-items-center w-9 h-9 rounded-xl"
            style={{ background: "color-mix(in oklab, var(--emerald-neon) 12%, transparent)", boxShadow: "0 0 0 1px color-mix(in oklab, var(--emerald-neon) 30%, transparent)" }}>
            <Network size={18} className="text-emerald-300" />
            <span className="absolute inset-0 rounded-xl animate-pulse-ring" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight font-sans">
              RepoGraph <span className="text-emerald-300 text-glow-emerald">AI</span>
            </div>
            <div className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest">
              Gemma 4 · Swarm Orchestrator
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Status */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono"
            style={{
              background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
              border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)",
              color: "var(--emerald-neon)"
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Hackathon Live
          </div>

          <button
            onClick={onOpenSettings}
            title="Configure Credentials"
            className="w-9 h-9 grid place-items-center rounded-lg transition-all duration-200 cursor-pointer"
            style={{
              background: "color-mix(in oklab, white 6%, transparent)",
              border: "1px solid color-mix(in oklab, white 12%, transparent)",
              color: "var(--muted-foreground)"
            }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, var(--emerald-neon) 8%, transparent)"; (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)"; (e.currentTarget as HTMLElement).style.color = "var(--emerald-neon)"; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 6%, transparent)"; (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, white 12%, transparent)"; (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)"; }}
          >
            <Settings2 size={15} />
          </button>

          <button
            onClick={onLaunchConsole}
            className="text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200"
            style={{
              background: "color-mix(in oklab, white 6%, transparent)",
              border: "1px solid color-mix(in oklab, white 12%, transparent)",
            }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 10%, transparent)"; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 6%, transparent)"; }}
          >
            Launch Console →
          </button>
        </div>
      </nav>

      {/* ══════════════════════════════════
          HERO
      ══════════════════════════════════ */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-28">
        <div className="text-center space-y-8 max-w-4xl mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono text-emerald-300 animate-float-up"
            style={{
              background: "color-mix(in oklab, white 4%, transparent)",
              border: "1px solid color-mix(in oklab, white 10%, transparent)"
            }}>
            <Sparkles size={11} />
            Powered by Cerebras Cloud · Google DeepMind Gemma 4 31B
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-sans leading-[1.08]"
            style={{ animationDelay: "0.1s" }}>
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(180deg, white 30%, oklch(0.75 0.01 260) 100%)" }}>
              Analyze Codebases<br />at
            </span>{" "}
            <span className="bg-clip-text text-transparent text-glow-emerald"
              style={{ backgroundImage: "linear-gradient(135deg, var(--emerald-neon) 0%, oklch(0.80 0.18 200) 100%)" }}>
              1,850 tok/s
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A multi-agent AI swarm powered by Gemma 4. Visualize architecture,
            trace imports, refactor code, and generate interactive diagrams — all in real-time.
          </p>

          {/* Trust chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-slate-400">
            {[
              { icon: "⚡", label: "23× faster than GPU cloud" },
              { icon: "🤖", label: "4 specialized agents" },
              { icon: "👁", label: "Multimodal vision" },
            ].map(({ icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: "color-mix(in oklab, white 3%, transparent)", border: "1px solid color-mix(in oklab, white 8%, transparent)" }}>
                {icon} {label}
              </span>
            ))}
          </div>

          {/* ── CTA Input ── */}
          <form onSubmit={handleSubmit}
            className="max-w-2xl mx-auto mt-4 rounded-2xl p-1.5 transition-all duration-300"
            style={{
              background: "color-mix(in oklab, var(--surface-1) 70%, transparent)",
              border: `1px solid ${isFocused ? "color-mix(in oklab, var(--emerald-neon) 45%, transparent)" : "color-mix(in oklab, white 10%, transparent)"}`,
              boxShadow: isFocused ? "0 0 0 3px color-mix(in oklab, var(--emerald-neon) 12%, transparent), 0 20px 60px -20px color-mix(in oklab, var(--emerald-neon) 25%, transparent)" : "0 20px 60px -20px rgba(0,0,0,0.5)",
              backdropFilter: "blur(20px)",
            }}>
            <div className="flex flex-col sm:flex-row gap-1.5">
              <div className="relative flex-1 flex items-center pl-4 gap-3">
                <Github size={17} className="text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder={repoUrl === "" ? EXAMPLE_REPOS[placeholderIdx] : undefined}
                  required
                  disabled={analyzing}
                  className="w-full bg-transparent border-0 font-mono text-sm text-foreground focus:outline-none focus:ring-0 placeholder:text-slate-500/70"
                />
                <span className="hidden sm:block text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded border border-slate-700/60 whitespace-nowrap mr-1">
                  ⌘↵
                </span>
              </div>
              <button
                type="submit"
                disabled={analyzing || !repoUrl.trim()}
                className="h-11 sm:h-auto px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40"
                style={{
                  background: "linear-gradient(135deg, var(--emerald-neon) 0%, oklch(0.78 0.18 200) 100%)",
                  color: "oklch(0.13 0.018 260)",
                  boxShadow: "0 4px 20px -4px color-mix(in oklab, var(--emerald-neon) 50%, transparent)",
                }}>
                {analyzing ? (
                  <><RefreshCw size={15} className="animate-spin" /> Ingesting…</>
                ) : (
                  <><Sparkles size={15} /> Analyze Swarm</>
                )}
              </button>
            </div>
          </form>

          {/* Status row */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] font-mono text-slate-400 pt-1">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${backendOnline ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-red-500 animate-pulse"}`} />
              Backend: {backendOnline === null ? "Checking…" : backendOnline ? "Online" : "Offline"}
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${keySet ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-amber-500 animate-pulse"}`} />
              API Key: {keySet === null ? "—" : keySet ? "Configured" : "Missing"}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════
            LATENCY BENCHMARK
        ══════════════════════════════════ */}
        <section className="mt-24 max-w-3xl mx-auto rounded-2xl p-8 relative overflow-hidden"
          style={{
            background: "color-mix(in oklab, var(--surface-1) 60%, transparent)",
            border: "1px solid color-mix(in oklab, white 6%, transparent)",
            backdropFilter: "blur(16px)",
          }}>
          {/* Badge */}
          <div className="absolute top-0 right-0 px-4 py-1.5 text-[9px] font-mono uppercase tracking-widest text-emerald-300/70 rounded-bl-xl"
            style={{ background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)", borderLeft: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)", borderBottom: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
            Live Benchmark
          </div>

          <h3 className="text-base font-bold flex items-center gap-2.5 mb-1">
            <Zap className="text-emerald-400" size={17} />
            Real-Time Inference Speed — Gemma 4 31B
          </h3>
          <p className="text-[11px] text-slate-400 mb-6">Tokens generated per second on Cerebras CS-3 vs. standard GPU providers</p>

          <div className="space-y-5 font-mono text-xs">
            {/* Cerebras */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  ⚡ Cerebras Cloud (Gemma 4 31B)
                </span>
                <span className="text-emerald-200 text-sm font-bold tabular-nums">1,850 tok/s</span>
              </div>
              <div className="h-7 rounded-lg overflow-hidden relative"
                style={{ background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)" }}>
                <div className="h-full animate-bar-grow rounded-lg flex items-center"
                  style={{ background: "linear-gradient(90deg, var(--emerald-neon), oklch(0.78 0.18 200))", boxShadow: "0 0 20px color-mix(in oklab, var(--emerald-neon) 35%, transparent)", width: "100%" }} />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-bold"
                  style={{ color: "oklch(0.13 0.018 260)" }}>🏆 Fastest</span>
              </div>
            </div>

            {/* GPU Cloud */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Standard GPU Cloud</span>
                <span className="text-slate-400 text-sm tabular-nums">~80 tok/s</span>
              </div>
              <div className="h-7 rounded-lg overflow-hidden relative"
                style={{ background: "color-mix(in oklab, white 2%, transparent)", border: "1px solid color-mix(in oklab, white 6%, transparent)" }}>
                <div className="h-full animate-bar-grow-small bg-slate-600 rounded-lg" style={{ width: "4.3%" }} />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500">23× Slower</span>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════
            HOW IT WORKS
        ══════════════════════════════════ */}
        <section className="mt-28 space-y-10">
          <div className="text-center space-y-2">
            <div className="inline-block text-[10px] font-mono uppercase tracking-widest text-emerald-300/60 mb-2 px-3 py-1 rounded-full"
              style={{ border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
              How it works
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              From URL to Insight in Seconds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[16.7%] right-[16.7%] h-px"
              style={{ background: "linear-gradient(90deg, color-mix(in oklab, var(--emerald-neon) 30%, transparent), color-mix(in oklab, var(--fuchsia-glow) 30%, transparent))" }} />

            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.num}
                className={`relative p-6 rounded-2xl transition-all duration-300 group cursor-default ${step.bg}`}
                style={{ border: `1px solid ${step.border.replace("border-", "")}`, animationDelay: `${i * 0.1}s` }}>
                <div className={`text-4xl font-black font-mono mb-4 opacity-20 ${step.color}`}>{step.num}</div>
                <div className={`w-10 h-10 rounded-xl grid place-items-center mb-4 ${step.color}`}
                  style={{ background: "color-mix(in oklab, currentColor 12%, transparent)", border: "1px solid color-mix(in oklab, currentColor 25%, transparent)" }}>
                  {step.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-100 mb-2">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                <ArrowRight size={14} className={`absolute top-6 right-6 ${step.color} opacity-40 group-hover:opacity-80 transition`} />
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════
            MEET THE SWARM
        ══════════════════════════════════ */}
        <section className="mt-28 space-y-10">
          <div className="text-center space-y-2">
            <div className="inline-block text-[10px] font-mono uppercase tracking-widest text-emerald-300/60 mb-2 px-3 py-1 rounded-full"
              style={{ border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
              Agent Swarm
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Meet the Swarm</h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              Four specialized Gemma 4 agents collaborate autonomously to index, explore, refactor, and render.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {AGENTS.map((agent) => (
              <AgentCard key={agent.name} {...agent} />
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════
            FEATURE HIGHLIGHTS
        ══════════════════════════════════ */}
        <section className="mt-28 pt-16"
          style={{ borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="space-y-3 p-6 rounded-xl transition-all duration-300 group"
                style={{
                  background: "color-mix(in oklab, var(--surface-1) 50%, transparent)",
                  border: "1px solid color-mix(in oklab, white 5%, transparent)",
                }}>
                <div className="flex items-center gap-2 font-bold text-sm text-slate-100">
                  {f.icon}
                  {f.title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════
          FOOTER
      ══════════════════════════════════ */}
      <footer className="relative z-10 py-12 mt-8"
        style={{ borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center w-7 h-7 rounded-lg"
              style={{ background: "color-mix(in oklab, var(--emerald-neon) 10%, transparent)", border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
              <Network size={13} className="text-emerald-400" />
            </div>
            <span className="text-slate-400 font-semibold">RepoGraph AI</span>
          </div>
          <div className="text-center text-slate-600">
            Built for Cerebras + Google DeepMind Gemma 4 Hackathon · June 2026
          </div>
          <div className="flex items-center gap-4">
            <span className="px-2 py-1 rounded"
              style={{ background: "color-mix(in oklab, white 3%, transparent)", border: "1px solid color-mix(in oklab, white 8%, transparent)" }}>
              Cerebras CS-3
            </span>
            <span className="px-2 py-1 rounded"
              style={{ background: "color-mix(in oklab, white 3%, transparent)", border: "1px solid color-mix(in oklab, white 8%, transparent)" }}>
              Gemma 4 31B
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─────────────────────────────────────────────
// Agent Card
// ─────────────────────────────────────────────
function AgentCard({
  icon,
  name,
  role,
  roleColor,
  borderColor,
  bgColor,
  hoverBg,
  iconBg,
  chips,
  desc,
}: {
  icon: React.ReactNode;
  name: string;
  role: string;
  roleColor: string;
  borderColor: string;
  bgColor: string;
  hoverBg: string;
  iconBg: string;
  chips: string[];
  desc: string;
}) {
  return (
    <div className={`group p-5 rounded-2xl border ${borderColor} ${bgColor} ${hoverBg} transition-all duration-300 cursor-default space-y-4 relative overflow-hidden`}>
      {/* Subtle corner glow */}
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, color-mix(in oklab, currentColor 20%, transparent), transparent 70%)` }} />

      <div className={`w-11 h-11 rounded-xl grid place-items-center ${iconBg}`}>
        {icon}
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-bold text-slate-100">{name}</h4>
        <span className={`text-[10px] font-mono ${roleColor}`}>{role}</span>
      </div>

      <p className="text-[12px] text-slate-400 leading-relaxed">{desc}</p>

      {/* Capability chips — revealed on hover */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {chips.map((chip) => (
          <span key={chip}
            className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${roleColor} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
            style={{ background: "color-mix(in oklab, currentColor 8%, transparent)", border: "1px solid color-mix(in oklab, currentColor 20%, transparent)" }}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Check, Network } from "lucide-react";

const STEPS = [
  { label: "Cloning repository",   emoji: "📦", detail: "Fetching HEAD commit tree" },
  { label: "Parsing AST",          emoji: "🔍", detail: "Extracting symbols & imports" },
  { label: "Building symbol graph", emoji: "🕸", detail: "Mapping dependency edges" },
  { label: "Waking agent swarm",   emoji: "🤖", detail: "Gemma 4 · 4 agents online" },
];

const AGENT_DOTS = [
  { label: "Lead",      color: "var(--emerald-neon)" },
  { label: "Explorer",  color: "var(--blue-electric)" },
  { label: "Refactor",  color: "var(--amber-accent)" },
  { label: "Visualize", color: "var(--fuchsia-glow)" },
];

export function AnalyzeLoading() {
  const [step, setStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const stepId = window.setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 900);
    const tickId = window.setInterval(() => setElapsed((t) => t + 0.1), 100);
    return () => { window.clearInterval(stepId); window.clearInterval(tickId); };
  }, []);

  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center"
      style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.18 0.04 160), oklch(0.13 0.018 260) 70%)",
        backdropFilter: "blur(4px)",
      }}>

      {/* Animated dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-10 pointer-events-none" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--emerald-neon) 12%, transparent), transparent 70%)", filter: "blur(40px)" }} />

      {/* Card */}
      <div className="relative w-[440px] rounded-2xl p-8 space-y-7 animate-float-up"
        style={{
          background: "color-mix(in oklab, var(--surface-1) 85%, transparent)",
          border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)",
          boxShadow: "0 0 0 1px color-mix(in oklab, var(--emerald-neon) 8%, transparent), 0 40px 80px -20px rgba(0,0,0,0.6)",
          backdropFilter: "blur(20px)",
        }}>

        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Spinning logo */}
            <div className="relative grid place-items-center w-11 h-11 rounded-xl"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 10%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)"
              }}>
              <Network size={20} className="text-emerald-300 animate-spin-slow" />
              <span className="absolute inset-0 rounded-xl animate-pulse-ring opacity-60" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-100">Agents ingesting codebase</div>
              <div className="text-[10px] font-mono" style={{ color: "var(--muted-foreground)" }}>
                Cerebras CS-3 · Gemma 4 31B · {elapsed.toFixed(1)}s
              </div>
            </div>
          </div>

          {/* Elapsed timer */}
          <div className="text-right">
            <div className="text-lg font-mono font-bold tabular-nums" style={{ color: "var(--emerald-neon)" }}>
              {elapsed.toFixed(1)}
              <span className="text-xs ml-0.5" style={{ color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" }}>s</span>
            </div>
            <div className="text-[9px] font-mono" style={{ color: "var(--muted-foreground)" }}>elapsed</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "color-mix(in oklab, white 6%, transparent)" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${((step + 1) / STEPS.length) * 100}%`,
              background: "linear-gradient(90deg, var(--emerald-neon), oklch(0.78 0.18 200))",
              boxShadow: "0 0 12px color-mix(in oklab, var(--emerald-neon) 60%, transparent)"
            }} />
        </div>

        {/* Steps */}
        <ul className="space-y-3">
          {STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li key={s.label}
                className="flex items-center gap-3 transition-all duration-300"
                style={{
                  opacity: i > step ? 0.35 : 1,
                  transform: active ? "translateX(4px)" : "none",
                }}>
                {/* Icon */}
                <div className="w-7 h-7 shrink-0 grid place-items-center rounded-lg text-[13px]"
                  style={{
                    background: done
                      ? "color-mix(in oklab, var(--emerald-neon) 12%, transparent)"
                      : active
                      ? "color-mix(in oklab, var(--emerald-neon) 6%, transparent)"
                      : "color-mix(in oklab, white 3%, transparent)",
                    border: done
                      ? "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)"
                      : "1px solid var(--hairline)",
                  }}>
                  {done
                    ? <Check size={13} style={{ color: "var(--emerald-neon)" }} />
                    : active
                    ? <span className="animate-spin-slow text-sm">{s.emoji}</span>
                    : <span className="text-sm opacity-30">{s.emoji}</span>
                  }
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className={`text-[12px] font-mono ${done ? "" : active ? "shimmer" : ""}`}
                    style={{
                      color: done ? "var(--emerald-neon)" : active ? undefined : "var(--muted-foreground)",
                      WebkitTextFillColor: active ? undefined : done ? "var(--emerald-neon)" : undefined,
                    }}>
                    {s.label}
                  </div>
                  {active && (
                    <div className="text-[9px] font-mono" style={{ color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" }}>
                      {s.detail}
                    </div>
                  )}
                </div>

                {/* Step time */}
                {done && (
                  <span className="text-[9px] font-mono tabular-nums" style={{ color: "color-mix(in oklab, var(--emerald-neon) 45%, transparent)" }}>
                    ✓ {(0.3 + i * 0.4).toFixed(1)}s
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Agent dots */}
        <div className="flex items-center justify-between pt-2"
          style={{ borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" }}>
          <span className="text-[9px] font-mono" style={{ color: "var(--muted-foreground)" }}>Agent swarm</span>
          <div className="flex items-center gap-3">
            {AGENT_DOTS.map((dot, i) => (
              <div key={dot.label} className="flex items-center gap-1.5 text-[9px] font-mono"
                style={{
                  color: "var(--muted-foreground)",
                  animationDelay: `${i * 0.2}s`,
                  opacity: step >= i ? 1 : 0.3,
                  transition: "opacity 0.4s ease"
                }}>
                <span className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: dot.color,
                    boxShadow: step >= i ? `0 0 6px ${dot.color}` : "none",
                    animation: step >= i ? "pulse 1.5s ease-in-out infinite" : "none",
                    animationDelay: `${i * 0.3}s`
                  }} />
                {dot.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

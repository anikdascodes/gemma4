import { Github, Sparkles, Network, RotateCcw, Settings } from "lucide-react";
import { useState, type FormEvent } from "react";

export function Header({
  onAnalyze,
  analyzing,
  repoName,
  onNewAnalysis,
  onOpenSettings,
}: {
  onAnalyze: (url: string) => void;
  analyzing: boolean;
  repoName?: string | null;
  onNewAnalysis?: () => void;
  onOpenSettings?: () => void;
}) {
  const [url, setUrl] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!analyzing && url.trim()) onAnalyze(url.trim());
  };

  return (
    <header className="h-14 grid grid-cols-[260px_1fr_260px] items-center px-4 border-b border-hairline"
      style={{ background: "color-mix(in oklab, var(--surface-1) 75%, transparent)", backdropFilter: "blur(12px)" }}>

      {/* ── Left: Logo + repo chip ── */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onNewAnalysis}
          title="New analysis"
          className="relative grid place-items-center w-8 h-8 rounded-lg transition-all duration-200 group"
          style={{ background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
          <Network size={15} className="text-emerald-300 group-hover:opacity-0 transition-opacity duration-150" />
          <RotateCcw size={14} className="text-emerald-300 absolute opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
          <span className="absolute inset-0 rounded-lg animate-pulse-ring opacity-50" />
        </button>
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight">
            RepoGraph <span className="text-emerald-300">AI</span>
          </div>
          {repoName ? (
            <div className="text-[9px] font-mono flex items-center gap-1"
              style={{ color: "color-mix(in oklab, var(--emerald-neon) 70%, var(--muted-foreground))" }}>
              <Github size={8} />
              {repoName}
            </div>
          ) : (
            <div className="text-[9px] text-muted-foreground font-mono uppercase tracking-wider">
              Multi-Agent Analyzer
            </div>
          )}
        </div>
      </div>

      {/* ── Center: URL input ── */}
      <form onSubmit={submit} className="flex items-center justify-center gap-2 max-w-2xl mx-auto w-full">
        <div className="relative flex-1">
          <Github size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a GitHub Repository URL…"
            className="w-full h-8 pl-8 pr-3 rounded-lg font-mono text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none transition-all duration-200"
            style={{
              background: "color-mix(in oklab, var(--surface-2) 80%, transparent)",
              border: "1px solid color-mix(in oklab, white 8%, transparent)",
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, var(--emerald-neon) 40%, transparent)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 2px color-mix(in oklab, var(--emerald-neon) 10%, transparent)";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, white 8%, transparent)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          />
        </div>
        <button
          type="submit"
          disabled={analyzing}
          className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg text-emerald-200 text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          style={{
            background: "color-mix(in oklab, var(--emerald-neon) 12%, transparent)",
            border: "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)",
            boxShadow: "0 2px 12px -4px color-mix(in oklab, var(--emerald-neon) 35%, transparent)"
          }}
          onMouseOver={(e) => { if (!analyzing) (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)"; }}
          onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, var(--emerald-neon) 12%, transparent)"; }}
        >
          <Sparkles size={13} />
          {analyzing ? "Analyzing…" : "Analyze Repo"}
        </button>
      </form>

      {/* ── Right: Agents online ── */}
      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onOpenSettings}
          title="Configure API Credentials"
          className="w-8 h-8 grid place-items-center rounded-lg text-muted-foreground hover:text-emerald-300 transition-all"
          style={{
            background: "color-mix(in oklab, white 2%, transparent)",
            border: "1px solid var(--hairline)"
          }}
          onMouseOver={(e) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, var(--emerald-neon) 8%, transparent)"; (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)"; }}
          onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 2%, transparent)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--hairline)"; }}
        >
          <Settings size={14} />
        </button>

        <div className="flex items-center gap-2 text-[10px] font-mono px-2.5 py-1.5 rounded-lg"
          style={{
            background: "color-mix(in oklab, var(--emerald-neon) 5%, transparent)",
            border: "1px solid color-mix(in oklab, var(--emerald-neon) 15%, transparent)",
            color: "color-mix(in oklab, var(--emerald-neon) 80%, white)"
          }}>
          <span className="relative flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px var(--emerald-neon)" }} />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping opacity-60" />
          </span>
          agents online
        </div>
      </div>
    </header>
  );
}

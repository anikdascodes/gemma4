import { useEffect, useRef, useState, useCallback, type FormEvent } from "react";
import { ArrowUp, FileCode, X, Image, Zap, Clock, Copy, Check, MessageSquare } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { AgentAvatar, agentMeta, type AgentId } from "./AgentAvatar";
import { fileToBase64, extractImageFromPasteAsync } from "@/lib/repograph/api";
import type { StreamStats } from "@/lib/repograph/api";

export type ChatMessage = {
  id: string;
  agent: AgentId;
  content: string;
  createdAt: number;
  stats?: StreamStats;
  imagePreview?: string;
};

// ── Per-agent color config ──────────────────────────────────
const AGENT_COLORS: Record<AgentId, { border: string; label: string; bg: string }> = {
  lead:      { border: "var(--emerald-neon)",  label: "text-emerald-300", bg: "bg-emerald-400/5"  },
  explorer:  { border: "var(--blue-electric)", label: "text-blue-300",    bg: "bg-blue-400/5"     },
  refactor:  { border: "var(--amber-accent)",  label: "text-amber-300",   bg: "bg-amber-400/5"    },
  visualize: { border: "var(--fuchsia-glow)",  label: "text-fuchsia-300", bg: "bg-fuchsia-400/5"  },
  user:      { border: "transparent",           label: "text-slate-400",   bg: ""                  },
};

// ── Quick suggestion chips ──────────────────────────────────
const SUGGESTIONS = [
  { icon: "🗺", text: "Explain the architecture" },
  { icon: "📊", text: "Draw a dependency diagram" },
  { icon: "🔥", text: "Find complexity hotspots" },
  { icon: "♻️", text: "Suggest refactors" },
];

// ── Copy-to-clipboard button ────────────────────────────────
function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }, [code]);
  return (
    <button
      onClick={copy}
      className="code-copy-btn"
      title={copied ? "Copied!" : "Copy code"}
    >
      {copied ? (
        <span className="flex items-center gap-1 text-emerald-400"><Check size={9} /> Copied</span>
      ) : (
        <span className="flex items-center gap-1"><Copy size={9} /> Copy</span>
      )}
    </button>
  );
}

// ── Main component ──────────────────────────────────────────
export function ChatPane({
  messages,
  streamingAgent,
  streamingResponse,
  streamingStats,
  activeFile,
  onClearActiveFile,
  onSend,
  ready,
}: {
  messages: ChatMessage[];
  streamingAgent: AgentId | null;
  streamingResponse: string;
  streamingStats: { tokens: number; tps: number } | null;
  activeFile: string | null;
  onClearActiveFile: () => void;
  onSend: (text: string, image?: string | null) => void;
  ready: boolean;
}) {
  const [draft, setDraft] = useState("");
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streamingResponse]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if ((!text && !attachedImage) || !ready || streamingAgent) return;
    onSend(text || "Analyze this image.", attachedImage);
    setDraft("");
    setAttachedImage(null);
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const img = await extractImageFromPasteAsync(e.nativeEvent);
    if (img) { e.preventDefault(); setAttachedImage(img); }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { setAttachedImage(await fileToBase64(file)); } catch { /* ignore */ }
    e.target.value = "";
  };

  const handleSuggestion = (text: string) => {
    if (!ready || streamingAgent) return;
    onSend(text, null);
  };

  const isEmpty = messages.length === 0 && !streamingAgent;

  return (
    <section className="flex flex-col h-full overflow-hidden"
      style={{ background: "color-mix(in oklab, var(--surface-1) 25%, transparent)" }}>

      {/* ── Header ── */}
      <div className="h-9 px-3 flex items-center justify-between border-b border-hairline shrink-0"
        style={{ background: "color-mix(in oklab, var(--surface-1) 60%, transparent)" }}>
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <MessageSquare size={10} />
          Agent Swarm
        </span>
        <div className="flex items-center gap-3">
          {/* Live speed meter */}
          {streamingAgent && streamingStats && streamingStats.tps > 0 && (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono text-emerald-300 tabular-nums"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
              }}>
              <Zap size={9} className="text-emerald-400 animate-pulse" />
              {streamingStats.tps.toFixed(0)} tok/s
            </div>
          )}
          {/* Agent dots */}
          <div className="flex items-center gap-1.5">
            {(["lead", "explorer", "refactor", "visualize"] as AgentId[]).map((a) => {
              const color = AGENT_COLORS[a];
              return (
                <span
                  key={a}
                  title={agentMeta[a].name}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    streamingAgent === a ? "scale-150" : ""
                  }`}
                  style={{
                    background: streamingAgent === a ? color.border : "color-mix(in oklab, var(--hairline) 80%, transparent)",
                    boxShadow: streamingAgent === a ? `0 0 8px ${color.border}` : "none",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Messages ── */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-4 space-y-4">

        {/* Empty state with suggestions */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center h-full gap-6 pt-8 pb-4">
            <div className="text-center font-mono text-xs text-muted-foreground/70 space-y-1">
              <div className="text-emerald-300/60 text-base mb-2">⟁</div>
              <div>
                {ready ? "Awaiting your first prompt." : "Idle — analyze a repository to wake the swarm."}
              </div>
              {ready && (
                <div className="text-[10px] text-muted-foreground/50 mt-1">
                  Tip: paste a screenshot to use Gemma 4 vision
                </div>
              )}
            </div>
            {ready && (
              <div className="flex flex-col gap-2 w-full px-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.text}
                    onClick={() => handleSuggestion(s.text)}
                    disabled={!!streamingAgent}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-mono text-slate-300 transition-all duration-200 flex items-center gap-2.5 disabled:opacity-40 group"
                    style={{
                      background: "color-mix(in oklab, var(--surface-2) 70%, transparent)",
                      border: "1px solid color-mix(in oklab, white 6%, transparent)",
                    }}
                    onMouseOver={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, var(--emerald-neon) 30%, transparent)"; }}
                    onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, white 6%, transparent)"; }}
                  >
                    <span className="text-sm">{s.icon}</span>
                    <span>{s.text}</span>
                    <ArrowUp size={10} className="ml-auto text-slate-500 group-hover:text-emerald-400 rotate-45 transition-colors" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}

        {streamingAgent && (
          <MessageBubble
            message={{ id: "_streaming", agent: streamingAgent, content: streamingResponse, createdAt: Date.now() }}
            streaming
            liveTokens={streamingStats?.tokens}
          />
        )}
      </div>

      {/* ── Input form ── */}
      <form onSubmit={submit} className="border-t border-hairline p-3 space-y-2 shrink-0"
        style={{ background: "color-mix(in oklab, var(--surface-1) 40%, transparent)" }}>

        {/* Active file chip */}
        {activeFile && (
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="text-muted-foreground">context</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)",
                color: "var(--emerald-neon)"
              }}>
              <FileCode size={11} />
              {activeFile}
              <button type="button" onClick={onClearActiveFile} className="opacity-60 hover:opacity-100 transition ml-0.5" aria-label="Clear context">
                <X size={11} />
              </button>
            </span>
          </div>
        )}

        {/* Image preview */}
        {attachedImage && (
          <div className="relative inline-flex">
            <img src={attachedImage} alt="Attached" className="h-14 w-auto rounded-lg object-cover"
              style={{ border: "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)" }} />
            <button type="button" onClick={() => setAttachedImage(null)}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 grid place-items-center rounded-full text-slate-300 hover:text-white transition"
              style={{ background: "var(--surface-3)", border: "1px solid var(--hairline)" }}
              aria-label="Remove image">
              <X size={10} />
            </button>
            <span className="absolute bottom-1 left-1 text-[9px] font-mono px-1 rounded"
              style={{ background: "rgba(0,0,0,0.7)", color: "var(--emerald-neon)" }}>
              vision
            </span>
          </div>
        )}

        {/* Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(e); }
            }}
            onPaste={handlePaste}
            placeholder={attachedImage ? "Ask about the attached image…" : "Ask about this codebase, paste a screenshot… (⌘↵)"}
            disabled={!ready}
            rows={2}
            className="w-full resize-none rounded-xl px-3 py-2.5 pr-20 text-[13px] font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none disabled:opacity-50 transition-all duration-200"
            style={{
              background: "color-mix(in oklab, var(--surface-2) 80%, transparent)",
              border: "1px solid color-mix(in oklab, white 8%, transparent)",
            }}
            onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, var(--emerald-neon) 35%, transparent)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 2px color-mix(in oklab, var(--emerald-neon) 12%, transparent)"; }}
            onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "color-mix(in oklab, white 8%, transparent)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
          />
          <div className="absolute right-2 bottom-2 flex items-center gap-1">
            <button type="button" disabled={!ready} onClick={() => fileInputRef.current?.click()}
              className="w-8 h-8 grid place-items-center rounded-lg text-muted-foreground hover:text-emerald-200 transition disabled:opacity-40"
              style={{ background: "transparent" }}
              title="Attach image (or paste screenshot)">
              <Image size={14} />
            </button>
            <button type="submit"
              disabled={!ready || (!draft.trim() && !attachedImage) || !!streamingAgent}
              className="w-8 h-8 grid place-items-center rounded-lg text-emerald-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 18%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 35%, transparent)",
                boxShadow: "0 2px 12px -4px color-mix(in oklab, var(--emerald-neon) 40%, transparent)"
              }}
              aria-label="Send">
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </form>
    </section>
  );
}

// ─────────────────────────────────────────────
// Message Bubble
// ─────────────────────────────────────────────
function MessageBubble({
  message,
  streaming,
  liveTokens,
}: {
  message: ChatMessage;
  streaming?: boolean;
  liveTokens?: number;
}) {
  const { agent, content, stats, imagePreview } = message;
  const meta = agentMeta[agent];
  const isUser = agent === "user";
  const colors = AGENT_COLORS[agent] ?? AGENT_COLORS.lead;

  return (
    <div className={`flex gap-2.5 animate-float-up ${isUser ? "flex-row-reverse" : ""}`}>
      <AgentAvatar agent={agent} />

      <div className={`flex-1 min-w-0 ${isUser ? "text-right items-end" : "items-start"} flex flex-col gap-1`}>
        {/* Agent label + stats */}
        <div className={`text-[10px] font-mono flex items-center gap-2 ${isUser ? "justify-end text-slate-400" : colors.label}`}>
          {meta.name}
          {stats && stats.tps > 0 && (
            <span className="flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded-full"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 18%, transparent)",
                color: "color-mix(in oklab, var(--emerald-neon) 80%, white)"
              }}>
              <Zap size={8} />
              {stats.tps.toFixed(0)} tok/s
              <span style={{ color: "color-mix(in oklab, var(--emerald-neon) 35%, transparent)" }}>·</span>
              <Clock size={8} />
              {stats.ttft_ms}ms
            </span>
          )}
          {streaming && liveTokens !== undefined && liveTokens > 0 && (
            <span className="text-[9px] font-mono tabular-nums" style={{ color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" }}>
              {liveTokens} tokens
            </span>
          )}
        </div>

        {/* Image preview */}
        {imagePreview && (
          <div className={`mb-1 inline-flex ${isUser ? "justify-end" : "justify-start"}`}>
            <img src={imagePreview} alt="Attached" className="max-h-28 w-auto rounded-lg object-cover"
              style={{ border: "1px solid var(--hairline)" }} />
          </div>
        )}

        {/* Bubble */}
        {isUser ? (
          <div className="inline-block max-w-[90%] text-left rounded-xl text-[13px] leading-relaxed px-3 py-2"
            style={{
              background: "color-mix(in oklab, var(--surface-3) 80%, transparent)",
              border: "1px solid color-mix(in oklab, white 8%, transparent)",
              color: "oklch(0.90 0.01 260)"
            }}>
            {content}
          </div>
        ) : (
          <div className="max-w-full rounded-xl text-[13px] leading-relaxed px-3 py-2.5 relative"
            style={{
              background: streaming
                ? `color-mix(in oklab, ${colors.border} 4%, var(--surface-1))`
                : "color-mix(in oklab, var(--surface-1) 40%, transparent)",
              borderLeft: `2px solid ${colors.border}`,
              borderTop: "1px solid color-mix(in oklab, white 5%, transparent)",
              borderRight: "1px solid color-mix(in oklab, white 5%, transparent)",
              borderBottom: "1px solid color-mix(in oklab, white 5%, transparent)",
              borderRadius: "0 12px 12px 12px",
            }}>

            {/* Thinking indicator during stream */}
            {streaming && !content && (
              <div className="flex items-center gap-1.5 text-[11px] font-mono py-1" style={{ color: colors.border }}>
                <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: colors.border, animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: colors.border, animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: colors.border, animationDelay: "300ms" }} />
              </div>
            )}

            <div className="prose-chat text-slate-200">
              <ReactMarkdown
                components={{
                  code(props) {
                    const { className, children } = props as { className?: string; children?: React.ReactNode; inline?: boolean };
                    const inline = (props as { inline?: boolean }).inline;
                    const match = /language-(\w+)/.exec(className || "");
                    const codeStr = String(children).replace(/\n$/, "");

                    if (inline || !match) {
                      return (
                        <code className="px-1.5 py-0.5 rounded-md font-mono text-[11px]"
                          style={{ background: "oklch(0.20 0.02 260)", color: "var(--emerald-neon)", border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" }}>
                          {children}
                        </code>
                      );
                    }
                    return (
                      <div className="code-block-wrapper relative mt-2 mb-2">
                        <CopyButton code={codeStr} />
                        <SyntaxHighlighter
                          language={match[1]}
                          style={oneDark}
                          PreTag="div"
                          customStyle={{
                            margin: 0,
                            borderRadius: 10,
                            fontSize: 12,
                            background: "oklch(0.16 0.02 260)",
                            border: "1px solid var(--hairline)",
                            fontFamily: "var(--font-mono)",
                            padding: "12px 14px",
                          }}
                          codeTagProps={{ style: { fontFamily: "var(--font-mono)" } }}
                        >
                          {codeStr}
                        </SyntaxHighlighter>
                      </div>
                    );
                  },
                  p: ({ children }) => <p className="my-1.5">{children}</p>,
                  ul: ({ children }) => <ul className="my-1.5 ml-4 list-disc space-y-0.5">{children}</ul>,
                  ol: ({ children }) => <ol className="my-1.5 ml-4 list-decimal space-y-0.5">{children}</ol>,
                  h2: ({ children }) => <h2 className="text-emerald-200 font-semibold text-sm mt-3 mb-1">{children}</h2>,
                  h3: ({ children }) => <h3 className="font-semibold text-[12px] mt-2.5 mb-1" style={{ color: "color-mix(in oklab, var(--emerald-neon) 80%, white)" }}>{children}</h3>,
                  strong: ({ children }) => <strong className="font-semibold" style={{ color: "oklch(0.92 0.02 260)" }}>{children}</strong>,
                  a: ({ children, href }) => <a href={href} className="underline transition-colors" style={{ color: "var(--blue-electric)" }} target="_blank" rel="noreferrer">{children}</a>,
                  blockquote: ({ children }) => (
                    <blockquote className="pl-3 italic my-2" style={{ borderLeft: "2px solid color-mix(in oklab, var(--emerald-neon) 40%, transparent)", color: "oklch(0.70 0.02 260)" }}>
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {content || " "}
              </ReactMarkdown>
              {streaming && <span className="blink-caret" />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

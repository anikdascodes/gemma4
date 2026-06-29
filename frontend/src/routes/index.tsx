import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/repograph/Header";
import { FileTree } from "@/components/repograph/FileTree";
import { CanvasPane } from "@/components/repograph/CanvasPane";
import { ChatPane, type ChatMessage } from "@/components/repograph/ChatPane";
import { AnalyzeLoading } from "@/components/repograph/AnalyzeLoading";
import { LandingPage } from "@/components/repograph/LandingPage";
import { type AgentId } from "@/components/repograph/AgentAvatar";
import type { TreeNode } from "@/lib/repograph/mockTree";
import { SettingsModal, type AppSettings } from "@/components/repograph/SettingsModal";
import {
  analyzeRepo,
  openStream,
  checkHealth,
  type StreamStats,
} from "@/lib/repograph/api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RepoGraph AI — Multi-Agent Codebase Analyzer" },
      {
        name: "description",
        content:
          "Multi-agent, multimodal codebase analyzer powered by Cerebras Gemma 4. Visualize architecture, inspect Git internals, and refactor with an AI swarm.",
      },
      { property: "og:title", content: "RepoGraph AI" },
      {
        property: "og:description",
        content:
          "Multi-agent codebase analyzer with streaming inference and live architecture diagrams.",
      },
    ],
  }),
  component: RepoGraphApp,
});

// ─────────────────────────────────────────────
// Mermaid block extractor
// ─────────────────────────────────────────────
function extractMermaidBlock(content: string): string | null {
  const match = content.match(/```mermaid\n([\s\S]*?)```/);
  return match ? match[1].trim() : null;
}

// ─────────────────────────────────────────────
// Agent routing heuristic
// ─────────────────────────────────────────────
function routeToAgent(text: string, activeFile: string | null, hasImage: boolean): AgentId {
  const lower = text.toLowerCase();
  if (hasImage && (lower.includes("diagram") || lower.includes("visual") || lower.includes("graph") || !text.trim())) {
    return "visualize";
  }
  if (lower.includes("refactor") || lower.includes("optimi") || lower.includes("clean") || lower.includes("improve")) {
    return "refactor";
  }
  if (lower.includes("diagram") || lower.includes("graph") || lower.includes("visual") || lower.includes("mermaid") || lower.includes("flowchart")) {
    return "visualize";
  }
  if (activeFile || lower.includes("explain") || lower.includes("import") || lower.includes("symbol") || lower.includes("function") || lower.includes("class")) {
    return "explorer";
  }
  return "lead";
}

// ─────────────────────────────────────────────
// Main App
// ─────────────────────────────────────────────
function RepoGraphApp() {
  const [showApp, setShowApp] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeFile, setActiveFile] = useState<string | null>(null);
  const [activeCanvasTab, setActiveCanvasTab] = useState<"architecture" | "git" | "ai">("architecture");
  const [tree, setTree] = useState<TreeNode[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<{ online: boolean; keySet: boolean } | null>(null);
  const [aiDiagram, setAiDiagram] = useState<string | null>(null);
  const [repoName, setRepoName] = useState<string | null>(null);

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem("repograph_settings");
      if (saved) return JSON.parse(saved);
    } catch { /* ignore */ }
    return { provider: "default", apiKey: "", modelId: "", backendUrl: "http://localhost:8000" };
  });
  const [showSettings, setShowSettings] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streamingAgent, setStreamingAgent] = useState<AgentId | null>(null);
  const [streamingResponse, setStreamingResponse] = useState<string>("");
  const [streamingStats, setStreamingStats] = useState<{ tokens: number; tps: number } | null>(null);

  const cancelStreamRef = useRef<(() => void) | null>(null);
  const streamStartRef = useRef<number>(0);
  const tokenCountRef = useRef<number>(0);

  // ── Health check on mount ──────────────────
  useEffect(() => {
    checkHealth().then((status) => {
      setBackendStatus(status);
      if (!status.online) {
        toast.error("Backend offline — start the FastAPI server on :8000", { duration: 8000 });
      } else if (!status.keySet) {
        toast.warning("Add CEREBRAS_API_KEY (or OPENROUTER_API_KEY) to backend/.env to enable AI", { duration: 10000 });
      }
    });
  }, []);

  // ── Core streaming function ────────────────
  const streamFromBackend = useCallback(
    (
      sid: string,
      userMessage: string,
      agent: AgentId,
      file?: string | null,
      imageB64?: string | null,
    ) => {
      cancelStreamRef.current?.();
      setStreamingAgent(agent);
      setStreamingResponse("");
      setStreamingStats(null);
      streamStartRef.current = Date.now();
      tokenCountRef.current = 0;

      let accumulated = "";

      const cancel = openStream(
        sid,
        userMessage,
        agent,
        {
          onToken: (token) => {
            accumulated += token;
            tokenCountRef.current += 1;
            const elapsed = (Date.now() - streamStartRef.current) / 1000;
            const tps = elapsed > 0.1 ? tokenCountRef.current / elapsed : 0;
            setStreamingResponse(accumulated);
            setStreamingStats({ tokens: tokenCountRef.current, tps });
          },
          onDone: (doneAgent, stats) => {
            // Parse Mermaid block from Visualize Agent output
            if (doneAgent === "visualize") {
              const mermaid = extractMermaidBlock(accumulated);
              if (mermaid) {
                setAiDiagram(mermaid);
                setActiveCanvasTab("ai");
                toast.success("Mermaid diagram rendered on canvas!", { duration: 3000 });
              }
            }

            setMessages((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                agent: doneAgent,
                content: accumulated,
                createdAt: Date.now(),
                stats,
              },
            ]);
            setStreamingAgent(null);
            setStreamingResponse("");
            setStreamingStats(null);
          },
          onError: (err) => {
            toast.error(err, { duration: 6000 });
            setStreamingAgent(null);
            setStreamingResponse("");
            setStreamingStats(null);
          },
        },
        file,
        imageB64,
        settings.provider,
        settings.apiKey,
        settings.modelId,
      );

      cancelStreamRef.current = cancel;
    },
    [settings],
  );

  // ── Analyze repo ───────────────────────────
  const handleAnalyze = useCallback(
    async (githubUrl: string) => {
      if (analyzing) return;
      setAnalyzing(true);
      setMessages([]);
      setStreamingAgent(null);
      setStreamingResponse("");
      setStreamingStats(null);
      setActiveFile(null);
      setTree([]);
      setAiDiagram(null);
      setShowApp(true); // Jump directly to dashboard on analyze click

      try {
        const result = await analyzeRepo(githubUrl);
        setSessionId(result.session_id);
        setTree(result.tree as unknown as TreeNode[]);
        setAnalyzed(true);
        setAnalyzing(false);
        setActiveCanvasTab("architecture");
        // Extract repo name from URL for header chip
        try {
          const parts = githubUrl.replace(/\.git$/, "").split("/");
          setRepoName(`${parts[parts.length - 2]}/${parts[parts.length - 1]}`);
        } catch { /* ignore */ }

        toast.success(
          `Mapped ${result.summary.repo_name} · ${result.summary.file_count} files`,
          { duration: 4000 },
        );

        // Lead Agent welcome message
        streamFromBackend(result.session_id, "__welcome__", "lead");
      } catch (err) {
        setAnalyzing(false);
        toast.error(err instanceof Error ? err.message : "Analysis failed", { duration: 8000 });
      }
    },
    [analyzing, streamFromBackend],
  );

  // ── Chat send ─────────────────────────────
  const handleSend = useCallback(
    (text: string, image?: string | null) => {
      if (!sessionId) return;

      // Add user message
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          agent: "user",
          content: text,
          createdAt: Date.now(),
          imagePreview: image ?? undefined,
        },
      ]);

      const agent = routeToAgent(text, activeFile, Boolean(image));

      // Brief delay so user message renders first
      window.setTimeout(() => {
        streamFromBackend(sessionId, text, agent, activeFile, image);
      }, 150);
    },
    [sessionId, activeFile, streamFromBackend],
  );

  // ── Reset workspace & go to landing page ──
  const handleLogoClick = useCallback(() => {
    setShowApp(false);
    setRepoName(null);
  }, []);

  // ── Render ────────────────────────────────
  if (!showApp) {
    return (
      <>
        <LandingPage
          onAnalyze={handleAnalyze}
          analyzing={analyzing}
          onLaunchConsole={() => setShowApp(true)}
          backendOnline={backendStatus?.online ?? null}
          keySet={backendStatus?.keySet ?? null}
          onOpenSettings={() => setShowSettings(true)}
        />
        {showSettings && (
          <SettingsModal
            settings={settings}
            onSave={(s) => {
              setSettings(s);
              localStorage.setItem("repograph_settings", JSON.stringify(s));
              localStorage.setItem("repograph_backend_url", s.backendUrl);
              toast.success("API configuration updated!");
            }}
            onClose={() => setShowSettings(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="h-screen w-screen grid grid-rows-[56px_1fr] grid-cols-1 overflow-hidden text-foreground">
      <Header
        onAnalyze={handleAnalyze}
        analyzing={analyzing}
        repoName={repoName}
        onNewAnalysis={handleLogoClick}
        onOpenSettings={() => setShowSettings(true)}
      />

      <div className="grid grid-cols-[280px_1fr_minmax(360px,460px)] overflow-hidden relative">
        <FileTree
          tree={tree}
          activeFile={activeFile}
          onSelect={setActiveFile}
          empty={!analyzed}
        />

        <CanvasPane
          tab={activeCanvasTab}
          onTabChange={setActiveCanvasTab}
          ready={analyzed}
          aiDiagram={aiDiagram}
        />

        <ChatPane
          messages={messages}
          streamingAgent={streamingAgent}
          streamingResponse={streamingResponse}
          streamingStats={streamingStats}
          activeFile={activeFile}
          onClearActiveFile={() => setActiveFile(null)}
          onSend={handleSend}
          ready={analyzed}
        />

        {analyzing && <AnalyzeLoading />}
      </div>

      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={(s) => {
            setSettings(s);
            localStorage.setItem("repograph_settings", JSON.stringify(s));
            localStorage.setItem("repograph_backend_url", s.backendUrl);
            toast.success("API configuration updated!");
          }}
          onClose={() => setShowSettings(false)}
        />
      )}

      {backendStatus?.online === false && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-md bg-red-900/80 border border-red-500/50 text-red-200 text-xs font-mono backdrop-blur">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          backend offline · {settings.backendUrl.replace(/^https?:\/\//, "") || "localhost:8000"}
        </div>
      )}
      {backendStatus?.online && !backendStatus.keySet && settings.provider === "default" && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-md bg-amber-900/80 border border-amber-500/50 text-amber-200 text-xs font-mono backdrop-blur">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          CEREBRAS_API_KEY not set · add to backend/.env
        </div>
      )}
    </div>
  );
}

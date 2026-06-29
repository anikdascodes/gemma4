/**
 * RepoGraph AI — Backend API Client
 * Handles all communication with the FastAPI backend at localhost:8000.
 */

export function getBackendUrl(): string {
  try {
    const saved = localStorage.getItem("repograph_backend_url");
    if (saved) return saved.trim().replace(/\/$/, "");
  } catch { /* ignore */ }
  return "http://localhost:8000";
}

// ─────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────
export type AgentId = "user" | "lead" | "explorer" | "refactor" | "visualize";

export interface TreeNode {
  name: string;
  path: string;
  kind: "dir" | "file";
  dimmed?: boolean;
  language?: string;
  children?: TreeNode[];
}

export interface AnalyzeResult {
  session_id: string;
  tree: TreeNode[];
  summary: {
    repo_name: string;
    file_count: number;
    github_url: string;
  };
}

export interface StreamStats {
  total_tokens: number;
  elapsed_ms: number;
  tps: number;        // tokens per second
  ttft_ms: number;    // time to first token
  agent: AgentId;
}

export interface StreamCallbacks {
  onToken: (token: string, agent: AgentId) => void;
  onDone: (agent: AgentId, stats: StreamStats) => void;
  onError: (error: string) => void;
}

// ─────────────────────────────────────────────────
// REST helpers
// ─────────────────────────────────────────────────

/** POST /analyze — clone repo, get file tree + session */
export async function analyzeRepo(githubUrl: string, sessionId?: string): Promise<AnalyzeResult> {
  const res = await fetch(`${getBackendUrl()}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ github_url: githubUrl, session_id: sessionId }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? `Analyze failed: ${res.status}`);
  }
  return res.json() as Promise<AnalyzeResult>;
}

/** GET /health — returns true if backend is reachable and key is set */
export async function checkHealth(): Promise<{ online: boolean; keySet: boolean }> {
  try {
    const res = await fetch(`${getBackendUrl()}/health`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return { online: false, keySet: false };
    const data = await res.json();
    return { online: true, keySet: Boolean(data.api_key_set) };
  } catch {
    return { online: false, keySet: false };
  }
}

// ─────────────────────────────────────────────────
// Image utilities
// ─────────────────────────────────────────────────

/** Convert a File object to a base64 data URI */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Extract base64 data URI from a clipboard paste event (if it contains an image) */
export function extractImageFromPaste(e: ClipboardEvent): string | null {
  const items = e.clipboardData?.items;
  if (!items) return null;
  for (const item of Array.from(items)) {
    if (item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) {
        // Return a promise-based extraction via FileReader — caller handles async
        return "PENDING:" + JSON.stringify({ type: item.type });
      }
    }
  }
  return null;
}

/** Async version: get base64 data URI from paste event */
export function extractImageFromPasteAsync(e: ClipboardEvent): Promise<string | null> {
  const items = e.clipboardData?.items;
  if (!items) return Promise.resolve(null);
  for (const item of Array.from(items)) {
    if (item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) return fileToBase64(file);
    }
  }
  return Promise.resolve(null);
}

// ─────────────────────────────────────────────────
// SSE streaming
// ─────────────────────────────────────────────────

/**
 * Open an SSE stream to GET /stream.
 * Returns a cleanup function — call it to close the connection.
 */
export function openStream(
  sessionId: string,
  userMessage: string,
  agent: AgentId,
  callbacks: StreamCallbacks,
  activeFile?: string | null,
  imageB64?: string | null,
  apiProvider?: string | null,
  apiKey?: string | null,
  modelId?: string | null,
): () => void {
  const params = new URLSearchParams({
    session_id: sessionId,
    user_message: userMessage,
    agent,
    ...(activeFile ? { active_file: activeFile } : {}),
    ...(imageB64 ? { image_b64: imageB64 } : {}),
    ...(apiProvider && apiProvider !== "default" ? { api_provider: apiProvider } : {}),
    ...(apiKey ? { api_key: apiKey } : {}),
    ...(modelId ? { model_id: modelId } : {}),
  });

  const evtSource = new EventSource(`${getBackendUrl()}/stream?${params}`);
  let hadError = false; // track if we already handled an error event

  evtSource.addEventListener("token", (e: MessageEvent) => {
    try {
      const data = JSON.parse(e.data) as { token: string; agent: AgentId };
      callbacks.onToken(data.token, data.agent);
    } catch { /* ignore */ }
  });

  evtSource.addEventListener("done", (e: MessageEvent) => {
    try {
      const data = JSON.parse(e.data) as StreamStats & { agent: AgentId };
      callbacks.onDone(data.agent, {
        total_tokens: data.total_tokens ?? 0,
        elapsed_ms: data.elapsed_ms ?? 0,
        tps: data.tps ?? 0,
        ttft_ms: data.ttft_ms ?? 0,
        agent: data.agent,
      });
    } catch {
      callbacks.onDone(agent, { total_tokens: 0, elapsed_ms: 0, tps: 0, ttft_ms: 0, agent });
    }
    evtSource.close();
  });

  evtSource.addEventListener("error", (e: MessageEvent) => {
    hadError = true;
    try {
      const data = JSON.parse((e as MessageEvent).data ?? "{}") as { error: string };
      callbacks.onError(data.error ?? "Stream error");
    } catch {
      callbacks.onError("Stream error");
    }
    evtSource.close();
  });

  evtSource.onerror = () => {
    // Only show "Lost connection" if we didn't already handle an error event.
    // When the server closes the SSE after an error event, EventSource fires
    // onerror too — that's a false alarm we must suppress.
    if (!hadError) {
      callbacks.onError("Lost connection to backend — is the server running on :8000?");
    }
    hadError = true;
    evtSource.close();
  };

  return () => evtSource.close();
}

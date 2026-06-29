# RepoGraph AI — Build Plan (v2)

A single-page, desktop-first dark dashboard. All mock/frontend state — no backend, no real GitHub fetching, no real LLM calls. Built so the chat and diagrams can later swap to a streaming Cerebras backend with minimal refactor.

## Stack & setup
- TanStack Start (existing), Tailwind v4, lucide-react (already installed).
- Add deps: `mermaid`, `react-markdown`, `react-syntax-highlighter`, `react-zoom-pan-pinch`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`.

## Design tokens (src/styles.css)
- Background slate-950, surfaces slate-900/800, hairline borders slate-800.
- Accents: neon emerald `--accent-emerald` and electric blue `--accent-blue`. Used for primary CTA, active file row, agent avatars, diagram node strokes, focus rings.
- Fonts: `--font-sans: "Inter Variable"`, `--font-mono: "JetBrains Mono Variable"`. Mono for tree, code, SHAs, file chips.
- Custom thin scrollbar; CTA glow shadow using emerald at low alpha.

## Layout (src/routes/index.tsx)
Full-screen CSS grid:

```text
┌───────────────────────────────────────────────────────┐
│ Header: logo │ URL input + Analyze button │ status    │
├──────────┬────────────────────────────────────────────┤
│ Sidebar  │ Canvas pane        │ Chat pane             │
│ file tree│ [Architecture|Git] │ messages + streaming  │
│          │ mermaid + zoom/pan │ composer              │
└──────────┴────────────────────┴───────────────────────┘
```

`grid-cols-[280px_1fr] grid-rows-[56px_1fr]`; main `grid-cols-2`.

## Components (src/components/repograph/)
- `Header.tsx` — `Network` logo + wordmark, centered URL input (`Github` icon), "Analyze Repo" button with `Sparkles`.
- `FileTree.tsx` — recursive tree over mock Python repo. Icons via `Folder`/`FolderOpen`/`FileCode`/`FileText`/`GitBranch`. **IDE-grade active state**: emerald 2px left border, slate-800/60 row bg, emerald-300 filename text, subtle emerald glow ring; hover row uses slate-800/30. Mono font, tight 28px row height, indent guides as 1px slate-800 verticals.
- `CanvasPane.tsx` — Tabs "Architecture Graph" / "Git Mechanics". Toolbar with `ZoomIn`/`ZoomOut`/`Maximize`. Wraps diagram in `react-zoom-pan-pinch`.
- `MermaidDiagram.tsx` — initializes mermaid with `theme: "dark"` + themeVariables tuned to our palette; re-renders on tab change.
- `ChatPane.tsx` — message list + streaming indicator + composer. Agent avatars (Lead/Explorer/Refactor/Visualize) with colored initials. Markdown via `react-markdown`; fenced code via `react-syntax-highlighter` (oneDark, mono). Shows active-file context chip above composer when `activeFile` set.
- `AnalyzeLoading.tsx` — overlay: `Loader2` spin + "Agents ingesting codebase…" + shimmer step list (Cloning → Parsing AST → Building graph → Mapping agents).

## State (single page, useState) — streaming-ready
```ts
type Message = {
  id: string;
  agent: "user" | "lead" | "explorer" | "refactor" | "visualize";
  content: string;        // markdown
  createdAt: number;
};

const [analyzed, setAnalyzed] = useState(false);
const [analyzing, setAnalyzing] = useState(false);
const [activeFile, setActiveFile] = useState<string | null>(null);
const [activeCanvasTab, setActiveCanvasTab] = useState<"architecture" | "git">("architecture");

const [messages, setMessages] = useState<Message[]>([]);
// Streaming-ready: mirrors what a Cerebras token stream will populate.
const [streamingAgent, setStreamingAgent] = useState<Message["agent"] | null>(null);
const [streamingResponse, setStreamingResponse] = useState<string>("");
const isTyping = streamingAgent !== null;
```

Mock send flow uses a `simulateStream(agent, fullText)` helper: sets `streamingAgent`, pushes tokens into `streamingResponse` every ~25ms via `setInterval`, and on completion commits a finalized `Message` into `messages` and clears the streaming state. `ChatPane` renders the streaming bubble identically to a finalized message plus a blinking caret. Swapping in Cerebras later means replacing only the body of `simulateStream` with the SSE/fetch reader — UI stays unchanged.

`Analyze` flow: `analyzing=true` for ~1.8s, then `analyzed=true`, then `simulateStream("lead", welcomeMarkdown)` so the welcome message visibly streams in (sells the inference feel).

## Mermaid diagrams (src/lib/repograph/mermaidSources.ts)

### Architecture tab — multi-agent workflow
`flowchart LR` with Lead Agent fanning out to Explorer, Refactor, Visualize; bidirectional edges back to Lead; styled nodes (emerald fill for Lead, blue for workers, slate strokes).

### Git Mechanics tab — repository internals, not a branch graph
A `flowchart TD` that maps Git's object model so it reads like deep repo introspection, not a tutorial gitGraph. Nodes carry truncated SHA-1s in mono and are color-coded by object type (commit / tree / blob / ref):

```text
HEAD ──► refs/heads/main ──► commit a1b4f7e
                                 │ parent
                                 ▼
                            commit 9c2d18a ──► tree 4e7b21c
                                                 │
                       ┌─────────────────────────┼─────────────────────────┐
                       ▼                         ▼                         ▼
                  blob 8af0c19              tree 31de5b2              blob 6b9e74d
                  (README.md)              (app/)                    (requirements.txt)
                                                 │
                                  ┌──────────────┼──────────────┐
                                  ▼              ▼              ▼
                            blob c0ffee1   blob deadbee   tree 77aa33b
                            (main.py)      (config.py)    (agents/)
```

Implemented as a real Mermaid `flowchart TD` with `classDef` styles: `commit` (emerald stroke), `tree` (blue stroke), `blob` (slate fill, mono label), `ref` (amber stroke). Labels use the SHA + filename in mono, e.g. `commit\na1b4f7e`. This proves the tool understands Git's content-addressable object graph rather than just branch topology.

## Mock data
- `src/lib/repograph/mockTree.ts` — Python repo: `app/{main.py,config.py,agents/{lead.py,explorer.py,refactor.py,visualize.py},services/,utils/}`, `tests/`, `requirements.txt`, `pyproject.toml`, `README.md`, `.gitignore`, `.git/` (greyed).
- `src/lib/repograph/mockMessages.ts` — Lead welcome markdown (repo summary, file count, suggested next prompts, one fenced Python code block).

## Files to create/modify
- modify `src/routes/index.tsx` (layout + state).
- create `src/components/repograph/{Header,FileTree,CanvasPane,MermaidDiagram,ChatPane,AnalyzeLoading,AgentAvatar}.tsx`.
- create `src/lib/repograph/{mockTree.ts,mockMessages.ts,mermaidSources.ts,simulateStream.ts}`.
- modify `src/styles.css` (tokens, fontsource imports, scrollbar).
- modify `src/routes/__root.tsx` head (title/description; no remote font links).

## Out of scope
- No real GitHub API, no LLM calls, no persistence, no routing beyond `/`, no auth, no Lovable Cloud.

Confirm and I'll build it.
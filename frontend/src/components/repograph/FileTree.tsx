import { useState } from "react";
import {
  ChevronRight,
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  FileType,
  GitBranch,
  Braces,
  FileJson,
  FolderGit2,
} from "lucide-react";
import type { TreeNode } from "@/lib/repograph/mockTree";

// ── Rich per-language color + icon ─────────────────────────
function fileIcon(node: TreeNode) {
  const name = node.name.toLowerCase();
  const lang = node.language ?? "";

  if (name === ".gitignore" || name.startsWith(".git")) {
    return <GitBranch size={13} style={{ color: "var(--amber-accent)" }} />;
  }
  if (lang === "py" || name.endsWith(".py")) {
    return <FileCode size={13} style={{ color: "var(--blue-electric)" }} />;
  }
  if (lang === "ts" || lang === "tsx" || name.endsWith(".ts") || name.endsWith(".tsx")) {
    return <FileCode size={13} className="text-sky-400" />;
  }
  if (lang === "js" || lang === "jsx" || name.endsWith(".js") || name.endsWith(".jsx")) {
    return <FileCode size={13} className="text-yellow-300" />;
  }
  if (lang === "json" || name.endsWith(".json")) {
    return <FileJson size={13} className="text-amber-400" />;
  }
  if (lang === "md" || name.endsWith(".md") || name.endsWith(".mdx")) {
    return <FileText size={13} className="text-sky-300" />;
  }
  if (lang === "toml" || lang === "yaml" || lang === "yml" || name.endsWith(".toml") || name.endsWith(".yaml")) {
    return <Braces size={13} className="text-orange-400" />;
  }
  if (lang === "txt" || name.endsWith(".txt")) {
    return <FileType size={13} className="text-slate-400" />;
  }
  if (name.endsWith(".rs")) return <FileCode size={13} className="text-orange-500" />;
  if (name.endsWith(".go")) return <FileCode size={13} className="text-cyan-400" />;
  if (name.endsWith(".css") || name.endsWith(".scss")) return <FileCode size={13} className="text-fuchsia-400" />;
  if (name.endsWith(".html")) return <FileCode size={13} className="text-orange-400" />;
  return <FileText size={13} className="text-slate-500" />;
}

function countFiles(nodes: TreeNode[]): number {
  return nodes.reduce((sum, n) => {
    if (n.kind === "file") return sum + 1;
    if (n.children) return sum + countFiles(n.children);
    return sum;
  }, 0);
}

function countDirFiles(node: TreeNode): number {
  if (node.kind === "file") return 1;
  if (!node.children) return 0;
  return node.children.reduce((sum, c) => sum + countDirFiles(c), 0);
}

function Row({
  node,
  depth,
  activeFile,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  activeFile: string | null;
  onSelect: (path: string) => void;
}) {
  const [open, setOpen] = useState(depth < 1 || node.path === "app");
  const isActive = activeFile === node.path;
  const dirCount = node.kind === "dir" ? countDirFiles(node) : 0;

  if (node.kind === "dir") {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="group w-full flex items-center gap-1 h-6 pr-2 text-[12px] font-mono transition-all duration-100"
          style={{
            paddingLeft: 8 + depth * 12,
            color: node.dimmed ? "color-mix(in oklab, var(--muted-foreground) 60%, transparent)" : "oklch(0.80 0.01 260)",
          }}
          onMouseOver={(e) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 3%, transparent)"; }}
          onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          <ChevronRight size={11}
            className={`shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
            style={{ color: "var(--muted-foreground)" }} />
          {open
            ? <FolderOpen size={13} className="shrink-0" style={{ color: "color-mix(in oklab, var(--emerald-neon) 75%, white)" }} />
            : <Folder size={13} className="shrink-0" style={{ color: "color-mix(in oklab, var(--emerald-neon) 55%, transparent)" }} />
          }
          <span className="truncate flex-1 text-left">{node.name}</span>
          {dirCount > 0 && (
            <span className="text-[9px] font-mono ml-1 tabular-nums shrink-0"
              style={{ color: "var(--muted-foreground)", opacity: 0.5 }}>
              {dirCount}
            </span>
          )}
        </button>

        {open && node.children && (
          <div className="relative">
            <span
              className="absolute top-0 bottom-0 w-px"
              style={{ left: 8 + depth * 12 + 5, background: "var(--hairline)", opacity: 0.6 }}
              aria-hidden
            />
            {node.children.map((child) => (
              <Row key={child.path} node={child} depth={depth + 1} activeFile={activeFile} onSelect={onSelect} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(node.path)}
      className="group w-full flex items-center gap-1.5 h-6 pr-2 text-[12px] font-mono relative transition-all duration-100"
      style={{
        paddingLeft: 8 + depth * 12 + 13,
        background: isActive ? "color-mix(in oklab, var(--emerald-neon) 8%, transparent)" : "transparent",
        color: isActive
          ? "var(--emerald-neon)"
          : node.dimmed
          ? "color-mix(in oklab, var(--muted-foreground) 55%, transparent)"
          : "oklch(0.78 0.01 260)",
      }}
      onMouseOver={(e) => {
        if (!isActive) (e.currentTarget as HTMLElement).style.background = "color-mix(in oklab, white 4%, transparent)";
      }}
      onMouseOut={(e) => {
        if (!isActive) (e.currentTarget as HTMLElement).style.background = "transparent";
      }}
    >
      {/* Active indicator bar */}
      {isActive && (
        <span className="absolute left-0 top-0 bottom-0 w-0.5 rounded-r"
          style={{ background: "var(--emerald-neon)", boxShadow: "0 0 8px var(--emerald-neon)" }} />
      )}
      {fileIcon(node)}
      <span className="truncate">{node.name}</span>
    </button>
  );
}

export function FileTree({
  tree,
  activeFile,
  onSelect,
  empty,
}: {
  tree: TreeNode[];
  activeFile: string | null;
  onSelect: (path: string) => void;
  empty: boolean;
}) {
  const fileCount = countFiles(tree);

  return (
    <aside className="flex flex-col h-full overflow-hidden"
      style={{ borderRight: "1px solid var(--hairline)", background: "color-mix(in oklab, var(--surface-1) 35%, transparent)" }}>

      {/* Header */}
      <div className="h-9 px-3 flex items-center justify-between border-b border-hairline shrink-0"
        style={{ background: "color-mix(in oklab, var(--surface-1) 60%, transparent)" }}>
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <FolderGit2 size={11} />
          Explorer
        </span>
        {!empty && (
          <span className="text-[10px] font-mono tabular-nums px-2 py-0.5 rounded"
            style={{
              color: "var(--muted-foreground)",
              background: "color-mix(in oklab, white 3%, transparent)",
              border: "1px solid var(--hairline)"
            }}>
            {fileCount} files
          </span>
        )}
      </div>

      {/* Tree or empty state */}
      <div className="flex-1 overflow-y-auto py-1">
        {empty ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-4 text-center">
            <div className="grid place-items-center w-12 h-12 rounded-xl"
              style={{
                background: "color-mix(in oklab, var(--emerald-neon) 5%, transparent)",
                border: "1px solid color-mix(in oklab, var(--emerald-neon) 12%, transparent)"
              }}>
              <FolderOpen size={22} style={{ color: "color-mix(in oklab, var(--emerald-neon) 40%, transparent)" }} />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-mono text-muted-foreground/80">No repository loaded</div>
              <div className="text-[10px] font-mono leading-relaxed"
                style={{ color: "color-mix(in oklab, var(--muted-foreground) 50%, transparent)" }}>
                Paste a GitHub URL above<br />and click{" "}
                <span style={{ color: "var(--emerald-neon)" }}>Analyze Swarm</span>
              </div>
            </div>
          </div>
        ) : (
          tree.map((node) => (
            <Row key={node.path} node={node} depth={0} activeFile={activeFile} onSelect={onSelect} />
          ))
        )}
      </div>
    </aside>
  );
}

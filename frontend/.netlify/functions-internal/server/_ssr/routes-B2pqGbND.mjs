import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as FileBraces, B as Brain, C as GitBranch, D as FileType, E as FolderGit2, F as Compass, H as ArrowUp, I as Clock, L as ChevronRight, M as EyeOff, N as Cpu, O as FileText, P as Copy, R as Check, S as GitMerge, T as FolderOpen, U as ArrowRight, V as Braces, _ as LayoutGrid, a as Wrench, b as Image, c as Terminal, d as Settings2, f as RotateCcw, g as Maximize2, h as MessageSquare, i as X, j as Eye, k as FileCode, l as Sparkles, m as Network, n as ZoomIn, o as Workflow, p as RefreshCw, r as Zap, s as User, t as ZoomOut, u as Settings, v as KeyRound, w as Folder, x as Github, y as Info, z as ChartColumn } from "../_libs/lucide-react.mjs";
import { n as TransformWrapper, t as TransformComponent } from "../_libs/react-zoom-pan-pinch.mjs";
import { t as mermaid_default } from "../_libs/mermaid+[...].mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
import { n as highlighter, t as one_dark_default } from "../_libs/react-syntax-highlighter+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B2pqGbND.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Header({ onAnalyze, analyzing, repoName, onNewAnalysis, onOpenSettings }) {
	const [url, setUrl] = (0, import_react.useState)("");
	const submit = (e) => {
		e.preventDefault();
		if (!analyzing && url.trim()) onAnalyze(url.trim());
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "h-14 grid grid-cols-[260px_1fr_260px] items-center px-4 border-b border-hairline",
		style: {
			background: "color-mix(in oklab, var(--surface-1) 75%, transparent)",
			backdropFilter: "blur(12px)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onNewAnalysis,
					title: "New analysis",
					className: "relative grid place-items-center w-8 h-8 rounded-lg transition-all duration-200 group",
					style: {
						background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
						border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
							size: 15,
							className: "text-emerald-300 group-hover:opacity-0 transition-opacity duration-150"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
							size: 14,
							className: "text-emerald-300 absolute opacity-0 group-hover:opacity-100 transition-opacity duration-150"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-lg animate-pulse-ring opacity-50" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "leading-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm font-semibold tracking-tight",
						children: ["RepoGraph ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald-300",
							children: "AI"
						})]
					}), repoName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[9px] font-mono flex items-center gap-1",
						style: { color: "color-mix(in oklab, var(--emerald-neon) 70%, var(--muted-foreground))" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { size: 8 }), repoName]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[9px] text-muted-foreground font-mono uppercase tracking-wider",
						children: "Multi-Agent Analyzer"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "flex items-center justify-center gap-2 max-w-2xl mx-auto w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
						size: 14,
						className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: url,
						onChange: (e) => setUrl(e.target.value),
						placeholder: "Paste a GitHub Repository URL…",
						className: "w-full h-8 pl-8 pr-3 rounded-lg font-mono text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none transition-all duration-200",
						style: {
							background: "color-mix(in oklab, var(--surface-2) 80%, transparent)",
							border: "1px solid color-mix(in oklab, white 8%, transparent)"
						},
						onFocus: (e) => {
							e.currentTarget.style.borderColor = "color-mix(in oklab, var(--emerald-neon) 40%, transparent)";
							e.currentTarget.style.boxShadow = "0 0 0 2px color-mix(in oklab, var(--emerald-neon) 10%, transparent)";
						},
						onBlur: (e) => {
							e.currentTarget.style.borderColor = "color-mix(in oklab, white 8%, transparent)";
							e.currentTarget.style.boxShadow = "none";
						}
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: analyzing,
					className: "h-8 px-3 inline-flex items-center gap-1.5 rounded-lg text-emerald-200 text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200",
					style: {
						background: "color-mix(in oklab, var(--emerald-neon) 12%, transparent)",
						border: "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)",
						boxShadow: "0 2px 12px -4px color-mix(in oklab, var(--emerald-neon) 35%, transparent)"
					},
					onMouseOver: (e) => {
						if (!analyzing) e.currentTarget.style.background = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)";
					},
					onMouseOut: (e) => {
						e.currentTarget.style.background = "color-mix(in oklab, var(--emerald-neon) 12%, transparent)";
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 13 }), analyzing ? "Analyzing…" : "Analyze Repo"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-end gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onOpenSettings,
					title: "Configure API Credentials",
					className: "w-8 h-8 grid place-items-center rounded-lg text-muted-foreground hover:text-emerald-300 transition-all",
					style: {
						background: "color-mix(in oklab, white 2%, transparent)",
						border: "1px solid var(--hairline)"
					},
					onMouseOver: (e) => {
						e.currentTarget.style.background = "color-mix(in oklab, var(--emerald-neon) 8%, transparent)";
						e.currentTarget.style.borderColor = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)";
					},
					onMouseOut: (e) => {
						e.currentTarget.style.background = "color-mix(in oklab, white 2%, transparent)";
						e.currentTarget.style.borderColor = "var(--hairline)";
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { size: 14 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-[10px] font-mono px-2.5 py-1.5 rounded-lg",
					style: {
						background: "color-mix(in oklab, var(--emerald-neon) 5%, transparent)",
						border: "1px solid color-mix(in oklab, var(--emerald-neon) 15%, transparent)",
						color: "color-mix(in oklab, var(--emerald-neon) 80%, white)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-1.5 h-1.5 rounded-full bg-emerald-400",
							style: { boxShadow: "0 0 6px var(--emerald-neon)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping opacity-60" })]
					}), "agents online"]
				})]
			})
		]
	});
}
function fileIcon(node) {
	const name = node.name.toLowerCase();
	const lang = node.language ?? "";
	if (name === ".gitignore" || name.startsWith(".git")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, {
		size: 13,
		style: { color: "var(--amber-accent)" }
	});
	if (lang === "py" || name.endsWith(".py")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		style: { color: "var(--blue-electric)" }
	});
	if (lang === "ts" || lang === "tsx" || name.endsWith(".ts") || name.endsWith(".tsx")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-sky-400"
	});
	if (lang === "js" || lang === "jsx" || name.endsWith(".js") || name.endsWith(".jsx")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-yellow-300"
	});
	if (lang === "json" || name.endsWith(".json")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, {
		size: 13,
		className: "text-amber-400"
	});
	if (lang === "md" || name.endsWith(".md") || name.endsWith(".mdx")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
		size: 13,
		className: "text-sky-300"
	});
	if (lang === "toml" || lang === "yaml" || lang === "yml" || name.endsWith(".toml") || name.endsWith(".yaml")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {
		size: 13,
		className: "text-orange-400"
	});
	if (lang === "txt" || name.endsWith(".txt")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileType, {
		size: 13,
		className: "text-slate-400"
	});
	if (name.endsWith(".rs")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-orange-500"
	});
	if (name.endsWith(".go")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-cyan-400"
	});
	if (name.endsWith(".css") || name.endsWith(".scss")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-fuchsia-400"
	});
	if (name.endsWith(".html")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, {
		size: 13,
		className: "text-orange-400"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
		size: 13,
		className: "text-slate-500"
	});
}
function countFiles(nodes) {
	return nodes.reduce((sum, n) => {
		if (n.kind === "file") return sum + 1;
		if (n.children) return sum + countFiles(n.children);
		return sum;
	}, 0);
}
function countDirFiles(node) {
	if (node.kind === "file") return 1;
	if (!node.children) return 0;
	return node.children.reduce((sum, c) => sum + countDirFiles(c), 0);
}
function Row({ node, depth, activeFile, onSelect }) {
	const [open, setOpen] = (0, import_react.useState)(depth < 1 || node.path === "app");
	const isActive = activeFile === node.path;
	const dirCount = node.kind === "dir" ? countDirFiles(node) : 0;
	if (node.kind === "dir") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setOpen((o) => !o),
		className: "group w-full flex items-center gap-1 h-6 pr-2 text-[12px] font-mono transition-all duration-100",
		style: {
			paddingLeft: 8 + depth * 12,
			color: node.dimmed ? "color-mix(in oklab, var(--muted-foreground) 60%, transparent)" : "oklch(0.80 0.01 260)"
		},
		onMouseOver: (e) => {
			e.currentTarget.style.background = "color-mix(in oklab, white 3%, transparent)";
		},
		onMouseOut: (e) => {
			e.currentTarget.style.background = "transparent";
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
				size: 11,
				className: `shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`,
				style: { color: "var(--muted-foreground)" }
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
				size: 13,
				className: "shrink-0",
				style: { color: "color-mix(in oklab, var(--emerald-neon) 75%, white)" }
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, {
				size: 13,
				className: "shrink-0",
				style: { color: "color-mix(in oklab, var(--emerald-neon) 55%, transparent)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate flex-1 text-left",
				children: node.name
			}),
			dirCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9px] font-mono ml-1 tabular-nums shrink-0",
				style: {
					color: "var(--muted-foreground)",
					opacity: .5
				},
				children: dirCount
			})
		]
	}), open && node.children && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute top-0 bottom-0 w-px",
			style: {
				left: 8 + depth * 12 + 5,
				background: "var(--hairline)",
				opacity: .6
			},
			"aria-hidden": true
		}), node.children.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			node: child,
			depth: depth + 1,
			activeFile,
			onSelect
		}, child.path))]
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onSelect(node.path),
		className: "group w-full flex items-center gap-1.5 h-6 pr-2 text-[12px] font-mono relative transition-all duration-100",
		style: {
			paddingLeft: 8 + depth * 12 + 13,
			background: isActive ? "color-mix(in oklab, var(--emerald-neon) 8%, transparent)" : "transparent",
			color: isActive ? "var(--emerald-neon)" : node.dimmed ? "color-mix(in oklab, var(--muted-foreground) 55%, transparent)" : "oklch(0.78 0.01 260)"
		},
		onMouseOver: (e) => {
			if (!isActive) e.currentTarget.style.background = "color-mix(in oklab, white 4%, transparent)";
		},
		onMouseOut: (e) => {
			if (!isActive) e.currentTarget.style.background = "transparent";
		},
		children: [
			isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute left-0 top-0 bottom-0 w-0.5 rounded-r",
				style: {
					background: "var(--emerald-neon)",
					boxShadow: "0 0 8px var(--emerald-neon)"
				}
			}),
			fileIcon(node),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: node.name
			})
		]
	});
}
function FileTree({ tree, activeFile, onSelect, empty }) {
	const fileCount = countFiles(tree);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "flex flex-col h-full overflow-hidden",
		style: {
			borderRight: "1px solid var(--hairline)",
			background: "color-mix(in oklab, var(--surface-1) 35%, transparent)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "h-9 px-3 flex items-center justify-between border-b border-hairline shrink-0",
			style: { background: "color-mix(in oklab, var(--surface-1) 60%, transparent)" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderGit2, { size: 11 }), "Explorer"]
			}), !empty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[10px] font-mono tabular-nums px-2 py-0.5 rounded",
				style: {
					color: "var(--muted-foreground)",
					background: "color-mix(in oklab, white 3%, transparent)",
					border: "1px solid var(--hairline)"
				},
				children: [fileCount, " files"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto py-1",
			children: empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center h-full gap-3 px-4 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid place-items-center w-12 h-12 rounded-xl",
					style: {
						background: "color-mix(in oklab, var(--emerald-neon) 5%, transparent)",
						border: "1px solid color-mix(in oklab, var(--emerald-neon) 12%, transparent)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
						size: 22,
						style: { color: "color-mix(in oklab, var(--emerald-neon) 40%, transparent)" }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-mono text-muted-foreground/80",
						children: "No repository loaded"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[10px] font-mono leading-relaxed",
						style: { color: "color-mix(in oklab, var(--muted-foreground) 50%, transparent)" },
						children: [
							"Paste a GitHub URL above",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"and click",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { color: "var(--emerald-neon)" },
								children: "Analyze Swarm"
							})
						]
					})]
				})]
			}) : tree.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				node,
				depth: 0,
				activeFile,
				onSelect
			}, node.path))
		})]
	});
}
var initialized = false;
function ensureInit() {
	if (initialized) return;
	mermaid_default.initialize({
		startOnLoad: false,
		theme: "dark",
		securityLevel: "loose",
		fontFamily: "var(--font-mono, \"JetBrains Mono Variable\"), monospace",
		themeVariables: {
			background: "transparent",
			primaryColor: "#0c2a1f",
			primaryTextColor: "#a7f3d0",
			primaryBorderColor: "#34d399",
			lineColor: "#64748b",
			secondaryColor: "#0b1d2e",
			tertiaryColor: "#1f2937",
			fontSize: "13px"
		}
	});
	initialized = true;
}
function MermaidDiagram({ source, id }) {
	const ref = (0, import_react.useRef)(null);
	const [svg, setSvg] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		ensureInit();
		let cancelled = false;
		mermaid_default.render(`m-${id}-${Math.random().toString(36).slice(2, 8)}`, source).then(({ svg }) => {
			if (!cancelled) setSvg(svg);
		}).catch((err) => {
			console.error("mermaid render", err);
			if (!cancelled) setSvg(`<pre class="text-destructive text-xs p-4">${String(err)}</pre>`);
		});
		return () => {
			cancelled = true;
		};
	}, [source, id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "w-full h-full grid place-items-center [&_svg]:max-w-none [&_svg]:h-auto",
		dangerouslySetInnerHTML: { __html: svg }
	});
}
var architectureDiagram = `flowchart LR
    User([User Query]):::user --> Lead

    Lead{{Lead Agent<br/><i>Orchestrator</i>}}:::lead

    Lead -->|dispatch| Explorer[/Explorer Agent<br/>AST + symbol map/]:::worker
    Lead -->|dispatch| Refactor[/Refactor Agent<br/>diff synthesis/]:::worker
    Lead -->|dispatch| Visualize[/Visualize Agent<br/>graph rendering/]:::worker

    Explorer -->|file index| Lead
    Refactor -->|patch set| Lead
    Visualize -->|mermaid graph| Lead

    Lead --> Out([Streamed Response]):::user

    classDef lead fill:#0c2a1f,stroke:#34d399,stroke-width:2px,color:#a7f3d0;
    classDef worker fill:#0b1d2e,stroke:#60a5fa,stroke-width:1.5px,color:#bfdbfe;
    classDef user fill:#1f2937,stroke:#94a3b8,color:#e5e7eb;
`;
var gitMechanicsDiagram = `flowchart TD
    HEAD([HEAD]):::ref --> RefMain([refs/heads/main]):::ref
    RefMain --> C1[commit<br/><tt>a1b4f7e</tt><br/><i>feat: add refactor agent</i>]:::commit
    C1 -- parent --> C2[commit<br/><tt>9c2d18a</tt><br/><i>chore: scaffold app</i>]:::commit
    C1 -- tree --> T1[tree<br/><tt>4e7b21c</tt>]:::tree

    T1 --> B_README[blob<br/><tt>8af0c19</tt><br/>README.md]:::blob
    T1 --> T_app[tree<br/><tt>31de5b2</tt><br/>app/]:::tree
    T1 --> B_req[blob<br/><tt>6b9e74d</tt><br/>requirements.txt]:::blob

    T_app --> B_main[blob<br/><tt>c0ffee1</tt><br/>main.py]:::blob
    T_app --> B_cfg[blob<br/><tt>deadbee</tt><br/>config.py]:::blob
    T_app --> T_agents[tree<br/><tt>77aa33b</tt><br/>agents/]:::tree

    T_agents --> B_lead[blob<br/><tt>1ead001</tt><br/>lead.py]:::blob
    T_agents --> B_exp[blob<br/><tt>e8b1042</tt><br/>explorer.py]:::blob
    T_agents --> B_ref[blob<br/><tt>5efac70</tt><br/>refactor.py]:::blob

    C2 -- tree --> T2[tree<br/><tt>33cc91a</tt>]:::tree

    classDef ref fill:#2a1f05,stroke:#f59e0b,stroke-width:2px,color:#fde68a;
    classDef commit fill:#0c2a1f,stroke:#34d399,stroke-width:2px,color:#a7f3d0;
    classDef tree fill:#0b1d2e,stroke:#60a5fa,stroke-width:1.5px,color:#bfdbfe;
    classDef blob fill:#1f2937,stroke:#64748b,stroke-width:1px,color:#e2e8f0;
`;
function themeDiagram(source) {
	if (source.startsWith("%%{init")) return source;
	return `%%{init: {'theme': 'dark', 'themeVariables': {'primaryColor': '#0d1117', 'primaryTextColor': '#e2e8f0', 'primaryBorderColor': '#30363d', 'lineColor': '#34d399', 'secondaryColor': '#161b22', 'tertiaryColor': '#21262d', 'background': '#0d1117', 'mainBkg': '#161b22', 'nodeBorder': '#30363d', 'clusterBkg': '#21262d', 'titleColor': '#34d399', 'edgeLabelBackground': '#21262d', 'attributeBackgroundColorEven': '#161b22', 'attributeBackgroundColorOdd': '#1c2128'}}}%%\n${source}`;
}
function CanvasPane({ tab, onTabChange, ready, aiDiagram }) {
	const ref = (0, import_react.useRef)(null);
	const [zoomPct, setZoomPct] = (0, import_react.useState)(100);
	const source = themeDiagram(tab === "architecture" ? architectureDiagram : tab === "git" ? gitMechanicsDiagram : aiDiagram ?? architectureDiagram);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col h-full overflow-hidden",
		style: {
			borderRight: "1px solid var(--hairline)",
			background: "color-mix(in oklab, var(--surface-1) 25%, transparent)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "h-9 flex items-center justify-between border-b border-hairline pl-1 pr-2 shrink-0",
			style: { background: "color-mix(in oklab, var(--surface-1) 60%, transparent)" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center h-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
						active: tab === "architecture",
						onClick: () => onTabChange("architecture"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { size: 11 }),
						label: "Architecture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
						active: tab === "git",
						onClick: () => onTabChange("git"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 11 }),
						label: "Git Objects"
					}),
					aiDiagram && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
						active: tab === "ai",
						onClick: () => onTabChange("ai"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							size: 11,
							className: "text-fuchsia-400"
						}),
						label: "AI Generated",
						labelClass: "text-fuchsia-300"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10px] font-mono tabular-nums px-2 py-0.5 rounded",
						style: {
							color: "var(--muted-foreground)",
							background: "color-mix(in oklab, white 3%, transparent)",
							border: "1px solid var(--hairline)"
						},
						children: [zoomPct, "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-px h-4 mx-1",
						style: { background: "var(--hairline)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolBtn, {
						onClick: () => ref.current?.zoomIn(),
						label: "Zoom in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 12 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolBtn, {
						onClick: () => ref.current?.zoomOut(),
						label: "Zoom out",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { size: 12 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolBtn, {
						onClick: () => {
							ref.current?.resetTransform();
							setZoomPct(100);
						},
						label: "Reset zoom",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 12 })
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 relative overflow-hidden",
			style: { background: "radial-gradient(circle at center, oklch(0.20 0.02 260) 0%, oklch(0.14 0.018 260) 70%)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-25 pointer-events-none",
					style: {
						backgroundImage: "linear-gradient(var(--hairline) 1px, transparent 1px), linear-gradient(90deg, var(--hairline) 1px, transparent 1px)",
						backgroundSize: "32px 32px",
						maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)"
					}
				}),
				tab === "ai" && aiDiagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono",
					style: {
						background: "color-mix(in oklab, var(--fuchsia-glow) 12%, transparent)",
						border: "1px solid color-mix(in oklab, var(--fuchsia-glow) 30%, transparent)",
						color: "var(--fuchsia-glow)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 10 }), "Generated by Visualize Agent · Gemma 4"]
				}),
				ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransformWrapper, {
					ref: (r) => {
						ref.current = r;
					},
					minScale: .2,
					maxScale: 5,
					initialScale: 1,
					wheel: { step: .08 },
					doubleClick: { disabled: true },
					onTransformed: (_, state) => setZoomPct(Math.round(state.scale * 100)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransformComponent, {
						wrapperClass: "!w-full !h-full",
						contentClass: "!w-full !h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full grid place-items-center p-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MermaidDiagram, {
								source,
								id: tab
							})
						})
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 grid place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center font-mono text-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid place-items-center w-14 h-14 rounded-2xl mx-auto",
							style: {
								background: "color-mix(in oklab, var(--emerald-neon) 6%, transparent)",
								border: "1px solid color-mix(in oklab, var(--emerald-neon) 15%, transparent)"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
								size: 24,
								className: "text-emerald-400/50"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-emerald-300/60 font-semibold mb-1",
								children: "⟁ Canvas idle"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground/60 text-[11px]",
								children: "Analyze a repository to render the architecture graph."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground/40 text-[10px] mt-1",
								children: "Ask the Visualize Agent to generate a custom diagram"
							})
						] })]
					})
				})
			]
		})]
	});
}
function TabButton({ active, onClick, icon, label, labelClass = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "h-9 px-3 inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider border-b-2 transition-all duration-200",
		style: {
			color: active ? labelClass ? void 0 : "var(--emerald-neon)" : "var(--muted-foreground)",
			borderBottomColor: active ? labelClass ? "var(--fuchsia-glow)" : "var(--emerald-neon)" : "transparent",
			background: active ? "color-mix(in oklab, var(--emerald-neon) 4%, transparent)" : "transparent"
		},
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: active ? labelClass || "text-emerald-300" : "",
			children: label
		})]
	});
}
function ToolBtn({ onClick, label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-label": label,
		title: label,
		className: "w-7 h-7 grid place-items-center rounded-md transition-all duration-150",
		style: { color: "var(--muted-foreground)" },
		onMouseOver: (e) => {
			e.currentTarget.style.color = "var(--emerald-neon)";
			e.currentTarget.style.background = "color-mix(in oklab, var(--emerald-neon) 8%, transparent)";
		},
		onMouseOut: (e) => {
			e.currentTarget.style.color = "var(--muted-foreground)";
			e.currentTarget.style.background = "transparent";
		},
		children
	});
}
var agentMeta = {
	user: {
		name: "You",
		initials: "U",
		bg: "bg-slate-700",
		ring: "ring-slate-500/40",
		icon: User
	},
	lead: {
		name: "Lead Agent",
		initials: "LA",
		bg: "bg-emerald-500/15 text-emerald-300",
		ring: "ring-emerald-400/40",
		icon: Brain
	},
	explorer: {
		name: "Explorer Agent",
		initials: "EA",
		bg: "bg-blue-500/15 text-blue-300",
		ring: "ring-blue-400/40",
		icon: Compass
	},
	refactor: {
		name: "Refactor Agent",
		initials: "RA",
		bg: "bg-amber-500/15 text-amber-300",
		ring: "ring-amber-400/40",
		icon: Wrench
	},
	visualize: {
		name: "Visualize Agent",
		initials: "VA",
		bg: "bg-fuchsia-500/15 text-fuchsia-300",
		ring: "ring-fuchsia-400/40",
		icon: Network
	}
};
function AgentAvatar({ agent, size = 28 }) {
	const meta = agentMeta[agent];
	const Icon = meta.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `flex items-center justify-center rounded-md ring-1 ${meta.bg} ${meta.ring} shrink-0`,
		style: {
			width: size,
			height: size
		},
		"aria-label": meta.name,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			size: Math.round(size * .55),
			strokeWidth: 2
		})
	});
}
/**
* RepoGraph AI — Backend API Client
* Handles all communication with the FastAPI backend at localhost:8000.
*/
var BASE_URL = "http://localhost:8000";
/** POST /analyze — clone repo, get file tree + session */
async function analyzeRepo(githubUrl, sessionId) {
	const res = await fetch(`${BASE_URL}/analyze`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			github_url: githubUrl,
			session_id: sessionId
		})
	});
	if (!res.ok) {
		const err = await res.json().catch(() => ({ detail: res.statusText }));
		throw new Error(err.detail ?? `Analyze failed: ${res.status}`);
	}
	return res.json();
}
/** GET /health — returns true if backend is reachable and key is set */
async function checkHealth() {
	try {
		const res = await fetch(`${BASE_URL}/health`, { signal: AbortSignal.timeout(3e3) });
		if (!res.ok) return {
			online: false,
			keySet: false
		};
		const data = await res.json();
		return {
			online: true,
			keySet: Boolean(data.api_key_set)
		};
	} catch {
		return {
			online: false,
			keySet: false
		};
	}
}
/** Convert a File object to a base64 data URI */
function fileToBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});
}
/** Async version: get base64 data URI from paste event */
function extractImageFromPasteAsync(e) {
	const items = e.clipboardData?.items;
	if (!items) return Promise.resolve(null);
	for (const item of Array.from(items)) if (item.type.startsWith("image/")) {
		const file = item.getAsFile();
		if (file) return fileToBase64(file);
	}
	return Promise.resolve(null);
}
/**
* Open an SSE stream to GET /stream.
* Returns a cleanup function — call it to close the connection.
*/
function openStream(sessionId, userMessage, agent, callbacks, activeFile, imageB64, apiProvider, apiKey, modelId) {
	const params = new URLSearchParams({
		session_id: sessionId,
		user_message: userMessage,
		agent,
		...activeFile ? { active_file: activeFile } : {},
		...imageB64 ? { image_b64: imageB64 } : {},
		...apiProvider && apiProvider !== "default" ? { api_provider: apiProvider } : {},
		...apiKey ? { api_key: apiKey } : {},
		...modelId ? { model_id: modelId } : {}
	});
	const evtSource = new EventSource(`${BASE_URL}/stream?${params}`);
	let hadError = false;
	evtSource.addEventListener("token", (e) => {
		try {
			const data = JSON.parse(e.data);
			callbacks.onToken(data.token, data.agent);
		} catch {}
	});
	evtSource.addEventListener("done", (e) => {
		try {
			const data = JSON.parse(e.data);
			callbacks.onDone(data.agent, {
				total_tokens: data.total_tokens ?? 0,
				elapsed_ms: data.elapsed_ms ?? 0,
				tps: data.tps ?? 0,
				ttft_ms: data.ttft_ms ?? 0,
				agent: data.agent
			});
		} catch {
			callbacks.onDone(agent, {
				total_tokens: 0,
				elapsed_ms: 0,
				tps: 0,
				ttft_ms: 0,
				agent
			});
		}
		evtSource.close();
	});
	evtSource.addEventListener("error", (e) => {
		hadError = true;
		try {
			const data = JSON.parse(e.data ?? "{}");
			callbacks.onError(data.error ?? "Stream error");
		} catch {
			callbacks.onError("Stream error");
		}
		evtSource.close();
	});
	evtSource.onerror = () => {
		if (!hadError) callbacks.onError("Lost connection to backend — is the server running on :8000?");
		hadError = true;
		evtSource.close();
	};
	return () => evtSource.close();
}
var AGENT_COLORS = {
	lead: {
		border: "var(--emerald-neon)",
		label: "text-emerald-300",
		bg: "bg-emerald-400/5"
	},
	explorer: {
		border: "var(--blue-electric)",
		label: "text-blue-300",
		bg: "bg-blue-400/5"
	},
	refactor: {
		border: "var(--amber-accent)",
		label: "text-amber-300",
		bg: "bg-amber-400/5"
	},
	visualize: {
		border: "var(--fuchsia-glow)",
		label: "text-fuchsia-300",
		bg: "bg-fuchsia-400/5"
	},
	user: {
		border: "transparent",
		label: "text-slate-400",
		bg: ""
	}
};
var SUGGESTIONS = [
	{
		icon: "🗺",
		text: "Explain the architecture"
	},
	{
		icon: "📊",
		text: "Draw a dependency diagram"
	},
	{
		icon: "🔥",
		text: "Find complexity hotspots"
	},
	{
		icon: "♻️",
		text: "Suggest refactors"
	}
];
function CopyButton({ code }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick: (0, import_react.useCallback)(async () => {
			try {
				await navigator.clipboard.writeText(code);
				setCopied(true);
				setTimeout(() => setCopied(false), 2e3);
			} catch {}
		}, [code]),
		className: "code-copy-btn",
		title: copied ? "Copied!" : "Copy code",
		children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-1 text-emerald-400",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 9 }), " Copied"]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 9 }), " Copy"]
		})
	});
}
function ChatPane({ messages, streamingAgent, streamingResponse, streamingStats, activeFile, onClearActiveFile, onSend, ready }) {
	const [draft, setDraft] = (0, import_react.useState)("");
	const [attachedImage, setAttachedImage] = (0, import_react.useState)(null);
	const scrollRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const textareaRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages, streamingResponse]);
	const submit = (e) => {
		e.preventDefault();
		const text = draft.trim();
		if (!text && !attachedImage || !ready || streamingAgent) return;
		onSend(text || "Analyze this image.", attachedImage);
		setDraft("");
		setAttachedImage(null);
	};
	const handlePaste = async (e) => {
		const img = await extractImageFromPasteAsync(e.nativeEvent);
		if (img) {
			e.preventDefault();
			setAttachedImage(img);
		}
	};
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		try {
			setAttachedImage(await fileToBase64(file));
		} catch {}
		e.target.value = "";
	};
	const handleSuggestion = (text) => {
		if (!ready || streamingAgent) return;
		onSend(text, null);
	};
	const isEmpty = messages.length === 0 && !streamingAgent;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col h-full overflow-hidden",
		style: { background: "color-mix(in oklab, var(--surface-1) 25%, transparent)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "h-9 px-3 flex items-center justify-between border-b border-hairline shrink-0",
				style: { background: "color-mix(in oklab, var(--surface-1) 60%, transparent)" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 10 }), "Agent Swarm"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [streamingAgent && streamingStats && streamingStats.tps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono text-emerald-300 tabular-nums",
						style: {
							background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
							border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								size: 9,
								className: "text-emerald-400 animate-pulse"
							}),
							streamingStats.tps.toFixed(0),
							" tok/s"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5",
						children: [
							"lead",
							"explorer",
							"refactor",
							"visualize"
						].map((a) => {
							const color = AGENT_COLORS[a];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								title: agentMeta[a].name,
								className: `w-1.5 h-1.5 rounded-full transition-all duration-300 ${streamingAgent === a ? "scale-150" : ""}`,
								style: {
									background: streamingAgent === a ? color.border : "color-mix(in oklab, var(--hairline) 80%, transparent)",
									boxShadow: streamingAgent === a ? `0 0 8px ${color.border}` : "none"
								}
							}, a);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollRef,
				className: "flex-1 overflow-y-auto px-3 py-4 space-y-4",
				children: [
					isEmpty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center h-full gap-6 pt-8 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center font-mono text-xs text-muted-foreground/70 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-emerald-300/60 text-base mb-2",
									children: "⟁"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: ready ? "Awaiting your first prompt." : "Idle — analyze a repository to wake the swarm." }),
								ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-muted-foreground/50 mt-1",
									children: "Tip: paste a screenshot to use Gemma 4 vision"
								})
							]
						}), ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2 w-full px-1",
							children: SUGGESTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleSuggestion(s.text),
								disabled: !!streamingAgent,
								className: "w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-mono text-slate-300 transition-all duration-200 flex items-center gap-2.5 disabled:opacity-40 group",
								style: {
									background: "color-mix(in oklab, var(--surface-2) 70%, transparent)",
									border: "1px solid color-mix(in oklab, white 6%, transparent)"
								},
								onMouseOver: (e) => {
									e.currentTarget.style.borderColor = "color-mix(in oklab, var(--emerald-neon) 30%, transparent)";
								},
								onMouseOut: (e) => {
									e.currentTarget.style.borderColor = "color-mix(in oklab, white 6%, transparent)";
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: s.icon
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.text }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
										size: 10,
										className: "ml-auto text-slate-500 group-hover:text-emerald-400 rotate-45 transition-colors"
									})
								]
							}, s.text))
						})]
					}),
					messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageBubble, { message: m }, m.id)),
					streamingAgent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageBubble, {
						message: {
							id: "_streaming",
							agent: streamingAgent,
							content: streamingResponse,
							createdAt: Date.now()
						},
						streaming: true,
						liveTokens: streamingStats?.tokens
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "border-t border-hairline p-3 space-y-2 shrink-0",
				style: { background: "color-mix(in oklab, var(--surface-1) 40%, transparent)" },
				children: [
					activeFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[11px] font-mono",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "context"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md",
							style: {
								background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
								border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)",
								color: "var(--emerald-neon)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { size: 11 }),
								activeFile,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClearActiveFile,
									className: "opacity-60 hover:opacity-100 transition ml-0.5",
									"aria-label": "Clear context",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 11 })
								})
							]
						})]
					}),
					attachedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative inline-flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: attachedImage,
								alt: "Attached",
								className: "h-14 w-auto rounded-lg object-cover",
								style: { border: "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAttachedImage(null),
								className: "absolute -top-1.5 -right-1.5 w-5 h-5 grid place-items-center rounded-full text-slate-300 hover:text-white transition",
								style: {
									background: "var(--surface-3)",
									border: "1px solid var(--hairline)"
								},
								"aria-label": "Remove image",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 10 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute bottom-1 left-1 text-[9px] font-mono px-1 rounded",
								style: {
									background: "rgba(0,0,0,0.7)",
									color: "var(--emerald-neon)"
								},
								children: "vision"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							ref: textareaRef,
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter" && !e.shiftKey) {
									e.preventDefault();
									submit(e);
								}
							},
							onPaste: handlePaste,
							placeholder: attachedImage ? "Ask about the attached image…" : "Ask about this codebase, paste a screenshot… (⌘↵)",
							disabled: !ready,
							rows: 2,
							className: "w-full resize-none rounded-xl px-3 py-2.5 pr-20 text-[13px] font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none disabled:opacity-50 transition-all duration-200",
							style: {
								background: "color-mix(in oklab, var(--surface-2) 80%, transparent)",
								border: "1px solid color-mix(in oklab, white 8%, transparent)"
							},
							onFocus: (e) => {
								e.currentTarget.style.borderColor = "color-mix(in oklab, var(--emerald-neon) 35%, transparent)";
								e.currentTarget.style.boxShadow = "0 0 0 2px color-mix(in oklab, var(--emerald-neon) 12%, transparent)";
							},
							onBlur: (e) => {
								e.currentTarget.style.borderColor = "color-mix(in oklab, white 8%, transparent)";
								e.currentTarget.style.boxShadow = "none";
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-2 bottom-2 flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !ready,
								onClick: () => fileInputRef.current?.click(),
								className: "w-8 h-8 grid place-items-center rounded-lg text-muted-foreground hover:text-emerald-200 transition disabled:opacity-40",
								style: { background: "transparent" },
								title: "Attach image (or paste screenshot)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !ready || !draft.trim() && !attachedImage || !!streamingAgent,
								className: "w-8 h-8 grid place-items-center rounded-lg text-emerald-200 disabled:opacity-40 disabled:cursor-not-allowed transition",
								style: {
									background: "color-mix(in oklab, var(--emerald-neon) 18%, transparent)",
									border: "1px solid color-mix(in oklab, var(--emerald-neon) 35%, transparent)",
									boxShadow: "0 2px 12px -4px color-mix(in oklab, var(--emerald-neon) 40%, transparent)"
								},
								"aria-label": "Send",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 15 })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: "image/*",
						className: "hidden",
						onChange: handleFileChange
					})
				]
			})
		]
	});
}
function MessageBubble({ message, streaming, liveTokens }) {
	const { agent, content, stats, imagePreview } = message;
	const meta = agentMeta[agent];
	const isUser = agent === "user";
	const colors = AGENT_COLORS[agent] ?? AGENT_COLORS.lead;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex gap-2.5 animate-float-up ${isUser ? "flex-row-reverse" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, { agent }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex-1 min-w-0 ${isUser ? "text-right items-end" : "items-start"} flex flex-col gap-1`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `text-[10px] font-mono flex items-center gap-2 ${isUser ? "justify-end text-slate-400" : colors.label}`,
					children: [
						meta.name,
						stats && stats.tps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded-full",
							style: {
								background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
								border: "1px solid color-mix(in oklab, var(--emerald-neon) 18%, transparent)",
								color: "color-mix(in oklab, var(--emerald-neon) 80%, white)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 8 }),
								stats.tps.toFixed(0),
								" tok/s",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { color: "color-mix(in oklab, var(--emerald-neon) 35%, transparent)" },
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 8 }),
								stats.ttft_ms,
								"ms"
							]
						}),
						streaming && liveTokens !== void 0 && liveTokens > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[9px] font-mono tabular-nums",
							style: { color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" },
							children: [liveTokens, " tokens"]
						})
					]
				}),
				imagePreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `mb-1 inline-flex ${isUser ? "justify-end" : "justify-start"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imagePreview,
						alt: "Attached",
						className: "max-h-28 w-auto rounded-lg object-cover",
						style: { border: "1px solid var(--hairline)" }
					})
				}),
				isUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-block max-w-[90%] text-left rounded-xl text-[13px] leading-relaxed px-3 py-2",
					style: {
						background: "color-mix(in oklab, var(--surface-3) 80%, transparent)",
						border: "1px solid color-mix(in oklab, white 8%, transparent)",
						color: "oklch(0.90 0.01 260)"
					},
					children: content
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-full rounded-xl text-[13px] leading-relaxed px-3 py-2.5 relative",
					style: {
						background: streaming ? `color-mix(in oklab, ${colors.border} 4%, var(--surface-1))` : "color-mix(in oklab, var(--surface-1) 40%, transparent)",
						borderLeft: `2px solid ${colors.border}`,
						borderTop: "1px solid color-mix(in oklab, white 5%, transparent)",
						borderRight: "1px solid color-mix(in oklab, white 5%, transparent)",
						borderBottom: "1px solid color-mix(in oklab, white 5%, transparent)",
						borderRadius: "0 12px 12px 12px"
					},
					children: [streaming && !content && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-[11px] font-mono py-1",
						style: { color: colors.border },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-1.5 h-1.5 rounded-full animate-bounce",
								style: {
									background: colors.border,
									animationDelay: "0ms"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-1.5 h-1.5 rounded-full animate-bounce",
								style: {
									background: colors.border,
									animationDelay: "150ms"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-1.5 h-1.5 rounded-full animate-bounce",
								style: {
									background: colors.border,
									animationDelay: "300ms"
								}
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "prose-chat text-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
							components: {
								code(props) {
									const { className, children } = props;
									const inline = props.inline;
									const match = /language-(\w+)/.exec(className || "");
									const codeStr = String(children).replace(/\n$/, "");
									if (inline || !match) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "px-1.5 py-0.5 rounded-md font-mono text-[11px]",
										style: {
											background: "oklch(0.20 0.02 260)",
											color: "var(--emerald-neon)",
											border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
										},
										children
									});
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "code-block-wrapper relative mt-2 mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { code: codeStr }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(highlighter, {
											language: match[1],
											style: one_dark_default,
											PreTag: "div",
											customStyle: {
												margin: 0,
												borderRadius: 10,
												fontSize: 12,
												background: "oklch(0.16 0.02 260)",
												border: "1px solid var(--hairline)",
												fontFamily: "var(--font-mono)",
												padding: "12px 14px"
											},
											codeTagProps: { style: { fontFamily: "var(--font-mono)" } },
											children: codeStr
										})]
									});
								},
								p: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "my-1.5",
									children
								}),
								ul: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "my-1.5 ml-4 list-disc space-y-0.5",
									children
								}),
								ol: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "my-1.5 ml-4 list-decimal space-y-0.5",
									children
								}),
								h2: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-emerald-200 font-semibold text-sm mt-3 mb-1",
									children
								}),
								h3: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-[12px] mt-2.5 mb-1",
									style: { color: "color-mix(in oklab, var(--emerald-neon) 80%, white)" },
									children
								}),
								strong: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-semibold",
									style: { color: "oklch(0.92 0.02 260)" },
									children
								}),
								a: ({ children, href }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href,
									className: "underline transition-colors",
									style: { color: "var(--blue-electric)" },
									target: "_blank",
									rel: "noreferrer",
									children
								}),
								blockquote: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
									className: "pl-3 italic my-2",
									style: {
										borderLeft: "2px solid color-mix(in oklab, var(--emerald-neon) 40%, transparent)",
										color: "oklch(0.70 0.02 260)"
									},
									children
								})
							},
							children: content || " "
						}), streaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "blink-caret" })]
					})]
				})
			]
		})]
	});
}
var STEPS = [
	{
		label: "Cloning repository",
		emoji: "📦",
		detail: "Fetching HEAD commit tree"
	},
	{
		label: "Parsing AST",
		emoji: "🔍",
		detail: "Extracting symbols & imports"
	},
	{
		label: "Building symbol graph",
		emoji: "🕸",
		detail: "Mapping dependency edges"
	},
	{
		label: "Waking agent swarm",
		emoji: "🤖",
		detail: "Gemma 4 · 4 agents online"
	}
];
var AGENT_DOTS = [
	{
		label: "Lead",
		color: "var(--emerald-neon)"
	},
	{
		label: "Explorer",
		color: "var(--blue-electric)"
	},
	{
		label: "Refactor",
		color: "var(--amber-accent)"
	},
	{
		label: "Visualize",
		color: "var(--fuchsia-glow)"
	}
];
function AnalyzeLoading() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const stepId = window.setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 900);
		const tickId = window.setInterval(() => setElapsed((t) => t + .1), 100);
		return () => {
			window.clearInterval(stepId);
			window.clearInterval(tickId);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex flex-col items-center justify-center",
		style: {
			background: "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.18 0.04 160), oklch(0.13 0.018 260) 70%)",
			backdropFilter: "blur(4px)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 dot-grid-bg opacity-10 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none",
				style: {
					background: "radial-gradient(circle, color-mix(in oklab, var(--emerald-neon) 12%, transparent), transparent 70%)",
					filter: "blur(40px)"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-[440px] rounded-2xl p-8 space-y-7 animate-float-up",
				style: {
					background: "color-mix(in oklab, var(--surface-1) 85%, transparent)",
					border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)",
					boxShadow: "0 0 0 1px color-mix(in oklab, var(--emerald-neon) 8%, transparent), 0 40px 80px -20px rgba(0,0,0,0.6)",
					backdropFilter: "blur(20px)"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative grid place-items-center w-11 h-11 rounded-xl",
								style: {
									background: "color-mix(in oklab, var(--emerald-neon) 10%, transparent)",
									border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
									size: 20,
									className: "text-emerald-300 animate-spin-slow"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-xl animate-pulse-ring opacity-60" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold text-slate-100",
								children: "Agents ingesting codebase"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] font-mono",
								style: { color: "var(--muted-foreground)" },
								children: [
									"Cerebras CS-3 · Gemma 4 31B · ",
									elapsed.toFixed(1),
									"s"
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-lg font-mono font-bold tabular-nums",
								style: { color: "var(--emerald-neon)" },
								children: [elapsed.toFixed(1), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs ml-0.5",
									style: { color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" },
									children: "s"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] font-mono",
								style: { color: "var(--muted-foreground)" },
								children: "elapsed"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1 rounded-full overflow-hidden",
						style: { background: "color-mix(in oklab, white 6%, transparent)" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full transition-all duration-700",
							style: {
								width: `${(step + 1) / STEPS.length * 100}%`,
								background: "linear-gradient(90deg, var(--emerald-neon), oklch(0.78 0.18 200))",
								boxShadow: "0 0 12px color-mix(in oklab, var(--emerald-neon) 60%, transparent)"
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: STEPS.map((s, i) => {
							const done = i < step;
							const active = i === step;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 transition-all duration-300",
								style: {
									opacity: i > step ? .35 : 1,
									transform: active ? "translateX(4px)" : "none"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-7 h-7 shrink-0 grid place-items-center rounded-lg text-[13px]",
										style: {
											background: done ? "color-mix(in oklab, var(--emerald-neon) 12%, transparent)" : active ? "color-mix(in oklab, var(--emerald-neon) 6%, transparent)" : "color-mix(in oklab, white 3%, transparent)",
											border: done ? "1px solid color-mix(in oklab, var(--emerald-neon) 30%, transparent)" : "1px solid var(--hairline)"
										},
										children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 13,
											style: { color: "var(--emerald-neon)" }
										}) : active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "animate-spin-slow text-sm",
											children: s.emoji
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm opacity-30",
											children: s.emoji
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `text-[12px] font-mono ${done ? "" : active ? "shimmer" : ""}`,
											style: {
												color: done ? "var(--emerald-neon)" : active ? void 0 : "var(--muted-foreground)",
												WebkitTextFillColor: active ? void 0 : done ? "var(--emerald-neon)" : void 0
											},
											children: s.label
										}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[9px] font-mono",
											style: { color: "color-mix(in oklab, var(--emerald-neon) 50%, transparent)" },
											children: s.detail
										})]
									}),
									done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] font-mono tabular-nums",
										style: { color: "color-mix(in oklab, var(--emerald-neon) 45%, transparent)" },
										children: [
											"✓ ",
											(.3 + i * .4).toFixed(1),
											"s"
										]
									})
								]
							}, s.label);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pt-2",
						style: { borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[9px] font-mono",
							style: { color: "var(--muted-foreground)" },
							children: "Agent swarm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-3",
							children: AGENT_DOTS.map((dot, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[9px] font-mono",
								style: {
									color: "var(--muted-foreground)",
									animationDelay: `${i * .2}s`,
									opacity: step >= i ? 1 : .3,
									transition: "opacity 0.4s ease"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-1.5 h-1.5 rounded-full",
									style: {
										background: dot.color,
										boxShadow: step >= i ? `0 0 6px ${dot.color}` : "none",
										animation: step >= i ? "pulse 1.5s ease-in-out infinite" : "none",
										animationDelay: `${i * .3}s`
									}
								}), dot.label]
							}, dot.label))
						})]
					})
				]
			})
		]
	});
}
var EXAMPLE_REPOS = [
	"https://github.com/tiangolo/fastapi",
	"https://github.com/langchain-ai/langchain",
	"https://github.com/pallets/flask",
	"https://github.com/django/django",
	"https://github.com/pydantic/pydantic"
];
var AGENTS = [
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {
			size: 22,
			className: "text-emerald-300"
		}),
		name: "Lead Orchestrator",
		role: "Lead Agent",
		roleColor: "text-emerald-400",
		borderColor: "border-emerald-500/30",
		glowClass: "hover:glow-emerald",
		bgColor: "bg-emerald-500/8",
		hoverBg: "hover:bg-emerald-500/10",
		iconBg: "bg-emerald-500/15 ring-1 ring-emerald-400/30",
		chips: [
			"Entry manifest",
			"Package routing",
			"Agent dispatch"
		],
		desc: "Generates entry point manifests, outlines core packages, and dispatches requests to sub-agents."
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
			size: 22,
			className: "text-blue-300"
		}),
		name: "Symbolic Explorer",
		role: "Explorer Agent",
		roleColor: "text-blue-400",
		borderColor: "border-blue-500/30",
		glowClass: "hover:glow-blue",
		bgColor: "bg-blue-500/8",
		hoverBg: "hover:bg-blue-500/10",
		iconBg: "bg-blue-500/15 ring-1 ring-blue-400/30",
		chips: [
			"AST parsing",
			"Symbol map",
			"Import chains"
		],
		desc: "Inspects file contents, extracts function signatures, maps symbol exports, and traces import chains."
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, {
			size: 22,
			className: "text-amber-300"
		}),
		name: "Refactor Engine",
		role: "Refactor Agent",
		roleColor: "text-amber-400",
		borderColor: "border-amber-500/30",
		glowClass: "hover:glow-amber",
		bgColor: "bg-amber-500/8",
		hoverBg: "hover:bg-amber-500/10",
		iconBg: "bg-amber-500/15 ring-1 ring-amber-400/30",
		chips: [
			"Complexity analysis",
			"Code smells",
			"Diff synthesis"
		],
		desc: "Analyzes complexity, suggests performance optimization, reduces code smells, and outputs refactored code."
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, {
			size: 22,
			className: "text-fuchsia-300"
		}),
		name: "Mermaid Visualizer",
		role: "Visualize Agent",
		roleColor: "text-fuchsia-400",
		borderColor: "border-fuchsia-500/30",
		glowClass: "hover:glow-fuchsia",
		bgColor: "bg-fuchsia-500/8",
		hoverBg: "hover:bg-fuchsia-500/10",
		iconBg: "bg-fuchsia-500/15 ring-1 ring-fuchsia-400/30",
		chips: [
			"Mermaid diagrams",
			"Dependency graphs",
			"Architecture maps"
		],
		desc: "Transforms codebase architectures, dependency layouts, and user mockups into interactive Mermaid diagrams."
	}
];
var HOW_IT_WORKS = [
	{
		num: "01",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { size: 20 }),
		title: "Paste a GitHub URL",
		desc: "Drop any public repository URL — RepoGraph clones, parses, and indexes the AST in seconds.",
		color: "text-emerald-300",
		border: "border-emerald-500/30",
		bg: "bg-emerald-500/5"
	},
	{
		num: "02",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 20 }),
		title: "Swarm Analyzes",
		desc: "Four specialized Gemma 4 agents collaborate in parallel — mapping symbols, tracking imports, scoring complexity.",
		color: "text-blue-300",
		border: "border-blue-500/30",
		bg: "bg-blue-500/5"
	},
	{
		num: "03",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { size: 20 }),
		title: "Ask Anything",
		desc: "Chat with the swarm. Generate architecture diagrams, request refactors, paste screenshots for vision analysis.",
		color: "text-fuchsia-300",
		border: "border-fuchsia-500/30",
		bg: "bg-fuchsia-500/5"
	}
];
var FEATURES = [
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {
			size: 15,
			className: "text-emerald-400"
		}),
		title: "1,850 Tokens/Second",
		desc: "Cerebras CS-3 silicon runs Gemma 4 31B at 23× GPU cloud speed. Analysis completes in seconds, not minutes."
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitMerge, {
			size: 15,
			className: "text-blue-400"
		}),
		title: "Direct File Ingestion",
		desc: "Clicking any file in the explorer mounts its raw source as agent context. Explorer analyzes real code, not metadata."
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
			size: 15,
			className: "text-fuchsia-400"
		}),
		title: "Multimodal Vision",
		desc: "Paste a UI screenshot or schema diagram directly into chat. Gemma 4 vision generates class structures and flows."
	}
];
function LandingPage({ onAnalyze, analyzing, onLaunchConsole, backendOnline, keySet, onOpenSettings }) {
	const [repoUrl, setRepoUrl] = (0, import_react.useState)("");
	const [placeholderIdx, setPlaceholderIdx] = (0, import_react.useState)(0);
	const [isFocused, setIsFocused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => setPlaceholderIdx((i) => (i + 1) % EXAMPLE_REPOS.length), 3e3);
		return () => clearInterval(id);
	}, []);
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!analyzing && repoUrl.trim()) onAnalyze(repoUrl.trim());
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen text-slate-100 overflow-x-hidden relative selection:bg-emerald-500/30 selection:text-emerald-200",
		style: { background: "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.22 0.04 160), oklch(0.13 0.018 260) 60%)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-0 dot-grid-bg opacity-[0.18] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[-15%] left-[10%] w-[700px] h-[700px] rounded-full bg-emerald-500/[0.07] blur-[140px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[30%] right-[-15%] w-[600px] h-[600px] rounded-full bg-blue-500/[0.05] blur-[120px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-[-10%] left-[30%] w-[500px] h-[500px] rounded-full bg-fuchsia-500/[0.04] blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "relative z-20 max-w-7xl mx-auto h-18 px-6 flex items-center justify-between",
				style: { borderBottom: "1px solid color-mix(in oklab, white 5%, transparent)" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative grid place-items-center w-9 h-9 rounded-xl",
						style: {
							background: "color-mix(in oklab, var(--emerald-neon) 12%, transparent)",
							boxShadow: "0 0 0 1px color-mix(in oklab, var(--emerald-neon) 30%, transparent)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
							size: 18,
							className: "text-emerald-300"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-xl animate-pulse-ring" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-base font-bold tracking-tight font-sans",
							children: ["RepoGraph ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald-300 text-glow-emerald",
								children: "AI"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[9px] text-muted-foreground font-mono uppercase tracking-widest",
							children: "Gemma 4 · Swarm Orchestrator"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono",
							style: {
								background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
								border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)",
								color: "var(--emerald-neon)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }), "Hackathon Live"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onOpenSettings,
							title: "Configure Credentials",
							className: "w-9 h-9 grid place-items-center rounded-lg transition-all duration-200 cursor-pointer",
							style: {
								background: "color-mix(in oklab, white 6%, transparent)",
								border: "1px solid color-mix(in oklab, white 12%, transparent)",
								color: "var(--muted-foreground)"
							},
							onMouseOver: (e) => {
								e.currentTarget.style.background = "color-mix(in oklab, var(--emerald-neon) 8%, transparent)";
								e.currentTarget.style.borderColor = "color-mix(in oklab, var(--emerald-neon) 20%, transparent)";
								e.currentTarget.style.color = "var(--emerald-neon)";
							},
							onMouseOut: (e) => {
								e.currentTarget.style.background = "color-mix(in oklab, white 6%, transparent)";
								e.currentTarget.style.borderColor = "color-mix(in oklab, white 12%, transparent)";
								e.currentTarget.style.color = "var(--muted-foreground)";
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { size: 15 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onLaunchConsole,
							className: "text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200",
							style: {
								background: "color-mix(in oklab, white 6%, transparent)",
								border: "1px solid color-mix(in oklab, white 12%, transparent)"
							},
							onMouseOver: (e) => {
								e.currentTarget.style.background = "color-mix(in oklab, white 10%, transparent)";
							},
							onMouseOut: (e) => {
								e.currentTarget.style.background = "color-mix(in oklab, white 6%, transparent)";
							},
							children: "Launch Console →"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-8 max-w-4xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono text-emerald-300 animate-float-up",
								style: {
									background: "color-mix(in oklab, white 4%, transparent)",
									border: "1px solid color-mix(in oklab, white 10%, transparent)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 11 }), "Powered by Cerebras Cloud · Google DeepMind Gemma 4 31B"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "text-5xl md:text-7xl font-bold tracking-tight font-sans leading-[1.08]",
								style: { animationDelay: "0.1s" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "bg-clip-text text-transparent",
										style: { backgroundImage: "linear-gradient(180deg, white 30%, oklch(0.75 0.01 260) 100%)" },
										children: [
											"Analyze Codebases",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"at"
										]
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-clip-text text-transparent text-glow-emerald",
										style: { backgroundImage: "linear-gradient(135deg, var(--emerald-neon) 0%, oklch(0.80 0.18 200) 100%)" },
										children: "1,850 tok/s"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed",
								children: "A multi-agent AI swarm powered by Gemma 4. Visualize architecture, trace imports, refactor code, and generate interactive diagrams — all in real-time."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-slate-400",
								children: [
									{
										icon: "⚡",
										label: "23× faster than GPU cloud"
									},
									{
										icon: "🤖",
										label: "4 specialized agents"
									},
									{
										icon: "👁",
										label: "Multimodal vision"
									}
								].map(({ icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full",
									style: {
										background: "color-mix(in oklab, white 3%, transparent)",
										border: "1px solid color-mix(in oklab, white 8%, transparent)"
									},
									children: [
										icon,
										" ",
										label
									]
								}, label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
								onSubmit: handleSubmit,
								className: "max-w-2xl mx-auto mt-4 rounded-2xl p-1.5 transition-all duration-300",
								style: {
									background: "color-mix(in oklab, var(--surface-1) 70%, transparent)",
									border: `1px solid ${isFocused ? "color-mix(in oklab, var(--emerald-neon) 45%, transparent)" : "color-mix(in oklab, white 10%, transparent)"}`,
									boxShadow: isFocused ? "0 0 0 3px color-mix(in oklab, var(--emerald-neon) 12%, transparent), 0 20px 60px -20px color-mix(in oklab, var(--emerald-neon) 25%, transparent)" : "0 20px 60px -20px rgba(0,0,0,0.5)",
									backdropFilter: "blur(20px)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1 flex items-center pl-4 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
												size: 17,
												className: "text-slate-400 shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: repoUrl,
												onChange: (e) => setRepoUrl(e.target.value),
												onFocus: () => setIsFocused(true),
												onBlur: () => setIsFocused(false),
												placeholder: repoUrl === "" ? EXAMPLE_REPOS[placeholderIdx] : void 0,
												required: true,
												disabled: analyzing,
												className: "w-full bg-transparent border-0 font-mono text-sm text-foreground focus:outline-none focus:ring-0 placeholder:text-slate-500/70"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:block text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded border border-slate-700/60 whitespace-nowrap mr-1",
												children: "⌘↵"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: analyzing || !repoUrl.trim(),
										className: "h-11 sm:h-auto px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40",
										style: {
											background: "linear-gradient(135deg, var(--emerald-neon) 0%, oklch(0.78 0.18 200) 100%)",
											color: "oklch(0.13 0.018 260)",
											boxShadow: "0 4px 20px -4px color-mix(in oklab, var(--emerald-neon) 50%, transparent)"
										},
										children: analyzing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 15,
											className: "animate-spin"
										}), " Ingesting…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 15 }), " Analyze Swarm"] })
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-5 text-[11px] font-mono text-slate-400 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full ${backendOnline ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-red-500 animate-pulse"}` }),
										"Backend: ",
										backendOnline === null ? "Checking…" : backendOnline ? "Online" : "Offline"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full ${keySet ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-amber-500 animate-pulse"}` }),
										"API Key: ",
										keySet === null ? "—" : keySet ? "Configured" : "Missing"
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-24 max-w-3xl mx-auto rounded-2xl p-8 relative overflow-hidden",
						style: {
							background: "color-mix(in oklab, var(--surface-1) 60%, transparent)",
							border: "1px solid color-mix(in oklab, white 6%, transparent)",
							backdropFilter: "blur(16px)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-0 right-0 px-4 py-1.5 text-[9px] font-mono uppercase tracking-widest text-emerald-300/70 rounded-bl-xl",
								style: {
									background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
									borderLeft: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)",
									borderBottom: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
								},
								children: "Live Benchmark"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold flex items-center gap-2.5 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
									className: "text-emerald-400",
									size: 17
								}), "Real-Time Inference Speed — Gemma 4 31B"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400 mb-6",
								children: "Tokens generated per second on Cerebras CS-3 vs. standard GPU providers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5 font-mono text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-300 font-bold flex items-center gap-1.5",
											children: "⚡ Cerebras Cloud (Gemma 4 31B)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-200 text-sm font-bold tabular-nums",
											children: "1,850 tok/s"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "h-7 rounded-lg overflow-hidden relative",
										style: {
											background: "color-mix(in oklab, var(--emerald-neon) 8%, transparent)",
											border: "1px solid color-mix(in oklab, var(--emerald-neon) 25%, transparent)"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full animate-bar-grow rounded-lg flex items-center",
											style: {
												background: "linear-gradient(90deg, var(--emerald-neon), oklch(0.78 0.18 200))",
												boxShadow: "0 0 20px color-mix(in oklab, var(--emerald-neon) 35%, transparent)",
												width: "100%"
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-bold",
											style: { color: "oklch(0.13 0.018 260)" },
											children: "🏆 Fastest"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Standard GPU Cloud"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400 text-sm tabular-nums",
											children: "~80 tok/s"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "h-7 rounded-lg overflow-hidden relative",
										style: {
											background: "color-mix(in oklab, white 2%, transparent)",
											border: "1px solid color-mix(in oklab, white 6%, transparent)"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full animate-bar-grow-small bg-slate-600 rounded-lg",
											style: { width: "4.3%" }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500",
											children: "23× Slower"
										})]
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-28 space-y-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-block text-[10px] font-mono uppercase tracking-widest text-emerald-300/60 mb-2 px-3 py-1 rounded-full",
								style: { border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" },
								children: "How it works"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl md:text-3xl font-bold tracking-tight",
								children: "From URL to Insight in Seconds"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-6 relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden md:block absolute top-10 left-[16.7%] right-[16.7%] h-px",
								style: { background: "linear-gradient(90deg, color-mix(in oklab, var(--emerald-neon) 30%, transparent), color-mix(in oklab, var(--fuchsia-glow) 30%, transparent))" }
							}), HOW_IT_WORKS.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `relative p-6 rounded-2xl transition-all duration-300 group cursor-default ${step.bg}`,
								style: {
									border: `1px solid ${step.border.replace("border-", "")}`,
									animationDelay: `${i * .1}s`
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-4xl font-black font-mono mb-4 opacity-20 ${step.color}`,
										children: step.num
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-10 h-10 rounded-xl grid place-items-center mb-4 ${step.color}`,
										style: {
											background: "color-mix(in oklab, currentColor 12%, transparent)",
											border: "1px solid color-mix(in oklab, currentColor 25%, transparent)"
										},
										children: step.icon
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-slate-100 mb-2",
										children: step.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-400 leading-relaxed",
										children: step.desc
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 14,
										className: `absolute top-6 right-6 ${step.color} opacity-40 group-hover:opacity-80 transition`
									})
								]
							}, step.num))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-28 space-y-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-block text-[10px] font-mono uppercase tracking-widest text-emerald-300/60 mb-2 px-3 py-1 rounded-full",
									style: { border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)" },
									children: "Agent Swarm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl md:text-3xl font-bold tracking-tight",
									children: "Meet the Swarm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-400 text-sm max-w-lg mx-auto",
									children: "Four specialized Gemma 4 agents collaborate autonomously to index, explore, refactor, and render."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5",
							children: AGENTS.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentCard, { ...agent }, agent.name))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mt-28 pt-16",
						style: { borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-8",
							children: FEATURES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 p-6 rounded-xl transition-all duration-300 group",
								style: {
									background: "color-mix(in oklab, var(--surface-1) 50%, transparent)",
									border: "1px solid color-mix(in oklab, white 5%, transparent)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 font-bold text-sm text-slate-100",
									children: [f.icon, f.title]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-400 leading-relaxed",
									children: f.desc
								})]
							}, f.title))
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 py-12 mt-8",
				style: { borderTop: "1px solid color-mix(in oklab, white 5%, transparent)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid place-items-center w-7 h-7 rounded-lg",
								style: {
									background: "color-mix(in oklab, var(--emerald-neon) 10%, transparent)",
									border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
									size: 13,
									className: "text-emerald-400"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-400 font-semibold",
								children: "RepoGraph AI"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-center text-slate-600",
							children: "Built for Cerebras + Google DeepMind Gemma 4 Hackathon · June 2026"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-1 rounded",
								style: {
									background: "color-mix(in oklab, white 3%, transparent)",
									border: "1px solid color-mix(in oklab, white 8%, transparent)"
								},
								children: "Cerebras CS-3"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-1 rounded",
								style: {
									background: "color-mix(in oklab, white 3%, transparent)",
									border: "1px solid color-mix(in oklab, white 8%, transparent)"
								},
								children: "Gemma 4 31B"
							})]
						})
					]
				})
			})
		]
	});
}
function AgentCard({ icon, name, role, roleColor, borderColor, bgColor, hoverBg, iconBg, chips, desc }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `group p-5 rounded-2xl border ${borderColor} ${bgColor} ${hoverBg} transition-all duration-300 cursor-default space-y-4 relative overflow-hidden`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500",
				style: { background: `radial-gradient(circle, color-mix(in oklab, currentColor 20%, transparent), transparent 70%)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `w-11 h-11 rounded-xl grid place-items-center ${iconBg}`,
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-bold text-slate-100",
					children: name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[10px] font-mono ${roleColor}`,
					children: role
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[12px] text-slate-400 leading-relaxed",
				children: desc
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5 pt-1",
				children: chips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[9px] font-mono px-2 py-0.5 rounded-full ${roleColor} opacity-60 group-hover:opacity-100 transition-opacity duration-300`,
					style: {
						background: "color-mix(in oklab, currentColor 8%, transparent)",
						border: "1px solid color-mix(in oklab, currentColor 20%, transparent)"
					},
					children: chip
				}, chip))
			})
		]
	});
}
function SettingsModal({ settings, onSave, onClose }) {
	const [provider, setProvider] = (0, import_react.useState)(settings.provider);
	const [apiKey, setApiKey] = (0, import_react.useState)(settings.apiKey);
	const [modelId, setModelId] = (0, import_react.useState)(settings.modelId);
	const [showKey, setShowKey] = (0, import_react.useState)(false);
	const handleSubmit = (e) => {
		e.preventDefault();
		onSave({
			provider,
			apiKey: apiKey.trim(),
			modelId: modelId.trim()
		});
		onClose();
	};
	const handleProviderChange = (newProvider) => {
		setProvider(newProvider);
		if (newProvider === "cerebras") setModelId("gemma-4-31b");
		else if (newProvider === "openrouter") setModelId("google/gemma-4-31b-it:free");
		else setModelId("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-[400px] h-[400px] rounded-full pointer-events-none opacity-10 bg-emerald-400 blur-[80px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-2xl p-6 space-y-6 animate-float-up",
			style: {
				background: "var(--surface-1)",
				border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)",
				boxShadow: "0 20px 50px -15px rgba(0,0,0,0.7), 0 0 2px 1px color-mix(in oklab, var(--emerald-neon) 10%, transparent)"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between pb-2 border-b border-hairline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-sm font-bold text-slate-100 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, {
						size: 16,
						className: "text-emerald-400"
					}), "Model Configuration Settings"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "text-muted-foreground hover:text-slate-100 transition p-1 rounded-md hover:bg-slate-800",
					"aria-label": "Close settings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4 text-xs font-mono",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold text-slate-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {
									size: 12,
									className: "text-emerald-400"
								}), "API Provider"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: provider,
								onChange: (e) => handleProviderChange(e.target.value),
								className: "w-full h-9 rounded-lg bg-surface-2 border border-hairline px-3 text-slate-200 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "default",
										children: "Default (Server .env settings)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "cerebras",
										children: "Cerebras Cloud (Fastest inference)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "openrouter",
										children: "OpenRouter (Free model fallback)"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground leading-normal mt-1 flex items-start gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 10,
									className: "shrink-0 text-emerald-400/60 mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Select \"Default\" to run server-configured keys, or select a provider below to input your own credentials." })]
							})
						]
					}),
					provider !== "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 animate-fade-in",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold text-slate-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									size: 12,
									className: "text-emerald-400"
								}), "API Key"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showKey ? "text" : "password",
									value: apiKey,
									onChange: (e) => setApiKey(e.target.value),
									required: true,
									placeholder: provider === "cerebras" ? "csk-..." : "sk-or-v1-...",
									className: "w-full h-9 rounded-lg bg-surface-2 border border-hairline pl-3 pr-9 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowKey(!showKey),
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-200 transition",
									children: showKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground mt-0.5",
								children: [
									"Get keys at",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: provider === "cerebras" ? "https://cloud.cerebras.ai" : "https://openrouter.ai",
										target: "_blank",
										rel: "noreferrer",
										className: "text-blue-400 underline",
										children: provider === "cerebras" ? "cloud.cerebras.ai" : "openrouter.ai"
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 animate-fade-in",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold text-slate-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {
									size: 12,
									className: "text-emerald-400"
								}), "Model ID"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: modelId,
								onChange: (e) => setModelId(e.target.value),
								required: true,
								placeholder: provider === "cerebras" ? "gemma-4-31b" : "google/gemma-4-31b-it:free",
								className: "w-full h-9 rounded-lg bg-surface-2 border border-hairline px-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground",
								children: [
									"Default model for ",
									provider === "cerebras" ? "Cerebras" : "OpenRouter",
									" is prefilled."
								]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2 pt-3 border-t border-hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "px-3.5 py-1.5 rounded-lg border border-hairline text-muted-foreground hover:text-slate-200 transition",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "px-4 py-1.5 rounded-lg font-bold text-slate-900 transition-all duration-200",
							style: {
								background: "var(--emerald-neon)",
								boxShadow: "0 2px 10px rgba(52,211,153,0.3)"
							},
							children: "Save Changes"
						})]
					})
				]
			})]
		})]
	});
}
function extractMermaidBlock(content) {
	const match = content.match(/```mermaid\n([\s\S]*?)```/);
	return match ? match[1].trim() : null;
}
function routeToAgent(text, activeFile, hasImage) {
	const lower = text.toLowerCase();
	if (hasImage && (lower.includes("diagram") || lower.includes("visual") || lower.includes("graph") || !text.trim())) return "visualize";
	if (lower.includes("refactor") || lower.includes("optimi") || lower.includes("clean") || lower.includes("improve")) return "refactor";
	if (lower.includes("diagram") || lower.includes("graph") || lower.includes("visual") || lower.includes("mermaid") || lower.includes("flowchart")) return "visualize";
	if (activeFile || lower.includes("explain") || lower.includes("import") || lower.includes("symbol") || lower.includes("function") || lower.includes("class")) return "explorer";
	return "lead";
}
function RepoGraphApp() {
	const [showApp, setShowApp] = (0, import_react.useState)(false);
	const [analyzed, setAnalyzed] = (0, import_react.useState)(false);
	const [analyzing, setAnalyzing] = (0, import_react.useState)(false);
	const [activeFile, setActiveFile] = (0, import_react.useState)(null);
	const [activeCanvasTab, setActiveCanvasTab] = (0, import_react.useState)("architecture");
	const [tree, setTree] = (0, import_react.useState)([]);
	const [sessionId, setSessionId] = (0, import_react.useState)(null);
	const [backendStatus, setBackendStatus] = (0, import_react.useState)(null);
	const [aiDiagram, setAiDiagram] = (0, import_react.useState)(null);
	const [repoName, setRepoName] = (0, import_react.useState)(null);
	const [settings, setSettings] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("repograph_settings");
			if (saved) return JSON.parse(saved);
		} catch {}
		return {
			provider: "default",
			apiKey: "",
			modelId: ""
		};
	});
	const [showSettings, setShowSettings] = (0, import_react.useState)(false);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [streamingAgent, setStreamingAgent] = (0, import_react.useState)(null);
	const [streamingResponse, setStreamingResponse] = (0, import_react.useState)("");
	const [streamingStats, setStreamingStats] = (0, import_react.useState)(null);
	const cancelStreamRef = (0, import_react.useRef)(null);
	const streamStartRef = (0, import_react.useRef)(0);
	const tokenCountRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		checkHealth().then((status) => {
			setBackendStatus(status);
			if (!status.online) toast.error("Backend offline — start the FastAPI server on :8000", { duration: 8e3 });
			else if (!status.keySet) toast.warning("Add CEREBRAS_API_KEY (or OPENROUTER_API_KEY) to backend/.env to enable AI", { duration: 1e4 });
		});
	}, []);
	const streamFromBackend = (0, import_react.useCallback)((sid, userMessage, agent, file, imageB64) => {
		cancelStreamRef.current?.();
		setStreamingAgent(agent);
		setStreamingResponse("");
		setStreamingStats(null);
		streamStartRef.current = Date.now();
		tokenCountRef.current = 0;
		let accumulated = "";
		cancelStreamRef.current = openStream(sid, userMessage, agent, {
			onToken: (token) => {
				accumulated += token;
				tokenCountRef.current += 1;
				const elapsed = (Date.now() - streamStartRef.current) / 1e3;
				const tps = elapsed > .1 ? tokenCountRef.current / elapsed : 0;
				setStreamingResponse(accumulated);
				setStreamingStats({
					tokens: tokenCountRef.current,
					tps
				});
			},
			onDone: (doneAgent, stats) => {
				if (doneAgent === "visualize") {
					const mermaid = extractMermaidBlock(accumulated);
					if (mermaid) {
						setAiDiagram(mermaid);
						setActiveCanvasTab("ai");
						toast.success("Mermaid diagram rendered on canvas!", { duration: 3e3 });
					}
				}
				setMessages((prev) => [...prev, {
					id: crypto.randomUUID(),
					agent: doneAgent,
					content: accumulated,
					createdAt: Date.now(),
					stats
				}]);
				setStreamingAgent(null);
				setStreamingResponse("");
				setStreamingStats(null);
			},
			onError: (err) => {
				toast.error(err, { duration: 6e3 });
				setStreamingAgent(null);
				setStreamingResponse("");
				setStreamingStats(null);
			}
		}, file, imageB64, settings.provider, settings.apiKey, settings.modelId);
	}, [settings]);
	const handleAnalyze = (0, import_react.useCallback)(async (githubUrl) => {
		if (analyzing) return;
		setAnalyzing(true);
		setMessages([]);
		setStreamingAgent(null);
		setStreamingResponse("");
		setStreamingStats(null);
		setActiveFile(null);
		setTree([]);
		setAiDiagram(null);
		setShowApp(true);
		try {
			const result = await analyzeRepo(githubUrl);
			setSessionId(result.session_id);
			setTree(result.tree);
			setAnalyzed(true);
			setAnalyzing(false);
			setActiveCanvasTab("architecture");
			try {
				const parts = githubUrl.replace(/\.git$/, "").split("/");
				setRepoName(`${parts[parts.length - 2]}/${parts[parts.length - 1]}`);
			} catch {}
			toast.success(`Mapped ${result.summary.repo_name} · ${result.summary.file_count} files`, { duration: 4e3 });
			streamFromBackend(result.session_id, "__welcome__", "lead");
		} catch (err) {
			setAnalyzing(false);
			toast.error(err instanceof Error ? err.message : "Analysis failed", { duration: 8e3 });
		}
	}, [analyzing, streamFromBackend]);
	const handleSend = (0, import_react.useCallback)((text, image) => {
		if (!sessionId) return;
		setMessages((prev) => [...prev, {
			id: crypto.randomUUID(),
			agent: "user",
			content: text,
			createdAt: Date.now(),
			imagePreview: image ?? void 0
		}]);
		const agent = routeToAgent(text, activeFile, Boolean(image));
		window.setTimeout(() => {
			streamFromBackend(sessionId, text, agent, activeFile, image);
		}, 150);
	}, [
		sessionId,
		activeFile,
		streamFromBackend
	]);
	const handleLogoClick = (0, import_react.useCallback)(() => {
		setShowApp(false);
		setRepoName(null);
	}, []);
	if (!showApp) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LandingPage, {
		onAnalyze: handleAnalyze,
		analyzing,
		onLaunchConsole: () => setShowApp(true),
		backendOnline: backendStatus?.online ?? null,
		keySet: backendStatus?.keySet ?? null,
		onOpenSettings: () => setShowSettings(true)
	}), showSettings && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsModal, {
		settings,
		onSave: (s) => {
			setSettings(s);
			localStorage.setItem("repograph_settings", JSON.stringify(s));
			toast.success("API configuration updated!");
		},
		onClose: () => setShowSettings(false)
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-screen w-screen grid grid-rows-[56px_1fr] grid-cols-1 overflow-hidden text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				onAnalyze: handleAnalyze,
				analyzing,
				repoName,
				onNewAnalysis: handleLogoClick,
				onOpenSettings: () => setShowSettings(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[280px_1fr_minmax(360px,460px)] overflow-hidden relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileTree, {
						tree,
						activeFile,
						onSelect: setActiveFile,
						empty: !analyzed
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CanvasPane, {
						tab: activeCanvasTab,
						onTabChange: setActiveCanvasTab,
						ready: analyzed,
						aiDiagram
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatPane, {
						messages,
						streamingAgent,
						streamingResponse,
						streamingStats,
						activeFile,
						onClearActiveFile: () => setActiveFile(null),
						onSend: handleSend,
						ready: analyzed
					}),
					analyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyzeLoading, {})
				]
			}),
			showSettings && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsModal, {
				settings,
				onSave: (s) => {
					setSettings(s);
					localStorage.setItem("repograph_settings", JSON.stringify(s));
					toast.success("API configuration updated!");
				},
				onClose: () => setShowSettings(false)
			}),
			backendStatus?.online === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-md bg-red-900/80 border border-red-500/50 text-red-200 text-xs font-mono backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" }), "backend offline · localhost:8000"]
			}),
			backendStatus?.online && !backendStatus.keySet && settings.provider === "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-md bg-amber-900/80 border border-amber-500/50 text-amber-200 text-xs font-mono backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" }), "CEREBRAS_API_KEY not set · add to backend/.env"]
			})
		]
	});
}
//#endregion
export { RepoGraphApp as component };

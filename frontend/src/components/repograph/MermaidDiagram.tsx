import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

let initialized = false;
function ensureInit() {
  if (initialized) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "loose",
    fontFamily: 'var(--font-mono, "JetBrains Mono Variable"), monospace',
    themeVariables: {
      background: "transparent",
      primaryColor: "#0c2a1f",
      primaryTextColor: "#a7f3d0",
      primaryBorderColor: "#34d399",
      lineColor: "#64748b",
      secondaryColor: "#0b1d2e",
      tertiaryColor: "#1f2937",
      fontSize: "13px",
    },
  });
  initialized = true;
}

export function MermaidDiagram({ source, id }: { source: string; id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    ensureInit();
    let cancelled = false;
    mermaid
      .render(`m-${id}-${Math.random().toString(36).slice(2, 8)}`, source)
      .then(({ svg }) => {
        if (!cancelled) setSvg(svg);
      })
      .catch((err) => {
        console.error("mermaid render", err);
        if (!cancelled) setSvg(`<pre class="text-destructive text-xs p-4">${String(err)}</pre>`);
      });
    return () => {
      cancelled = true;
    };
  }, [source, id]);

  return (
    <div
      ref={ref}
      className="w-full h-full grid place-items-center [&_svg]:max-w-none [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

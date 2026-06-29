import { Brain, Compass, Wrench, Network, User } from "lucide-react";

export type AgentId = "user" | "lead" | "explorer" | "refactor" | "visualize";

export const agentMeta: Record<
  AgentId,
  { name: string; initials: string; bg: string; ring: string; icon: typeof Brain }
> = {
  user: {
    name: "You",
    initials: "U",
    bg: "bg-slate-700",
    ring: "ring-slate-500/40",
    icon: User,
  },
  lead: {
    name: "Lead Agent",
    initials: "LA",
    bg: "bg-emerald-500/15 text-emerald-300",
    ring: "ring-emerald-400/40",
    icon: Brain,
  },
  explorer: {
    name: "Explorer Agent",
    initials: "EA",
    bg: "bg-blue-500/15 text-blue-300",
    ring: "ring-blue-400/40",
    icon: Compass,
  },
  refactor: {
    name: "Refactor Agent",
    initials: "RA",
    bg: "bg-amber-500/15 text-amber-300",
    ring: "ring-amber-400/40",
    icon: Wrench,
  },
  visualize: {
    name: "Visualize Agent",
    initials: "VA",
    bg: "bg-fuchsia-500/15 text-fuchsia-300",
    ring: "ring-fuchsia-400/40",
    icon: Network,
  },
};

export function AgentAvatar({ agent, size = 28 }: { agent: AgentId; size?: number }) {
  const meta = agentMeta[agent];
  const Icon = meta.icon;
  return (
    <div
      className={`flex items-center justify-center rounded-md ring-1 ${meta.bg} ${meta.ring} shrink-0`}
      style={{ width: size, height: size }}
      aria-label={meta.name}
    >
      <Icon size={Math.round(size * 0.55)} strokeWidth={2} />
    </div>
  );
}

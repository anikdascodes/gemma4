# UI/UX Design System

RepoGraph AI utilizes a custom, premium design system built on **Tailwind CSS v4** and **Vanilla CSS**. This document details the layout variables, micro-animations, custom utility classes, and styling rules.

---

## 🎨 Theme Palette (OKLCH)

We use `oklch` color descriptors to maintain visual clarity and contrast in a dark-mode-first environment. Defined inside `frontend/src/styles.css`:

| Token | Description | OKLCH Value |
|---|---|---|
| `--background` | Deep slate-950 base background | `oklch(0.13 0.018 260)` |
| `--surface-1` | Navigation and sidebar default bg | `oklch(0.18 0.018 260)` |
| `--surface-2` | Inputs, sub-panels, active tab bg | `oklch(0.22 0.018 260)` |
| `--surface-3` | Popovers, active indicator chips | `oklch(0.26 0.018 260)` |
| `--hairline` | Border line dividers | `oklch(0.28 0.018 260)` |
| `--emerald-neon` | Lead Agent theme / Primary green | `oklch(0.82 0.22 155)` |
| `--blue-electric` | Explorer Agent theme | `oklch(0.72 0.20 235)` |
| `--amber-accent` | Refactor Agent theme | `oklch(0.82 0.17 75)` |
| `--fuchsia-glow` | Visualize Agent theme | `oklch(0.78 0.22 320)` |

---

## ✨ Custom Utilities (`@utility`)

Extended via Tailwind v4 syntax:

### 1. Agent-Specific Glows
Applied on card components to give a radial depth look:
- `glow-emerald` / `glow-blue` / `glow-amber` / `glow-fuchsia`
- Example implementation:
  ```css
  @utility glow-emerald {
    box-shadow:
      0 0 0 1px color-mix(in oklab, var(--emerald-neon) 40%, transparent),
      0 8px 32px -6px color-mix(in oklab, var(--emerald-neon) 35%, transparent);
  }
  ```

### 2. Glassmorphism Card (`glass-card`)
Adds a frosted-glass blur over background layers:
```css
@utility glass-card {
  background: color-mix(in oklab, var(--surface-1) 80%, transparent);
  backdrop-filter: blur(16px);
  border: 1px solid color-mix(in oklab, white 6%, transparent);
}
```

### 3. Animated Grid Backdrop (`dot-grid-bg`)
Used on the landing page and full-screen loading overlay. Animates a dot pattern infinitely:
```css
.dot-grid-bg {
  background-image: radial-gradient(circle, oklch(0.35 0.02 260) 1px, transparent 1px);
  background-size: 32px 32px;
  animation: dot-grid-move 12s linear infinite;
}
```

---

## 🎬 CSS-Native Animations

All custom animations are compiled at build time for high framerates:

- **`bar-grow`**: Smooth horizontal bar filling animation on landing page latency metrics.
- **`float-up`**: Vertically translates and fades elements in as they mount (used for chat bubbles).
- **`pulse-ring`**: Emits glowing concentric circles around badges (used on "Hackathon Live" indicator).
- **`shimmer`**: Flowing metallic sheen over text or skeleton loading blocks.
- **`agent-appear`**: Pop-in animation with an elastic bounce (used for the agent onboarding sequence during ingest).

---

## 📋 Typography Guidelines

- **Sans-serif:** Inter (`"Inter Variable", ui-sans-serif, system-ui, sans-serif`). Used for headers, cards, titles, and body content.
- **Monospace:** JetBrains Mono (`"JetBrains Mono Variable", ui-monospace, SFMono-Regular, monospace`). Used for codeblocks, tree paths, statistics metrics, and console inputs.

---

## 💡 Rules for Creating New Panels

If a future developer/agent adds features (e.g. Git logs panel, swarm health logs):
1. **Maintain OKLCH colors:** Do not introduce arbitrary absolute colors (`#fff`, `#000`, `red`). Use variables like `var(--surface-1)`, `color-mix(in oklab, var(--emerald-neon) 10%, transparent)`.
2. **Apply transitions:** Ensure hover state changes use `transition-all duration-200`.
3. **Use Agent colors:** If the panel relates to a specific agent, match the theme borders (`agent-border-[agentName]`) and glows.
4. **Follow layouts:** Sidebar panels must use `flex flex-col h-full overflow-hidden`, setting scrolling content containers to `flex-1 overflow-y-auto`.

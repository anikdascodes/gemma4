export const leadWelcomeMarkdown = `**Repository mapped.** I've ingested **27 files** across **4 packages** and built an AST-level symbol graph.

Here's what I'm seeing:

- Entrypoint: \`app/main.py\` → boots a FastAPI app and registers the agent swarm.
- Multi-agent orchestrator in \`app/agents/lead.py\` dispatches to **Explorer / Refactor / Visualize**.
- External calls funneled through \`app/services/\` (GitHub + Cerebras inference).

A quick example of the orchestrator loop I extracted:

\`\`\`python
async def run(query: str) -> AsyncIterator[str]:
    plan = await lead.plan(query)
    async for token in lead.dispatch(plan):
        yield token  # streamed to client
\`\`\`

Ask me to **explain a file**, **suggest a refactor**, or **diagram a subsystem**.`;

export function cannedReply(userPrompt: string, activeFile: string | null): {
  agent: "explorer" | "refactor" | "visualize" | "lead";
  content: string;
} {
  const p = userPrompt.toLowerCase();
  if (p.includes("refactor") || p.includes("optimi")) {
    return {
      agent: "refactor",
      content: `Looking at ${activeFile ? `\`${activeFile}\`` : "the orchestrator"}, I'd extract the dispatch loop into a typed \`AgentRouter\`:

\`\`\`python
class AgentRouter:
    def __init__(self, agents: dict[str, Agent]):
        self._agents = agents

    async def route(self, plan: Plan) -> AsyncIterator[Token]:
        for step in plan.steps:
            async for tok in self._agents[step.agent].run(step):
                yield tok
\`\`\`

This drops the cyclomatic complexity of \`lead.dispatch\` from **9 → 3** and isolates retries.`,
    };
  }
  if (p.includes("diagram") || p.includes("graph") || p.includes("visual")) {
    return {
      agent: "visualize",
      content: `Switch to the **Git Mechanics** tab — I just rendered the content-addressable object graph for \`HEAD\`, walking commits → trees → blobs with their SHA-1 prefixes.`,
    };
  }
  if (activeFile) {
    return {
      agent: "explorer",
      content: `\`${activeFile}\` exports **3 symbols** and imports from \`app.services\`. It's referenced by **${Math.floor(Math.random() * 5) + 2}** other modules. Want me to draw its dependency subgraph?`,
    };
  }
  return {
    agent: "lead",
    content: `Got it. I can drill into any file in the tree, or compare two commits if you'd like to see how the architecture evolved.`,
  };
}

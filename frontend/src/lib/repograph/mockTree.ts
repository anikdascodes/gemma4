export type TreeNode = {
  name: string;
  path: string;
  kind: "dir" | "file";
  dimmed?: boolean;
  language?: "py" | "md" | "toml" | "txt" | "cfg";
  children?: TreeNode[];
};

export const mockTree: TreeNode[] = [
  {
    name: ".git",
    path: ".git",
    kind: "dir",
    dimmed: true,
    children: [
      { name: "HEAD", path: ".git/HEAD", kind: "file", dimmed: true },
      { name: "config", path: ".git/config", kind: "file", dimmed: true },
      { name: "objects", path: ".git/objects", kind: "dir", dimmed: true },
    ],
  },
  {
    name: "app",
    path: "app",
    kind: "dir",
    children: [
      {
        name: "agents",
        path: "app/agents",
        kind: "dir",
        children: [
          { name: "__init__.py", path: "app/agents/__init__.py", kind: "file", language: "py" },
          { name: "lead.py", path: "app/agents/lead.py", kind: "file", language: "py" },
          { name: "explorer.py", path: "app/agents/explorer.py", kind: "file", language: "py" },
          { name: "refactor.py", path: "app/agents/refactor.py", kind: "file", language: "py" },
          { name: "visualize.py", path: "app/agents/visualize.py", kind: "file", language: "py" },
        ],
      },
      {
        name: "services",
        path: "app/services",
        kind: "dir",
        children: [
          { name: "github.py", path: "app/services/github.py", kind: "file", language: "py" },
          { name: "cerebras.py", path: "app/services/cerebras.py", kind: "file", language: "py" },
          { name: "ast_parser.py", path: "app/services/ast_parser.py", kind: "file", language: "py" },
        ],
      },
      {
        name: "utils",
        path: "app/utils",
        kind: "dir",
        children: [
          { name: "graph.py", path: "app/utils/graph.py", kind: "file", language: "py" },
          { name: "tokens.py", path: "app/utils/tokens.py", kind: "file", language: "py" },
        ],
      },
      { name: "__init__.py", path: "app/__init__.py", kind: "file", language: "py" },
      { name: "main.py", path: "app/main.py", kind: "file", language: "py" },
      { name: "config.py", path: "app/config.py", kind: "file", language: "py" },
    ],
  },
  {
    name: "tests",
    path: "tests",
    kind: "dir",
    children: [
      { name: "test_agents.py", path: "tests/test_agents.py", kind: "file", language: "py" },
      { name: "test_services.py", path: "tests/test_services.py", kind: "file", language: "py" },
    ],
  },
  { name: ".gitignore", path: ".gitignore", kind: "file" },
  { name: "pyproject.toml", path: "pyproject.toml", kind: "file", language: "toml" },
  { name: "requirements.txt", path: "requirements.txt", kind: "file", language: "txt" },
  { name: "README.md", path: "README.md", kind: "file", language: "md" },
];

export const architectureDiagram = `flowchart LR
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

export const gitMechanicsDiagram = `flowchart TD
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

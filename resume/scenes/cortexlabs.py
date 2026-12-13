"""CortexLabs — independent AI & data engineering consultancy and product studio.

Running since mid-2023: enterprise client delivery (Sanofi, Adevinta, Permira,
plus focused engagements for Airbus, Loewe, Novartis and Xing) alongside own
live products and agentic tooling.
"""

from resume.scene import Scene, Node, Flow, Beat

scene = Scene(
    id="cortexlabs",
    title="CortexLabs",
    role="Founder & Principal Engineer",
    period="Jun 2023 – Present",
    category="project",
    umbrella=True,
    summary=(
        "Founded my own data & AI consultancy and product studio. Delivered "
        "enterprise engagements across the EU (Sanofi, Adevinta, Permira, and "
        "focused freelance clients) under CortexLabs, and now building live "
        "AI and data products full time — including Bakiano, Vesti, "
        "multi-agent workflows, and MCP tooling."
    ),
    nodes=[
        Node("problems", "Client & product problems", "source", 0.07, 0.5, "ambiguous · end-to-end"),
        Node("enterprise", "Enterprise delivery", "core", 0.37, 0.27, "Sanofi · Adevinta · Permira"),
        Node("studio", "Products & agents", "science", 0.37, 0.73, "Bakiano · Vesti · MCP"),
        Node("systems", "Data & AI spine", "core", 0.67, 0.5, "pipelines · LLMs · evals"),
        Node("production", "Live in production", "sink", 0.93, 0.5, "teams & end users"),
    ],
    flows=[
        Flow("f_ent", "problems", "enterprise"),
        Flow("f_stu", "problems", "studio"),
        Flow("f_ent_sys", "enterprise", "systems", glow=True),
        Flow("f_stu_sys", "studio", "systems", glow=True),
        Flow("f_prod", "systems", "production", glow=True),
    ],
    beats=[
        Beat(
            "One independent studio since 2023",
            "Started CortexLabs in mid-2023 to own data and AI engineering "
            "end to end — from discovery and architecture to production.",
            nodes=["problems"],
        ),
        Beat(
            "Enterprise client delivery",
            "Delivered major migrations, data platforms, and production LLM "
            "agents for Sanofi, Adevinta, Permira, and focused client teams.",
            nodes=["enterprise"],
            flows=["f_ent"],
        ),
        Beat(
            "Own products & agentic tooling",
            "Built independent products on the same engineering spine — "
            "Bakiano's daily market-intelligence platform, Vesti, multi-agent "
            "workflows, and open-source MCP tooling.",
            nodes=["studio"],
            flows=["f_stu"],
        ),
        Beat(
            "Full-time builder mode",
            "After wrapping Permira in July 2026, focusing full time on "
            "shipping live CortexLabs products and dependable AI systems.",
            nodes=["systems", "production"],
            flows=["f_ent_sys", "f_stu_sys", "f_prod"],
        ),
    ],
)

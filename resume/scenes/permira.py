"""Permira / Adevinta (via CortexLabs) — Adobe→GA4 split migration & Snowflake LLM agent.

Mar 2025 – Jul 2026 (16 months continuous across portfolio company Adevinta and
owning PE firm Permira):
1. Adevinta (Fotocasa / Realia): automated migration of every Adobe Analytics
   report and bespoke logic into GA4 during the company split, with zero loss
   of business-critical metrics.
2. Permira: production LLM analytics agent on Snowflake letting non-technical
   stakeholders self-serve audited financial metrics with source-file lineage,
   plus reusable migration tooling across ~300 repositories.
"""

from resume.scene import Scene, Node, Flow, Beat

LEGACY = "#9a8f80"

scene = Scene(
    id="permira",
    title="Permira / Adevinta",
    role="Data / AI Engineer",
    period="Mar 2025 – Jul 2026",
    category="contract",
    via="CortexLabs",
    summary=(
        "Sixteen-month engagement across Permira and its portfolio company "
        "Adevinta. Started by leading technical delivery for Adevinta's housing "
        "vertical split (Fotocasa / Realia), building an automated migration "
        "algorithm from Adobe Analytics to GA4 with zero metric loss. Expanded "
        "into Permira's Snowflake platform, shipping a production LLM analytics "
        "agent that collapsed a 6-role, multi-week request pipeline into a "
        "real-time query grounded in the finance team's source files with full "
        "lineage."
    ),
    nodes=[
        # Phase 1 (top): Adevinta split — Adobe Analytics -> GA4
        Node("adobe", "Adobe Analytics", "source", 0.08, 0.25, "Adevinta · legacy reports", color=LEGACY),
        Node("algo", "Migration algorithm", "core", 0.45, 0.25, "bespoke logic mapped"),
        Node("ga4", "GA4", "sink", 0.88, 0.25, "every report · zero loss"),
        # Phase 2 (bottom): Permira — LLM analytics agent on Snowflake
        Node("user", "Stakeholder", "source", 0.08, 0.75, "plain-English question"),
        Node("agent", "LLM agent", "science", 0.36, 0.75, "natural language → SQL"),
        Node("snowflake", "Snowflake", "core", 0.64, 0.75, "real production tables"),
        Node("answer", "Answer + sources", "sink", 0.92, 0.75, "grounded · full lineage"),
    ],
    flows=[
        Flow("f_adobe", "adobe", "algo", glow=True),
        Flow("f_ga4", "algo", "ga4", glow=True),
        Flow("f_ask", "user", "agent", glow=True),
        Flow("f_query", "agent", "snowflake"),
        Flow("f_answer", "snowflake", "answer", glow=True),
    ],
    beats=[
        Beat(
            "Adevinta split: Adobe to GA4",
            "During Adevinta's split into independent companies, led technical "
            "delivery for the housing vertical (Fotocasa / Realia) to migrate "
            "every Adobe Analytics report into GA4.",
            nodes=["adobe"],
        ),
        Beat(
            "Automated migration, zero metric loss",
            "Paired with report owners to pin down essential metrics and built "
            "an algorithm that migrated every report — bespoke logic included — "
            "end to end with zero data loss.",
            nodes=["algo", "ga4"],
            flows=["f_adobe", "f_ga4"],
        ),
        Beat(
            "Expanding to Permira: six roles, weeks of waiting",
            "Moved up to owning PE firm Permira, where a single financial "
            "metric used to run a 6-role, multi-week pipeline: analyst → scrum "
            "→ engineering → product → QA → production.",
            nodes=["user"],
        ),
        Beat(
            "Just ask in plain English",
            "Built an LLM agent that takes natural-language questions — e.g. "
            "'what was Adevinta's EBITDA in 2025?' — with no SQL and no ticket.",
            nodes=["agent"],
            flows=["f_ask"],
        ),
        Beat(
            "Query real production tables",
            "The agent queries live production tables in Snowflake — not a "
            "sample, not a static cache.",
            nodes=["snowflake"],
            flows=["f_query"],
        ),
        Beat(
            "Grounded with full source lineage",
            "Shipped v2 grounding every answer in the finance team's real "
            "source files with full lineage and attribution — turning a demo "
            "into a production-trusted system.",
            nodes=["answer"],
            flows=["f_answer"],
        ),
    ],
)

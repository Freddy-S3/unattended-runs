---
title: "Design reusable skills for coding agents"
description: "Keep shared rules in a core prompt and load focused runbooks for recurring tasks."
pubDate: 2026-07-28
tags: ["harness-engineering", "harness-design", "skills", "agentic-workflows"]
draft: false
---

A skill is a reusable set of instructions for a recurring task. In my coding harness, a short set of shared instructions routes tasks to the relevant skills.

## Decide where a rule belongs

| Scope | Where to put it | Example |
| --- | --- | --- |
| Applies to every task | Core instructions | State which actions always require approval. |
| Recurs in a specific workflow | Named skill | Describe how to review a pull request. |
| Applies to the current request | Task instructions | Keep one function signature intact during a refactor. |

## Write and check the skill

1. Give it a name and a trigger that distinguish it from similar skills.
2. State the inputs, decision criteria, steps, and evidence of completion. Define repository terms the agent needs to know.
3. Reference other skills where responsibilities overlap. A PR review skill can call a test skill and use its results.
4. Try a request that should match and a similar request that should route elsewhere. Inspect which instructions loaded before changing the workflow.

Each skill should address a decision the agent encounters repeatedly. Keep the trigger and the workflow easy to inspect separately.

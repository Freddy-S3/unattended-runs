---
title: "Choose an operating mode for coding agents"
description: "Use ownership, reversibility, and impact to choose the right level of autonomy and review."
pubDate: 2026-08-06
tags: ["harness-engineering", "operating-modes", "harness-design", "agentic-workflows"]
draft: false
---

Choose the agent's operating mode before it starts. Base it on who could be affected, how easy the change is to undo, and who needs to approve it.

| Mode | When to use it | How the agent works |
| --- | --- | --- |
| Personal | Work you own that is easy to undo, such as a prototype on a branch | Implement directly, run checks that cover the change, and report the result. |
| Delivery | Shared or ticketed work, production impact, or changes with costly recovery | Agree on scope and the verification plan. Review the diff and check results before delivery. |

## Apply the mode

1. Identify who uses the affected code or output and what could happen if it fails.
2. Decide what the agent can change, which checks it must run, and who approves delivery.
3. Keep the mode for related work. Reassess if the scope or impact changes.

For example, a copy change on a private prototype branch can proceed directly. A change to a shared API needs a compatibility check, a review checkpoint, and an agreed release path. Select the mode again for the next unrelated task.

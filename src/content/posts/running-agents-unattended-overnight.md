---
title: "Run coding agents unattended with recoverable changes"
description: "Use branch isolation, commit checkpoints, and clear stop conditions for unattended coding work."
pubDate: 2026-08-02
tags: ["harness-engineering", "unattended-agents", "git-workflow", "safety"]
draft: false
---

Assign unattended agents work whose results you can inspect and reverse. Use a dedicated branch and define the stopping conditions before the run starts.

## Before the run

- Specify the task, allowed files or systems, and the checks that determine completion.
- Keep merges, production deploys, financial transactions, credential entry, permanent deletion, and security setting changes outside the run's scope.
- Tell the agent to record a blocker and stop when it needs a decision beyond that scope.

## During the run

- Save coherent changes as commits on the working branch. Keep a note of checks run and failures encountered.
- Preserve the history. Avoid force pushes and destructive resets. Use a new commit to correct an earlier one.
- End with the branch, remaining work, and the exact check or decision needed to resume.

## Review the result

Compare the branch with its base and inspect the checks before merging. If a change should be dropped, leave it unmerged or recover only the useful commits. Git recovery covers committed source changes. External actions need separate controls before the agent can perform them.

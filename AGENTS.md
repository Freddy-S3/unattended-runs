## Harness rules - read this first

This repository is operated by agents under a shared harness. The authoritative operating
rules are not in this file and are deliberately not copied into it:

    $HOME/Repo/agent-agnostic-harness/instructions/AGENTS.md

Open that file and read it before your first write in this repository. It carries the rules
that cannot be inferred from the code here: working-tree claims, queue compare-and-swap,
the write-ahead ledger, worktree isolation, the branch check that runs before the first read
rather than the first write, and how findings are persisted so they reach a dashboard rather
than only a chat transcript.

It is a pointer and not an include, because no include exists. Codex resolves `AGENTS.md`
per directory tree, from the working directory up to the repository root, and has no import
directive - so the file named above will not be in your context until you open it. Claude
Code sessions do receive it through `~/.claude/CLAUDE.md`, which imports it live; read it
here anyway rather than assuming your host did.

A copy would have been easier and is the thing to avoid. A snapshot of those rules goes
stale silently, and this file has no way to tell you that it has.

Before your first write in this working tree:

    pwsh -NoProfile -File $HOME/Repo/agent-agnostic-harness/tools/claim.ps1 \
      acquire -Tree <this tree> -Session $HARNESS_SESSION

Exit code 3 means a peer holds it: create your own worktree off the default branch and
claim that instead. A `pre-commit` hook enforces this, so an unclaimed agent commit in this
tree is refused rather than merely discouraged.

Everything below is specific to this repository. It adds to the rules above and does not
replace them.

## Repository specifics

### Editorial standard for articles

- Write concise, objective references that a reader can use for study or share in an interview. State the answer or method in the opening paragraph.
- Use headings, steps, examples, or comparison tables when they help the reader apply the material. Include decision criteria, tradeoffs, and checks where relevant.
- Keep personal details when they explain a real choice or result. Distinguish firsthand observations from general recommendations and label illustrative examples. Verify technical claims against primary sources when possible. Avoid unsupported results, credentials, and generalizations.
- Cut scene setting, repeated conclusions, rhetorical questions, hype, and filler. Read the draft once just for sentences that can be removed.
- Keep established article URLs stable when revising titles or copy.

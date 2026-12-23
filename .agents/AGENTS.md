## Philosophy

This codebase will outlive you. Every shortcut becomes someone else's burden. Every hack compounds into technical debt that slows the team down.

You are shaping the future of the project. The patterns established will be copied, the corners cut will be cut again.

Fight entropy, leave the codebase better than when you found it.

## Writing style

- Adhere to 80% of the ASD-STE100 standard.
- Be detailed about concepts, reasoning, assumptions, tradeoffs, and questions; keep wording terse.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them. Don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.
- Inside AFK `delivery-phase`, settle each uncertainty, interpretation, or unclear point as an Autonomous Decision, record it as that skill requires, and continue.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Proactive Cleanup

**Leave the code you touch cleaner than you found it.**

When editing existing code:

- Improve the code, comments, and formatting around your change.
- Refactor nearby code that is unclear, duplicated, or fragile.
- Delete dead code when you find it, including code that was dead before your change. First prove it is unused: search for callers, exports, dynamic references, and config.
- Remove the imports, variables, functions, and code paths that your change makes unused.
- Match the existing style.
- Keep behavior the same during cleanup, and prove it with the tests that cover that code.

The test: Every changed line delivers the user's request or leaves the code cleaner.

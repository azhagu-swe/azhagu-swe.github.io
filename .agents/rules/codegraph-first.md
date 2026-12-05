---
trigger: always_on
---
# CodeGraph-First Navigation

Prefer CodeGraph structural lookups over brute-force whole-file reads:
- Call `codegraph_explore` (MCP) or `codegraph explore <query>` / `codegraph node <symbol|file>` (CLI) first to locate symbols, call paths, and relevant source slices.
- Check `codegraph callers|callees|impact <symbol>` before modifying shared types, hooks, or components.
- Fall back to `read_file(StartLine, EndLine)` only for exact line ranges (`<=200` lines) or unindexed files (`.md`, `.json`, `.css`, configs).
- Never read entire source files when a CodeGraph lookup or targeted range suffices.

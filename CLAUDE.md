# Claude Code project entrypoint

Before editing the site, **read [docs/SHARED_DECISIONS.md](docs/SHARED_DECISIONS.md)** for the current owner-confirmed decisions, design-lead approvals, implementation status and known blockers. This file is the shared coordination record for Claude Code and ChatGPT.

Also read the latest relevant sources:

- [Owner correction and December event](docs/owner-update-2026-12-10.md)
- [Launch readiness](docs/launch-readiness.md)
- [Open items](docs/open-items.md)
- [Implementation history](docs/design-handoff/interior-implementation.md)

**Coordination rules**

- Update `docs/SHARED_DECISIONS.md` in the same commit as material owner/design decisions or implementation-status changes; include the date, source and relevant commit or Figma node IDs. Remove resolved blockers from `docs/open-items.md` and update launch-readiness as needed.
- The latest owner correction establishes **It's True Entertainment**, singular, for active public copy. Preserve original historical materials and URLs unchanged.
- Do not confuse design-lead selection, implemented code and final owner publication approval.
- Preserve shared Figma source components, withdrawn-photo guardrails and the current static GitHub Pages staging deployment.
- Never claim a build/CI or deployment passed until the actual run completes successfully.

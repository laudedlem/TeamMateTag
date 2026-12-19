# TeamMateTag working instructions

Read `CLAUDE.md` (especially the quick handoff) before changing the project.
For offline UI work, also read `OFFLINE-LAPTOP.md` and
`OFFLINE-DESIGN-HANDOFF.md`. The latter captures the owner's design decisions
and newest playtest feedback; do not ask them to repeat the prior chats.

- Keep offline redesign changes on `offline-ui`. At the start of a session,
  check the branch and status and fast-forward from its upstream if the
  worktree is clean. Finish verified offline changes by committing intended
  files and pushing `offline-ui` so the other computer can resume.
- Do not merge or push `main`, deploy, use live Supabase, or change billing
  as part of offline work. Production rollout requires explicit approval.
- Use `Start-Offline.cmd` for local playtests and provide the local URL.
- Raw/source data stays local; only the compact runtime is used for gameplay.
  The desktop owns automatic daily publishing. The laptop is a preview host.
- Update the handoff with meaningful behavior/design changes.

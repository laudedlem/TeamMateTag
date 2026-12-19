# TeamMateTag on a second Windows computer

Use the `offline-ui` Git branch on both computers until the redesign is
approved. It cannot trigger a Vercel deployment; `main` is still production.

## First setup

1. Extract the complete laptop ZIP into a local folder such as
   `C:\Users\YOURNAME\TeamMateTag` (not a OneDrive-synced folder).
2. Double-click `Start-Offline.cmd`. The first launch installs Git or Python
   if needed, then creates a virtual environment and installs dependencies.
   Internet access is needed for that first setup, but not for gameplay.
3. Open http://127.0.0.1:5063/baseball if the browser does not open automatically.
4. In Codex, open the extracted TeamMateTag folder as a project. Ask it to read
   `CLAUDE.md`, `OFFLINE-DESIGN-HANDOFF.md` and this file before continuing.

The package includes the exact code checkpoint, Git history for the working
branch, the selected compact SQLite runtime, local headshot assets and the
baseball card stat sources. It contains no production credentials, active live
database connection or scheduled publisher. It represents the desktop's
snapshot as of transfer; it does not fetch new games automatically.

## Switching computers

At the start of a coding session, ask Codex to check `git status` and pull
`origin/offline-ui` using `git pull --ff-only` on the offline-ui branch.
After editing, ask it to test, commit the intended files and push **offline-ui
only**. Git may ask you to sign into GitHub the first time on the laptop.
Do not push main or merge the branch until the owner explicitly approves
deployment. If both computers have commits, resolve conflicts without
discarding either computer's changes.

The raw archives and daily publishing task stay on the desktop. The laptop
data is a read-only playtest snapshot, not the canonical ETL source. If you
create new raw data, images or local-only assets while travelling, arrange a
separate transfer back before deployment. Do not commit `raw/`, SQLite
databases, .env files or transfer ZIPs. To refresh the laptop's data later,
export a new snapshot from the desktop; never replace the desktop's newer
database with an older laptop copy.

Before release, integrate the branch on the desktop, catch up the current
data, validate production paths, finish any UI-only feature flag changes, and
bump the deployed version. Do not install the daily sync task on the laptop.

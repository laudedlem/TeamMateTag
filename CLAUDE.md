# TeamMateTag project handoff

Update this file whenever product behavior, deployment, data, or active work
changes. It is the concise source of truth for another coding assistant.

## TMT5 quick handoff

This is the recommended starting context for a new TeamMateTag chat. Read this
section first, then use the detailed dated log below only when a specific older
decision needs context.

### Active offline preview

- The active redesign is checkpointed on the shared `offline-ui` branch.
  Follow `OFFLINE-LAPTOP.md` when moving between computers. Run the offline
  launcher on either computer, keep production on `main`, and push verified
  offline changes to the shared branch. Only the desktop has the raw archives
  and daily publishing task; the laptop receives a compact playtest snapshot.

- The baseball trading-card design is being playtested locally at
  `http://127.0.0.1:5063/baseball?mode=bp`. The deck takes the place of the
  lineup rail. Card sections have black
  borders and the portrait area expands for more than six honors.
  Only the top card is shown until Expand Deck is opened. Baseball teammate
  years occupy the first tiles of a flexible Teams row, with each linked club
  marked with a highlighter swash over the club, seasons, and teammate name.
  The outer rim and outlined nameplate reflect the
  highest strike on that turn. Offline baseball desktop play scales the three columns
  together with viewport height up to 120% (card51 CSS), with the live strike tracker on the left
  and the turn/game-over controls on the right. The top card uses most of the
  desktop height with the full-card-width green Expand Deck control and white
  lettering fixed below it. Collapse Deck is translucent while covering older cards.
  The leadoff
  card reserves the same deck space. The strike tracker and game controls
  use scorecard styling with a pitch clock beside the prompt. The desktop
  strike ledger starts with full-width entries and compacts to two when needed.
  Its collapsible sections share space,
  prioritizing a fully visible Strikeouts list. Stat rows tighten as the
  team list wraps.
  Team-seasons sit below the portrait on the same team-color field. Tiles
  use balanced rows, with linked clubs first. The Career Record divider
  matches the outer rim's color and thickness, between two black section borders.
  Season Record
  ends with bWAR and uses batter SO or pitcher SHO if fWAR is missing.
  Refresh the compact local fWAR highs with
  `python scripts/fetch_baseball_fwar.py 2026 --season-bests`. The lineup-card
  search panel uses an unlabeled segmented clock with hundredths. Search and
  game over look like framed coaching boards, with a printed diamond on the
  empty replay. Strike headings use larger Feltful lettering in dark red,
  burnt orange, and golden amber to match their brighter borders. The
  font notice is bundled; player-card typography is separate.
  Open strike sections and search headings share a light-blue dashed rule. Rejected
  baseball plays show a short scorecard note with grouped seasons highlighted
  in strikeout red. Final and retry notes have brush underlines.
  The board and strike text use a heavier stroke. Player autocomplete is
  stacked name above years, with all results visible without an inner scrollbar.
  Cleveland uses the Guardians name and mark in
  the preview, including historical stints; teammate data is unchanged.
  Mobile stays
  stacked. Division Rivalry and Playoffs share the Manager Mode whiteboard,
  strike ledger, deck, and whiteboard queues. In baseball Playoffs the
  powerup and win-condition boards collapse independently below search.
  The online clock enables guesses on the first poll reporting the end of
  the opening countdown, even when the turn did not change. Baseball Film
  Review shows the active pair on the left and the archive, diamond, and
  entry board on the right. The latest solved pair and its team-season are
  shown below the cards, without exposing the current answer on the cards.
  The top card keeps its dimensions when toggling the deck, and older
  cards share its desktop typography and artwork sizing.
  Keep these UI changes offline until the owner approves a live rollout.
- The 2026 MLB offline catch-up matches all 2,429 completed regular-season
  games. Local card honors use the official MLB award cache under
  `raw/baseball_card_sources/`. The nightly MLB builder now requires the
  career identity catalog and verifies complete game coverage before publish.
  The live database check found no duplicate searchable MLBAM IDs; obsolete
  player rows are still present, and the new award data has not been published.
- MLB imports keep the historical franchise key separate from the team code.
  The card groups seasons by the displayed club, so old franchise-ID drift
  cannot split one continuous Cubs stint into separate rows.

### Daily sports sync

- `scripts/run_daily_sports_sync.ps1 -Install` registers the Windows task
  **TeamMateTag Daily Sports Sync**, at 04:15 Central or one minute after the
  current Windows account signs in. It can catch up after sleep/missed time.
  The account must be signed in and the PC must have network access.
- `python scripts/sync_sports_daily.py` collects and builds offline only;
  `--publish` stages and pushes verified compact snapshots. It reads the
  existing `TEAMMATETAG_TARGET_DATABASE_URL` without putting it on the command
  line. The task writes under `raw/daily_sync/`; none of that is committed.
- It checks through yesterday (Central time), catches gaps since the previous
  run, rescans recent dates and audits the full season weekly. The preview
  retains past seasons when a new one starts. Unchanged snapshots are skipped.
  Live publishing is sequential, with a 20-minute
  quiet period after each attempted sport; a shared transaction lock and the
  350 MiB database guard also apply to manual recovery workflows. Windows
  retries failures up to twice. NFL waits for two-sided snap coverage for
  each completed contest rather than replacing a week from partial data.
- Local playtest reads a versioned, verified SQLite snapshot selected by a
  small manifest, so existing Windows database handles do not block updates.
  Awards are collected independently of game nights and contain honor facts,
  not exhibition teams or appearances. Ambiguous identities are skipped and
  logged rather than guessed.
- GitHub sport update workflows remain manual recovery only; their old cron
  triggers are removed so the jobs do not race the persistent host.

### Current production state

- Production is `https://teammatetag.com`; Vercel deployment alias is
  `https://teammatetag.vercel.app`.
- Repo is `https://github.com/laudedlem/TeamMateTag`; local folder is
  `C:\Users\laude\Desktop\base2nerdle`; production branch is `main`.
- Data-only deployment version is `0.6.45`. A normal Playoffs teammate play still
  uses its real team-season strikes after activating a Powerup. A qualified
  non-teammate sharing a franchise is an escape: no strike or Win Condition
  progress, and the chain shows the franchises and qualification. NBA/NHL and NFL refresh
  career stats by applying changes to the published season totals.
  Verify the production footer after each deployment.
- Stack is Flask + vanilla JavaScript on Vercel, Supabase Postgres, Supabase
  Storage, Supabase Auth, and a server-side session cookie.
- The user playtests on the live site, not local. When deploying code changes,
  commit and push to `main`, then verify the live page shows the new version.
- Do not print or commit `.env`, Supabase passwords, Vercel tokens, or service
  role keys. `.env.example` documents required variables.

### Replacement Supabase production state, 2026-09-19

- Production uses `TeamMateTag Runtime` (`olqfbeqxwtxbcjqvyivu`).
  The owner deleted the retired Supabase project in December 2026.
- Its runtime graph uses one packed exact-adjacency row per player instead of
  the former indexed reverse proof matrix. It is about `191 MB`, below the
  `350 MiB` hard publisher ceiling. Raw boxscores and
  player-game data remain local only.
- Staging validation passed for all four sports: Manager Mode, Film Review
  (including both Football units), Division Rivalry, Playoffs, private games,
  queue-to-bot fallback, and friends requests/challenges. Synthetic test
  accounts, games, results, and usage counters were removed afterward.
- `scripts/runtime_database_guard.py` is called by every MLB/NFL/NBA/NHL
  compact live updater. An update that would exceed the ceiling fails before
  its transaction commits. `scripts/upload_file_storage_to_supabase.py` also
  uses a bounded upload queue rather than creating thousands of futures.
- Data API is intentionally disabled because the Flask app uses direct pooled
  Postgres connections. `db/postgrest_disabled_data_api_workaround.sql` gives
  PostgREST an empty schema to stop its disabled-API placeholder-schema error.
- Vercel and the compact publisher use the replacement project. Raw game
  inputs, including NFL snap counts and counting stats, stay in ignored
  `raw/`. Supabase receives season rollups and packed proofs. Check the first
  scheduled Windows run separately from manual catch-up and rollback tests.

### Product shape

- Main sports: Baseball, Basketball, Football, Hockey.
- Main modes:
  - Manager Mode: solo timed teammate chain.
  - Film Review: daily puzzle where users guess the team and season linking
    adjacent players.
  - Division Rivalry: multiplayer shared chain.
  - Playoffs: multiplayer shared chain with Powerups and Win Conditions.
- The user cares a lot about visual polish, compact mobile-friendly layouts,
  capitalization consistency, player-card clarity, and fast live-site loading.
- The app should feel like a usable game first, not a landing page. Root home
  and mode hubs should stay colorful and direct.

### Non-negotiable data policy

- Production Supabase must stay compact. Full raw boxscores, player-game rows,
  snap data, source downloads, and large working files stay local under `raw/`.
- New data must be fetched locally, refined into compact runtime artifacts, and
  only then uploaded to Supabase.
- Supabase Postgres should hold compact query-critical gameplay data:
  players, teams, appearances/stints, compact teammate team-season proofs,
  search/card rollups, coverage flags, headshot status/object paths, mutable
  game/profile/friend/leaderboard state, and small derived qualifiers where
  query speed needs them.
- For Playoffs, season `0` stores historical peaks and live season rows hold
  the current scoring totals. Never sum historical peaks into career totals.
  The Vercel headshot mirror is built with `scripts/build_headshot_mirror.py`
  from reviewed offline WebPs. Rebuild and deploy the mirror after reviewing
  portraits for newly added players.
- Supabase Storage should hold optimized static/file payloads:
  headshot WebPs, static Film Review puzzle mirrors, manifests, and other
  small runtime JSON/gzip artifacts.
- Do not recreate old direct-to-Supabase importers, emergency purge scripts,
  raw-data upload paths, or redundant proof tables. Cleanup should delete
  replaced obsolete scripts/data, not merely add more guards around them.
- Runtime schema migrations are skipped during ordinary gameplay. Set
  `TEAMMATETAG_AUTO_MIGRATE=1` only for an intentional migration run, then
  remove it again.
- All-Star/exhibition teams must never appear in player cards, searches,
  team-season answers, or gameplay-facing team tables. Honors counts such as
  NBA All-Star, NHL All-Star, or NFL Pro Bowl selections may be preserved as
  compact traits for Powerups/Win Conditions, but team names like `Young Stars`,
  `Team LeBron`, `Rising Stars`, `World`, `USA`, or league All-Star teams must
  stay out of Supabase runtime catalogs and compact rebuild outputs.

### Current data/runtime facts

- Supabase database size after dropping the oversized reverse proof indexes:
  about `420 MB`.
- Local compact teammate rows:
  - Baseball: `833,431`
  - Basketball: `106,107`
  - Hockey: `399,622`
  - Football: `1,550,846`
- Headshot coverage:
  - Baseball: `7,389/7,389` verified.
  - Basketball: `2,468/2,468` verified for active runtime players. The local
    canonical registry may retain extra offline photo metadata such as players
    removed from runtime because they only had exhibition appearances.
  - Hockey: `4,509/4,509` verified for active runtime players. The local
    canonical registry may retain extra offline photo metadata such as players
    removed from runtime because they only had roster-only/unplayed appearances.
  - Football: `8,642/11,775` verified overall, `3,951/4,692` verified among
    players with 50+ games. The `3,133` unresolved Football players are listed
    in file-storage missing manifests and should be excluded from photo-required
    starters and Film Review puzzles.
- Optimized file-storage headshots are mirrored locally under
  `raw/file_storage/player-headshots/` and in Supabase Storage:
  Baseball about `20.1 MB`, Basketball `13.3 MB`, Hockey `32.7 MB`,
  Football `38.3 MB`.
- Active local audit command: `python -u scripts\audit_runtime_data_hygiene.py`.
  It should pass before deploying data-related work.

### Recent deployed work

- `0.4.20`: visible version bumps resumed after the compact Supabase recovery.
  Manager hub starter overlap/crowding began getting cleaned up, Film Review
  hub labels got more room, and the MLB live updater was adapted to the compact
  Supabase proof schema.
- `0.4.21`-`0.4.23`: Manager hub sport tiles were iterated after Basketball
  overlapped the starter card. The final preferred direction restored the old
  side-by-side tile layout and simply moved Basketball/Football starter content
  toward the right-side icon space, while Baseball/Hockey remain more centered.
- `0.4.24`: major offline-only compact runtime build. The local artifact
  `raw/runtime_compact/teammatetag_runtime_minimal.sqlite` was created to hold
  only essential runtime data: players, teams, card/search rollups,
  player-team-season stints, headshots, position/trait helpers, coverage, and
  compact teammate team-season proofs. No raw boxscore/game/snap rows should be
  copied into this artifact or Supabase.
- `0.4.25`: built the local-first compact MLB 2026 live updater. It fetches
  completed MLB games locally, stores raw/source rows under
  `raw/mlb_live_runtime/`, derives compact appearances/stints/stats/proofs, and
  uploads only compact runtime rows. It verified current-player links such as
  Tarik Skubal to Shohei Ohtani/Mookie Betts/Freddie Freeman.
- `0.4.26`: tightened the local-first data contract. Legacy direct MLB live
  updater paths were made to refuse production writes, 2026 Baseball Playoffs
  traits/powerup qualifications were moved into the local compact build, and
  `scripts/audit_runtime_data_hygiene.py` became the guardrail for compact data,
  local source rows, workflows, and empty staging tables.
- `0.4.27`: added matching local-first compact live updaters for upcoming NBA,
  NHL, and NFL seasons. Basketball/Hockey use
  `scripts/update_cross_sport_compact_live.py`; Football uses
  `scripts/update_nfl_compact_live.py` from nflverse snap counts. The scheduled
  GitHub workflows now call compact updaters with upload/prune flags instead of
  legacy direct writers. Offseason no-op behavior is expected.
- `0.4.28`: added Baseball pitcher-only teammate exceptions to the compact
  matrix. Strict same-game proof remains the default, but pitcher pairs on the
  same team-season are valid even without shared-game proof because starting
  pitchers can be true teammates without appearing in the same game. Verified
  Kershaw/Greinke.
- `0.4.29`: cleaned live-data script architecture. Source fetching/date/parsing
  helpers moved into neutral clients like `scripts/live_mlb_client.py` and
  `scripts/live_nhl_client.py`, and compact updaters import those instead of
  legacy direct writers. Obsolete direct-to-Supabase live scripts and old
  playoff loaders were deleted; the audit verifies they stay deleted.
- `0.4.30`: repo/data bloat cleanup. Removed large/generated tracked review
  artifacts, emergency Supabase purge/trim scripts, and SQL helpers that are no
  longer part of the active compact loadout. The top-level deployment policy now
  explicitly says production is runtime-only and raw data stays local.
- `0.5.00`: replaced the bloated Supabase runtime with compact locally refined
  data and uploaded optimized file-storage headshots/static artifacts.
- `0.5.01`: rebuilt Film Review puzzles to be easier: more recent/popular
  players, wider candidate pools, 1-3 or later 1-4 acceptable links.
- `0.5.02`: made cross-sport Film Review archives fast by trusting complete
  static puzzle payloads instead of regenerating validation-heavy payloads.
- `0.5.03`: improved Film Review headshot load priority.
- `0.5.04`: fixed Corey Ivy/generic NFL silhouette issue by requiring canonical
  verified headshots for Football Film Review payloads.
- `0.5.05`: rebuilt Film Review archive/today rows through `2026-08-30` with
  player-repeat caps. Baseball, Basketball, and Hockey have no repeated players
  across that rebuilt range. Football allows controlled repeats only for
  notable long-career/stat-qualified players and bans missing-headshot players.
- `0.5.06`: extended eager headshot preloading to Manager Mode, Division
  Rivalry, Playoffs, and Manager hub starters. Also fixed cross-year card
  labels for traded players so overlapping stints do not display confusingly.
  Verified example: Connor Murphy displays `Chicago Blackhawks 2017-2025` and
  `Edmonton Oilers 2026`, while the underlying `2025-26` season remains intact
  for gameplay.
- Post-`0.5.06` data cleanup: removed Basketball exhibition team-seasons from
  local source, compact runtime, and Supabase after Jalen Brunson showed
  `Young Stars 2024` on his card. Supabase removed 37 exhibition appearances
  across 13 Basketball team-seasons (`Young Stars`, `Team LeBron`, `Team
  Giannis`, `Team Durant`, `Team Stephen`, `Team Melo`, `Team Vince`, `Team
  T-Mac`, `Team Austin`). Jalen Brunson production appearances now show only
  Mavericks/Knicks rows, and live Basketball autocomplete returns Jalen with
  the restored compact-runtime `575` career games. The hygiene audit now fails
  if local compact runtime or Supabase contains All-Star/exhibition team names
  in gameplay-facing team tables or search rows without franchise appearances.
- `0.5.07`: added transient guest bots for normal Division Rivalry and
  Playoffs queues across Baseball, Basketball, Hockey, and Football. If a queue
  waits about `10`-`15` seconds without a human opponent, status polling creates
  a temporary guest opponent, hides bot identity behind normal guest naming,
  and plays legal teammate moves from compact runtime proof data. Bot-owned ELO,
  result, usage, and
  leaderboard rows are skipped; human results against a bot save with no stored
  bot opponent UUID. Private challenge-code games still only match humans.
- `0.5.08`: made bots more complete opponents. Bot rematch requests are accepted
  immediately. In Playoffs, bots spend available powerups during their turns
  while still obeying normal one-use/one-per-turn rules. Bot move selection now
  gives Playoffs win-condition hits priority, takes an immediately winning
  condition most of the time, and keeps a small miss chance plus the existing
  occasional obscure pull so bot behavior is relevance-weighted but not
  deterministic.
- `0.5.09`: changed bot rematch lifecycle so the same temporary guest account
  and guest name persist through rematches against the same human. Result saving
  no longer deletes the bot guest; active-game leave and postgame exit are the
  cleanup points. Cleanup skips deletion if that bot is already referenced by an
  unfinished rematch game.
- `0.5.10`: rebuilt the compact runtime so Basketball and Hockey seasons with
  local game-level appearance proof replace the old roster-derived catalog rows
  instead of merging around them. This removes traded-but-not-yet-played and
  roster-only card/search stints, such as Brady Tkachuk incorrectly showing a
  Florida Panthers 2025-26/2026 row. The rebuild prunes runtime players left
  without game-backed franchise appearances while keeping extra raw/proof data
  local only. The hygiene audit now enforces that Basketball and Hockey compact
  player-team-seasons in proof-covered years exist in the local game appearance
  DBs and that their `games_total` values match those proofs.
- `0.5.11`: fixed cross-year player-card stint ranges to display full calendar
  years consistently across Basketball, Hockey, and Football. Card timelines
  now show a player who appeared in stored season `2025` as having played
  through `2026` on that team, while gameplay/team-season answer labels still
  use league-season format such as `2025-26`.
- `0.5.12`: refined cross-year player-card stint labels to use actual
  first/last game dates when compact stints have them. Basketball and Hockey
  compact rebuilds now carry date-backed player-team stints from local
  game-level appearance proof DBs, so a team stint ending before January 1
  displays with the season-start calendar year, while a stint with spring games
  displays through the following year. Gameplay season keys and `2025-26`
  answer labels remain unchanged.
- `0.5.13`: fixed Playoffs rematches so explicit Win Condition selections
  persist into rematches, while players who selected Random still receive a
  fresh random condition. Rematches now alternate who starts. Cross-sport bot
  turns search a deeper legal candidate pool early so bots are less likely to
  die on very short lineups. NBA Ring Chaser scoring was corrected by deriving
  NBA Finals champion seasons from playoff game IDs, which fixes Anthony Davis
  receiving one championship credit for the 2019-20 Lakers.
- `0.5.14`: shortened bot queue fallback to an 8-10 second window while still
  prioritizing real-user matches first. Playoffs UI is more compact: Powerup
  buttons use terse action hints, powerup chain badges show only the name in
  their powerup color, Win Condition boxes collapse by default and expand on
  click to show progress, description, and qualifying players.
- `0.5.15`: Playoffs opening turns now block both Powerups and Win Condition
  scoring until move 5, matching the “each player plays twice first” rule and
  preventing bots from opening with pressure Powerups. Collapsed Win Condition
  boxes show only the condition name and progress dots; expanded boxes show
  progress text, wrapped description, and qualifying players on a bottom row.
  Powerup activation and lock states are more visible with matching colored
  turn-card borders, and Playoffs game-over summaries now explain condition
  wins with the target and qualifying players.
- `0.5.16`: desktop gameplay now auto-focuses and selects the answer input
  whenever Division Rivalry, Playoffs, or Manager Mode renders an active user
  turn, including when polling flips an online game back to the player.
- `0.5.17`: bot timing is more variable by game depth and clock pressure.
  Bot losses now resolve as actual clock timeouts instead of instant post-think
  losses. Bot rematches remain available only for a deterministic 25-35 second
  postgame window; after that the temporary opponent is treated as gone.
- `0.5.18`: mobile Division Rivalry and Playoffs chains collapse behind a
  translucent curtain after the three newest player cards once the chain is
  longer than four. Tapping the wide arrow expands/collapses the full chain;
  desktop and solo modes keep the full stack.
- `0.5.19`: the mobile online chain curtain now renders as a wide transparent
  arrow instead of a labeled button, with the next hidden player card clipped
  and faded underneath so the older chain visually disappears behind it.
- `0.5.20`: compact runtime display-name builds now preserve generational
  suffixes from Chadwick Baseball and NFL source display names, plus curated
  feed misses such as Ronald Acuna Jr., Vladimir Guerrero Jr., Fernando Tatis
  Jr., and Michael Pittman Jr. Local runtime and Supabase searchable/card rows
  were repaired for suffix-bearing players.
- `0.5.21`: Playoffs on desktop now docks Win Conditions and open Powerups in
  the right rail above Lineup and Strike Out/Punted/etc., reducing the vertical
  height of the turn/search card. Mobile keeps the previous in-card flow.
- `0.5.22`: Playoffs bots now strongly avoid planned timeout losses before
  powerups unlock or while holding unused powerups, making early no-powerup
  losses rare except on genuinely hard chains. Desktop side-rail Your Powerups
  expands into a flatter 3-column deck with a stable one-line summary row while
  leaving the opponent scout layout unchanged.
- `0.5.23`: Playoffs bots no longer take planned timeout losses before
  powerups unlock or while still holding a full powerup hand. Desktop expanded
  Your Powerups keeps the 3-column grid but restores compact icons inside each
  flatter button.
- `0.5.24`: Desktop Playoffs expanded Powerups now reuses the same summary pill
  styling as the collapsed state so `Powerups`, unused count, and opponent count
  do not shrink or spread out when opened.
- `0.5.25`: Desktop Playoffs now widens the right rail while side-rail info is
  visible so expanded Your Powerups can render as a true 3x3 landscape grid with
  compact icons. The Powerups summary row is explicitly pinned to the same
  layout in collapsed and expanded states.
- `0.5.26`: Desktop Playoffs Your Powerups grid now uses a higher-specificity
  side-rail selector so the intended 3-across layout beats older global open
  powerup grid rules.
- `0.5.27`: Desktop Playoffs keeps the 3-across powerup grid but narrows the
  side rail and trims chip spacing/padding so the right column is less wide.
  Side-rail powerup boxes now use border-box sizing to prevent right-edge
  clipping in the expanded panel, including opponent powerups.
- `0.5.28`: Playoffs bots now run a protected deeper teammate search on early
  or unused-powerup turns and retry rather than immediately timing out if a
  protected search comes up empty. If unlocked and still stuck, they can burn a
  non-linking time/pressure powerup before trying again. Desktop expanded
  Powerups now uses symmetric inner padding, a thinner right rail, and smaller
  landscape chips to avoid right-edge clipping.
- `0.5.29`: Browser/client timeout expiry no longer finishes bot turns; bot
  losses must go through the bot timeout path so Playoffs bots are not killed by
  the visible timer before the server bot loop can move, retry, or use powerups.
  The desktop Playoffs right rail was narrowed again, with a small right-side
  cushion and visible overflow so expanded powerup content is not clipped.
- `0.5.30`: Bot turns are clock-aware again. Browser timeout/reaper requests now
  route bot turns through the bot advance loop: the bot moves if its scheduled
  decision was before the deadline, and loses on time if its own scheduled move
  or planned timeout misses the deadline. Human turns still use normal expiry.
- `0.5.31`: Hotfix: the global expired-game reaper no longer advances bot turns
  while queue/status requests are running. This keeps matchmaking from crashing
  because of unrelated active bot games; active game polls still advance their
  own bot turns.
- `0.5.32`: Rollback hotfix: restored `web/server.py` backend bot/matchmaking
  logic to the known `0.5.27` state, then bumped the display version. This backs
  out the broken 0.5.28-0.5.31 bot timeout/reaper experiments that caused
  Playoffs queue KeyError/server errors. UI/CSS changes after 0.5.27 remain.
- `0.5.33`: Targeted Playoffs bot timing fix: opponent-turn browser timer
  expiry now polls the game instead of submitting `/timeout`, and the bot
  advance loop checks a bot's scheduled move before expiring it. Bots still lose
  on time if their own scheduled decision is after the deadline.
- `0.5.34`: Fixed the Playoffs bot 0.0-second deadlock. Bot-turn state
  serialization no longer applies generic human expiry, and the bot loop now
  resolves expired clocks by comparing the scheduled bot decision against the
  turn deadline instead of returning unfinished at 0.0. The client also waits a
  beat and polls once when an opponent-turn timer reaches zero.
- `0.5.35`: Playoffs bot powerup use is delayed until lineup 12 so the first
  unlocked turn stays on the stable normal teammate-chain path. Early Playoffs
  bot move search now scans the full candidate list instead of stopping at 500,
  reducing cheap turn-5 losses while keeping bots able to time out later.
- `0.5.36`: Hotfixed non-baseball Playoffs powerup move handling. Invalid
  picks for stat powerups now return a normal `powerup_not_eligible` response
  with the player's stored stat total and requirement instead of surfacing a
  server `KeyError`; valid same-franchise powerup links still apply.
- `0.5.37`: Removed the in-game `Same Franchise Plays` suffix from the
  Playoffs powerup header. Individual powerup buttons/descriptions now carry
  the eligibility wording without a misleading blanket label.
- `0.5.38`: Corrected Hockey Playoffs `Breakaway` and `Veteran Presence` so
  they are pure stat-qualified powerup links, not teammate or same-franchise
  links. Raised Basketball/Football/Hockey Playoffs win-condition targets to
  lengthen games, and let bots start trying powerups around chain length 8
  instead of 12 so bot powerups appear in more normal games.
- `0.5.39`: Expanded Basketball/Football/Hockey stat, award, and veteran
  Playoffs powerups into qualified-player links instead of same-franchise
  links; same-position powerups still require same franchise. Bot time/pressure
  powerups now attach a visible activation notice to the same bot move instead
  of acting like an empty turn, bot pure-stat powerup candidates are ordered by
  qualifying traits, multiplayer polling is faster for powerup visibility, and
  Playoffs win-condition targets were raised again across sports.
- `0.5.40`: Fixed Hockey Playoffs award traits so Calder/Hart winners resolve
  through HockeyDB IDs plus NHL.com modern supplements. Panarin now scores
  Fresh Ice, duplicate-name modern winners such as Elias Pettersson and Taylor
  Hall use explicit NHL IDs, and the local gameplay helper audit passes every
  Basketball/Football/Hockey Playoffs win condition.
- `0.5.41`: Improved Playoffs bot powerup selection. Bots now build qualified
  candidate pools per powerup from the active player's franchises when needed,
  prefer playable move powerups before timeout/pressure buttons, and attempt
  powerups more aggressively as unused buttons pile up.
- `0.5.42`: Forced Hockey Playoffs bots to attempt playable non-clock powerups
  after the opening lock until their set is spent, made powerup feedback more
  visible, added per-player win-condition contribution badges, and updated the
  legacy Playoffs queue dropdown copy to current targets.
- `0.5.43`: Tightened Hockey Playoffs bot powerup behavior so bots try playable
  non-clock powerups immediately after the opening lock, and replaced Alex
  Galchenyuk's silhouette storage headshot with the official NHL CDN headshot
  in compact live runtime data.
- `0.5.44`: Fixed the real Hockey Playoffs bot powerup bug: online bot turns
  passed `GameState` separately, but the cross-sport powerup validator expected
  it on the game blob, so move powerups silently failed and fell back to normal
  teammate moves. Bots now bridge that state for validation and filter to
  Breakaway, Veteran Presence, Line Change, Hart Honor, and All-Star before
  Timeout or Forecheck when playable.
- `0.5.45`: Repaired MLB/NFL compact live-season updating. Scheduled GitHub
  runs had been failing, NFL was missing `defaultdict`, and the live compact
  team-key sequence was behind existing rows, causing 2026 Football
  same-game teammate proof inserts to be silently skipped. The compact upload
  scripts now sync compact key sequences before inserting new key rows, and
  Baseball uploads default to season-to-date rebuilds when replacing a season.
  Production was manually refreshed on 2026-09-16: Football 2026 now has
  1,491 appearance/stint/search rows, 32 team keys, and 34,001 compact
  teammate proofs; Baseball 2026 now has 1,654 appearance/stint/stat rows,
  1,456 searchable players, and 31,230 compact teammate proofs.
- `0.5.46`: Applied the same season-to-date upload guard to the shared
  Basketball/Hockey compact live updater. Scheduled NBA/NHL uploads now rebuild
  the season-to-date local compact artifact before replacing a season in
  Supabase, matching the MLB safety behavior and preventing a short default
  window from wiping earlier current-season runtime rows when those leagues
  start.
- `0.5.47`: Added an empty-season upload guard for MLB and the shared
  Basketball/Hockey live updater. If a season-to-date build finds zero
  completed regular-season appearances, the workflow exits successfully without
  touching Supabase. This keeps September NBA/NHL preseason/no-game windows
  from prematurely publishing an empty new season.
- `0.5.48`: Investigated Supabase CPU saturation. `pg_stat_statements` showed
  repeated teammate-candidate lookups over compact proof views as the largest
  cumulative CPU consumers, especially reverse-direction player lookups. Added
  live reverse lookup indexes on `compact_sport_teammates` and
  `compact_mlb_teammate_game_proofs`, and updated the Supabase replacement
  script so those indexes are preserved/recreated after future compact runtime
  replacements.
- `0.5.49`: Reverted the oversized reverse proof indexes from `0.5.48` after
  confirming they pushed Supabase database size to about `541 MB`, above the
  intended storage ceiling. Production is back to about `420 MB`. Future CPU
  fixes for teammate-candidate searches must avoid broad indexes that push the
  database over budget; prefer query rewrites, smaller partial indexes, local
  precomputed candidate assets, or other compact approaches.
- `0.5.50`: Rewrote bot and Film Review compact teammate-candidate queries to
  split canonical player-A/player-B lookup directions with `UNION`, preserving
  candidate sets while allowing the existing primary keys to serve the common
  player-A path. No Supabase schema, index, or storage changes were made.
- `0.5.51`: Applied the same storage-neutral compact-key lookup to Baseball
  Film Review generation, removing its remaining broad strict-proof pair scan.
- `0.5.52`: Made unchanged Division Rivalry/Playoffs game polls read-only and
  slowed their network cadence from 650 ms to 1 second. This removes continuous
  JSONB game-state writes while players are thinking, substantially reducing
  database I/O for concurrent matches without affecting local turn timing.
  Active-game polls no longer scan every unfinished game for cleanup, avoiding
  quadratic work as concurrent matches grow; queue/status paths still reap
  abandoned games.
- `0.5.53`: Repaired NFL Film Review autocomplete after the 2026 live-season
  importer incorrectly replaced returning players' career spans with `2026-2026`.
  Future live imports now merge career bounds, while the production repair
  restores affected compact rows without new database structures. Replaced
  Mickael Pietrus's NBA silhouette at the existing compact Storage path.
- `0.5.54`: Standardized non-time Playoffs Powerups across sports: a qualifying
  player must have appeared for one of the top card's franchises, but does not
  need to have been its teammate. Bot selection uses that same rule. Football
  Trick Play now counts only a player's combined rushing and receiving
  touchdowns in one season, never passing touchdowns.
- `0.5.55`: Playoffs Powerup moves no longer advance win conditions. The move
  feedback states that explicitly, while ordinary qualifying chain cards now
  receive a prominent `WIN +Nx` marker for both players to review.
- `0.5.56`: Friends now uses the shared cross-sport online-game engine for
  Baseball, Basketball, Football, and Hockey Division Rivalry/Playoffs
  challenges. Friend snapshots expose compact Manager Mode, today's Film
  Review, Division Rivalry, and Playoffs records. The profile's redundant
  Baseball Manager Mode leaderboard was removed; it remains on `/baseball`.
  Added Contact/Donate navigation and a hosted-checkout-ready `/donate` page.
- `0.5.57`: Added a production-schema compatibility guard around Friends so a
  delayed intentional migration cannot take down the Friends screen. New
  cross-sport friend challenges remain paused until their compact columns are
  migrated, instead of failing with `UndefinedColumn`.
- `0.5.58`: Contact, privacy, terms, and account-recovery pages now use the
  active public support mailbox `support.teammatetag@gmail.com`.
- `0.6.0`: Repaired the MLB compact live publisher's pre-upload `KeyError` and
  republished current 2026 MLB game-level proofs. Current 2026 NFL snap-level
  proofs are also live, including DJ Moore's Buffalo Bills stint. Football
  player cards now show their actual game calendar year, while NBA and NHL
  retain their date-aware cross-year card labels. Film Review's compact daily
  cache and live hub were verified against the replacement runtime.
- `0.6.1`: An activated Playoffs Powerup is now always resolved as a qualified
  same-franchise escape across all four sports, even when the candidate also
  happens to be a normal teammate; these moves never advance Win Conditions.
  Powerup links display the franchise without a made-up team season. Win hits
  use clear green/red card treatment instead of a floating label. Client
  timeout handling no longer replaces a game with an `unknown game_id` error.
  Future Film Review lineups strongly prefer players active within the last
  decade, with only occasional historical links.
- `0.6.2`: Film Review daily generation now runs in a bounded GitHub Actions
  job after the Central-day rollover, rather than in Vercel or a visitor hub
  request. The hub and preview APIs only read their five compact daily JSON
  rows, preventing missing-puzzle generation from exhausting the serverless
  connection pool. The job fails visibly if any sport or football unit is
  absent.
- `0.6.3`: Repaired stale 2026 live-season player aliases. The MLB publisher
  now reconciles fallback MLBAM IDs to an existing canonical career ID before
  writing compact appearances, stints, proofs, stats, and qualifiers, then
  removes obsolete search aliases. The NFL publisher likewise removes a
  non-playing PFR alias when the same player has a real snap-based NFL ID.
  Verified Javier Baez and Fernando Tatis Jr. retain one continuous career
  card with their 2026 season attached.
- `0.6.4`: The MLB compact live publisher now applies canonical generational
  suffix corrections before every upload, including `--skip-collect` refreshes.
  This keeps live-source omissions such as Fernando Tatis Jr. from changing a
  player card or breaking full-name search after the next 2026 update.
- `0.6.5`: Powerup escape feedback now shows only the shared franchise, never
  an invented season. A successful Playoffs Win Condition forces the whole
  player card to light blue for your hit or bright pink for an opponent hit,
  overriding the normal franchise-palette card treatment.
- `0.6.6`: Playoffs Win Condition cards now force dark, high-contrast player
  and team text over their bright blue or pink score backgrounds.
- `0.6.7`: Launched the `/donate` handoff with the live Stripe Payment Link.
  It remains an overrideable environment setting, opens in the same tab, and
  keeps payment collection on Stripe's hosted secure checkout.
- `0.6.8`: The TeamMateTag masthead on the separate `/contact` and `/donate`
  routes is now a homepage link. The donation page's Stripe trust note is
  shorter so it stays clean at every viewport size.
- `0.6.9`: Account signup now visibly requires email and defaults the profile
  name to the username; leftover authenticated `Guest [id]` labels repair on
  bootstrap or login. Friends now uses one lower detail panel for either a
  sport-colored `MM`/`FR`/`DR`/`P` snapshot or a per-friend four-sport,
  two-mode challenge chooser.
- `0.6.10`: Friend Snapshot now shows only each sport's all-time Manager Mode
  best, and its sport colors match the homepage. Challenge Friend now has
  explicit sport-colored choices, pink Division Rivalry and yellow Playoffs
  controls, and a precise send label. Account recovery email is truly optional:
  accounts without one use a private, generated Supabase Auth identifier and
  can sign in normally with username/password, but cannot receive a password
  reset email.
- `0.6.11`: Friend challenges now redirect both players into the exact sport
  page and shared online-game engine, so they have the normal gameplay,
  game-over, and rematch flow. Each sport/mode challenge shows its all-time
  head-to-head record, including during the match and after it finishes. A
  database advisory lock and client send lock prevent duplicate pending
  challenges for the same two friends, sport, and mode. Friends is available
  at `/friends` and its challenge labels now consistently use “Challenges.”
- `0.6.12`: Friend Snapshot `DR` and `P` rows now show the all-time
  head-to-head record between the two friends for each exact sport/mode,
  replacing global records. The duplicate record beneath Challenge Friend was
  removed. Friend game-over screens show the updated matchup record and offer
  a compact, preselected sport/mode chooser for a new challenge without
  leaving the game page; incoming challenges expose Accept, Challenge, Home,
  and Decline actions.
- `0.6.13`: Incoming challenges on `/friends` now use only Accept, Challenge,
  and Decline. Finished friend-game lobbies center all four actions: Accept,
  Decline, Challenge, and Home. A pair-level transaction lock now coordinates
  friend rematches with new challenges: accepting a new challenge clears stale
  rematch requests, redirects the sender from a finished lobby into the agreed
  game, and blocks any old rematch from creating an orphaned game.
- `0.6.14`: Fixed the active-game guard used by friend challenge acceptance.
  Its null exclusion path could produce a PostgreSQL parameter-type error and
  prevent Accept from creating the agreed game; the guard now uses separate,
  fully typed query paths for new challenges and rematches.
- `0.6.15`: Fixed a client-side launch crash after a friend challenge was
  accepted. A rematch-only response check had been placed in the opening
  countdown and referenced an undefined value; it now lives solely in the
  rematch poller, allowing both players to enter the agreed sport game.
- `0.6.16`: Friend-game headers now show only the compact head-to-head score
  beside the timer. Challenge composers visibly toggle to an incoming
  challenge from the same friend, without hiding either request. Each friend
  pair has one editable pending challenge, while a finished-game rematch may
  coexist until either accepted path creates the next shared game and retires
  the other request.
- `0.6.17`: Finished friend games now use one compact match-request panel for
  rematches and sport/mode challenges. It shows color-coded Incoming and
  Outgoing cards, supports direct accept/decline/cancel or decline dismissal,
  and lets either player replace their one pending request in real time. A
  friend rematch is stored compactly in the existing challenge row with its
  finished game reference, rather than using a parallel status flow. Desktop
  has a roomier default visual scale while mobile stays unchanged.
- `0.6.18`: The teammate-name input now resets when a game or turn context
  changes, including a timeout and the next game, while ordinary online polls
  preserve a player’s active typing. Production verification on September 24
  found healthy Supabase CPU (`0.53%`), memory (`431.93 MB` of `1.07 GB`), and
  database size (`0.21 GB` of `2 GB`), plus current 2026 compact proof data
  for both MLB and NFL.
- `0.6.19`: Widened the compact live-data publishers from 15-minute intervals
  to one-hour intervals (MLB 05:15, NHL 06:15, NBA 07:15, NFL 08:15 CDT).
  GitHub had been delaying the nominally staggered jobs into one short cluster;
  the larger gaps prevent that avoidable shared-write burst. Supabase logs on
  September 27 showed no application `5xx` events and only a normal Postgres
  checkpoint after writes.
- `0.6.20`: Friend rematches and sport/mode challenges now expire after 30
  seconds. The server enforces expiry before a game can be created, while both
  sides see a live countdown. Replacing a request resets its timer. Declined
  outgoing challenges are now visibly red and can be dismissed by clicking
  anywhere on their card.
- `0.6.21`: Expired friend requests now remain as yellow cards instead of
  disappearing. The sender can Resend the same sport/mode request or Clear it;
  the recipient can Clear it. Sport and mode are rendered as distinct colored
  chips, countdowns turn red in the final five seconds, and declined cards no
  longer repeat their label.
- `0.6.22`: Requests sent from a finished friend-game lobby remain untimed
  while both players stay there. When either leaves, any pending request starts
  the normal 30-second Friends timer. A mid-game friend exit now ends the game
  with a clear leave message. Friend request cards use filled sport/mode chips,
  responsive action sizing, centered game-over request content, and quieter
  even-width Friends-section borders.
- `0.6.23`: Expired friend challenges can now be cleared independently by
  either participant, while a resend restores the same request for both
  players. Friends request cards use a compact full-width layout with equal
  action buttons and persistent sport/mode color chips, including when the
  request has expired.
- `0.6.24`: Friends challenge cards now follow a compact three-line hierarchy:
  name, challenge metadata, then actions. Accept, Challenge/Resend, and
  Decline/Clear use distinct light green, blue, and red treatments with shared
  button dimensions and type. The expired chip is a softer yellow than the
  Playoffs chip.
- `0.6.25`: Challenge, sport, mode, and expiry timer now render in one shared
  metadata row on Friends cards rather than splitting the sport/mode chips
  onto a separate line.
- `0.6.26`: Recent Friend Challenges now shows the finished sport and mode as
  the same colored chips used by active challenges, alongside the outcome and
  lineup length. Friends subsection borders are now thicker, evenly weighted,
  and more distinct by section.
- `0.6.27`: Recent Friend Challenges uses a compact two-column summary with
  the outcome and lineup on the left and vertically stacked sport/mode chips
  on the right. Friends subsections now reflect live, expired, and declined
  request states through their border color; Friends and history use purple.
  The challenge composer title is a single `Challenge <username>` line and
  its sport/mode choices are larger with more breathing room.
- `0.6.28`: Friend game-over requests now use a silver default state, larger
  sport/mode chips, compact summary stats, a colored H2H record, and a clear
  post-lobby departure state. Playoffs friend challenges and rematches let
  each player choose and save a win condition before entering; Division
  Rivalry remains condition-free.
- `0.6.29`: Playoffs friend requests now keep each player's compact win
  condition selector directly on the incoming/outgoing request card until
  acceptance. Updating a condition preserves the existing challenge and its
  timer; after a game-over request is sent, its composer closes and the
  outgoing card becomes the single source of truth.
- `0.6.30`: The Playoffs header keeps the timer pinned at the far right, with
  H2H next to the turn label and the opening-lock notice directly before the
  timer. Friend Playoffs rematches send immediately with the current condition
  and remain editable on the outgoing request. A friend leaving midgame now
  explicitly closes the finished lobby, so future requests use the 30-second
  expiry rule.

### Important implementation notes

- Shared app code is mostly in:
  - `web/server.py`
  - `web/static/main.js`
  - `web/static/mode_hub.js`
  - `web/static/style.css`
- Film Review generator is in `game/film_review_generator.py`.
- Static Film Review rebuild script:
  `scripts/rebuild_static_cross_sport_film_review.py`.
- File-storage upload helper:
  `scripts/upload_file_storage_to_supabase.py`.
- Active compact live updaters:
  - `scripts/update_mlb_compact_live.py`
  - `scripts/update_cross_sport_compact_live.py`
  - `scripts/update_nfl_compact_live.py`
- Active canonical headshot refresh:
  `scripts/refresh_canonical_headshot_artifacts.py`.
- Player-card cross-year display logic is intentionally display-only. Do not
  change underlying teammate proof seasons just to make card text look cleaner.
- Baseball has a pitcher exception: same-team-season pitcher pairs are added as
  teammates even when same-game proof is absent because starting pitchers can be
  true teammates without appearing in the same game.
- The true teammate rule elsewhere is strict same-game appearance/snap/time on
  team where available.

### Earlier UI/UX context worth preserving

- Player cards went through extensive polish before the data rebuild. They
  should keep the color-washed background based on the player's three longest
  team tenures, should never force the player name into awkward wrapping or
  clipping, and should show team-season rows chronologically: fill the left side
  first, then the right side. Team-season text should be aligned to the side it
  lives on, without boxed year pills.
- Cross-year season labels should be clear but not corrupt gameplay. Links and
  Film Review answers still use the true season (`2025-26`), while player-card
  stint labels can use display-only calendar ranges to avoid overlap confusion
  for traded players.
- Film Review lineup graphics were rebuilt sport by sport and should remain
  simple sport-surface diagrams:
  - Baseball: red site-themed diamond, bases/mound, outfield wall, dugout and
    bullpen areas, 12 cards including DH/RP/CP.
  - Basketball: flattened half court with bench column at left, hoop/baseline at
    bottom, starters on court and bench in the side area.
  - Hockey: blue rink theme, bench off-ice at left, red center/icing line, blue
    line, faceoff dots/circles, crease/net at bottom, goalie in net.
  - Football: compact field with distinct end zone and uprights at bottom,
    side hashmarks, offense attacking the end zone and defense protecting it.
- Film Review graphics default collapsed when opening archived/review games.
- The root homepage's eight main tiles should stay colorful/vibrant with smoky
  color texture, thick colored borders, larger sport/mode names, readable white
  text, and bottom-left description placement. Do not drift back to washed-out
  diagonal gradients.
- Playoffs in-game panels were repeatedly adjusted: Powerups and Win Conditions
  should use horizontal space efficiently, avoid awkward left-aligned summaries,
  avoid overlapping icons/text, and keep opponent Powerups visually secondary.
- Copy style matters. Use the user's capitalization style consistently across
  boxes, queues, modals, feedback, and game-over screens: terms like TeamMates,
  Team-Season, Lineup, Player, Powerups, Win Conditions should not randomly
  appear lowercase in polished UI.

### Verification checklist before claiming a deploy is good

- `python -m py_compile web\server.py`
- Use bundled Node if system Node is unavailable:
  `C:\Users\laude\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe --check web\static\main.js`
  and `--check web\static\mode_hub.js`.
- For data/storage changes: `python -u scripts\audit_runtime_data_hygiene.py`.
- After push, verify live HTML contains the new version string.
- Smoke test live endpoints as relevant:
  - `/api/manager/tiles`
  - `/api/bp/new`
  - `/api/sports/<sport>/bp/new`
  - `/api/film/archive_summary`
  - `/api/film/previews`
  - `/api/fr/new`
  - `/api/sports/<sport>/fr/new`
  - multiplayer queue/cancel endpoints for Division and Playoffs.

### Suggested next priorities

- Finish launch-readiness QA: desktop/mobile route and mode checklist for home,
  Manager, Film Review, Division Rivalry, Playoffs, Profile/Friends, guest flow,
  login/register/logout, archives, rematches, Powerups, and Win Conditions.
- Build a lightweight Film Review puzzle QA/review dashboard showing upcoming
  puzzles, headshots, links, difficulty, repeats, missing-photo flags, and a
  regenerate/approve flow.
- Harden daily updater monitoring for all sports: local fetch/refine, compact
  upload, headshot refresh, qualifiers/search/player-card updates, and alerting
  when an update fails or Supabase size drifts.
- Continue mobile polish, especially Playoffs panels, search ergonomics,
  modals, archives, and card stack sizing.
- Decide what "launch" means: recommended soft-launch standard is that a
  stranger can visit, understand the basics, play Manager and Film Review
  smoothly, keep a profile, and return tomorrow with updated daily content.

## Product and deployment

- Production: `https://teammatetag.com`
- Vercel deployment: `https://teammatetag.vercel.app`
- Repository: `https://github.com/laudedlem/TeamMateTag`
- Local repository folder: `C:\Users\laude\Desktop\base2nerdle`
- Current display version: `0.5.49`
- Stack: Flask + vanilla JavaScript on Vercel, Supabase Postgres, Supabase
  Auth, server-side session cookie.
- Supabase runtime catalog policy: production is runtime-only. Keep compact
  teammate proof rows, card/search rollups, coverage flags, teams, players,
  headshot URLs, and small derived gameplay qualifiers online. Full historical
  player-game/boxscore/snap participation stays in local SQLite/raw files under
  `raw/`. New data should be fetched and refined locally first, then uploaded
  only through the active compact updater/loadout scripts. Do not recreate old
  direct-to-Supabase importers or emergency purge scripts.
- Required environment values are documented in `.env.example`. Never commit
  `.env` or any Supabase password/key.
- Runtime schema migrations are skipped during ordinary gameplay to keep Vercel
  cold starts fast. Set `TEAMMATETAG_AUTO_MIGRATE=1` only for an intentional
  migration run, then remove it again.
- Baseball headshots now have a canonical local registry at
  `raw/headshot_registry/baseball_headshots.sqlite`, built by
  `scripts/sync_baseball_headshots.py`. It prioritizes the canonical local
  cache, then optional verified historical sources only when filling new gaps,
  and stores the result as one local image per player in
  `raw/player_headshots/baseball/`. The old production-export CSV
  must not overwrite this registry. Current local Baseball coverage is
  7,389/7,389 verified with 0 placeholders.
- Basketball headshots now follow the same local-first pattern:
  `raw/headshot_registry/basketball_headshots.sqlite` plus one compressed JPEG
  per player in `raw/player_headshots/basketball/`, built by
  `scripts/sync_basketball_headshots.py`. Current local Basketball coverage is
  2,601/2,601 verified with 0 placeholders.
- Hockey headshots now follow the same canonical local-first pattern:
  `raw/headshot_registry/hockey_headshots.sqlite` plus one compressed JPEG per
  player in `raw/player_headshots/hockey/`, built by
  `scripts/sync_hockey_headshots.py`. Current local Hockey coverage is
  4,655/4,655 verified with 0 placeholders. The old placeholder-heavy Hockey
  cache was replaced after a guarded full-coverage verification.
- Football headshots now follow the same canonical local-first pattern:
  `raw/headshot_registry/football_headshots.sqlite` plus one compressed JPEG
  per verified player in `raw/player_headshots/football/`, built by
  `scripts/sync_football_headshots.py`. Football does not have complete public
  image coverage yet: current local coverage is 8,642/11,775 verified overall,
  with 3,951/4,692 verified among players with 50+ games. The 3,133 unresolved
  players are explicitly listed in local/file-storage missing manifests and
  should be excluded from photo-dependent starters and Film Review puzzles.
  `scripts/collect_football_wikimedia_headshots.py` is the active targeted
  gap-fill helper for verified Wikimedia exact-name American-football image
  matches; it writes `raw/football_manual_headshots.csv`, which is consumed by
  the same canonical sync. Keep manual candidate rows only when the sync can
  actually download, validate, and store a local image.
- Deploy-ready file storage artifacts are built locally with
  `scripts/build_file_storage_artifacts.py` under `raw/file_storage/`. This is
  the local mirror of what should later go to Supabase Storage instead of
  Postgres: optimized WebP headshots plus small static JSON/gzip gameplay
  artifacts. Current all-sport Storage mirror: 7,389 Baseball WebPs at
  20.1 MB, 2,601 Basketball WebPs at 13.3 MB, 4,655 Hockey WebPs at 32.7 MB,
  8,642 Football WebPs at 38.3 MB, and 113.9 MB total including manifests,
  Football missing-headshot JSON, and Baseball Playoffs support JSON. The app
  now prefers these file-storage headshot manifests when present; database rows
  should keep only lightweight IDs/status/object paths needed for fast queries.
- Storage split principle: user/game state that changes constantly
  (profiles, leaderboards, active games, attempts, friend challenges) stays in
  Postgres. Query-critical indexed lookup data also stays in Postgres,
  especially the compact teammate team-season matrix. Image bytes, raw
  boxscore/snap/player-game files, archival/static generated JSON, and
  reference text belong in local files/Supabase Storage. A local size test on
  the compact runtime showed that dropping headshot URL/support tables would
  save only about 4.4 MB, or about 7.7 MB if also moving small trait/position
  helpers, while risking slower gameplay unless corresponding file-backed
  validators are added.
- After live-season updaters introduce new players, refresh photos locally with
  `scripts/refresh_canonical_headshot_artifacts.py`. It runs the active
  per-sport canonical syncs, preserves one verified local image per player,
  rebuilds the compact runtime, rebuilds `raw/file_storage/`, and audits the
  result. Do not upload raw image candidates or restore backup caches; only the
  optimized file-storage mirror should later be published.

Update, 2026-08-29 (0.5.00 compact Supabase replacement): replaced production
runtime data with the locally refined compact runtime instead of uploading raw
boxscore/snap/image data. Supabase Storage now holds the deploy-ready file
mirror: 23,287 optimized headshot objects plus 6 small runtime/static objects
from `raw/file_storage/` (about 107 MB local payload). Supabase Postgres now
holds only compact runtime/catalog data and small mutable gameplay tables.
Verified production Postgres size after the swap and Baseball pitcher-exception
repair: about 393 MB. Key compact rows: 7,390 Baseball players, 19,031
cross-sport players, 23,287 headshot URL/status rows, 833,431 Baseball compact
teammate rows, and 2,056,575 cross-sport compact teammate rows. Rebuilt the
2026-08-29 Film Review puzzle rows after the replacement.

Update, 2026-08-29 (Baseball pitcher exception): same-team-season pitcher pairs
are now inserted into the compact Baseball teammate matrix even when strict
same-game proofs are absent, because starting pitchers can be true teammates
without appearing in the same game. The active compact builder now includes
`insert_baseball_pitcher_exceptions()`, and the already-built local compact DB
and Supabase were patched with 109,979 additional compact Baseball rows.
Verified `Clayton Kershaw -> Zack Greinke` links for 3 Dodgers seasons and
`Tarik Skubal -> Shohei Ohtani` still links for the 2026 Dodgers.

Update, 2026-08-29 (0.5.01 Film Review ease pass): rebuilt every stored Film
Review puzzle from 2026-08-01 through 2026-08-29 with easier rules: stronger
recent/current-player weighting, larger top-candidate windows, and 1-3 valid
team-season answers per link instead of exactly one. The Basketball/Hockey/
Football rebuild now uses `scripts/rebuild_static_cross_sport_film_review.py`,
which generates decks from the local compact SQLite runtime, inserts compact
static puzzle JSON into Supabase, and exports
`raw/file_storage/teammatetag-runtime/gameplay/film_review_daily_puzzles.json`
plus `.gz` as the file-storage mirror. Uploaded that static artifact to
Supabase Storage. Production stored-puzzle counts after rebuild: 29 Baseball,
29 Basketball, 29 Hockey, 29 Football Offense, and 29 Football Defense rows.
Fixed the NBA team-name fallback that labeled 2021 Thunder rows as Seattle
SuperSonics and 2021 Grizzlies rows as Vancouver Grizzlies; the active compact
builder now normalizes renamed/moved NBA franchises by era. Also made Film hub
preview names shrink client-side instead of clipping, and made Film archive/
preview endpoints skip generator work when today's five static rows already
exist.

Update, 2026-08-29 (0.5.02 Film archive open speed): fixed cross-sport archived
Film Review opens so Basketball, Hockey, and Football trust complete static
puzzle payloads after a lightweight shape check instead of re-running
headshot/history/link validation against the large runtime tables. This keeps
the archived-start path aligned with Baseball's sub-second behavior while still
requiring full `card_map` and `shared_per_pair` data in the stored puzzle JSON.

Update, 2026-08-29 (0.5.03 headshot load priority): made visible Film Review
headshots load sooner by preconnecting game/hub pages to Supabase Storage,
preloading Film Review headshot URLs as soon as puzzle state arrives, and
marking rendered game/lineup/Film hub preview images as eager, async, and
high-priority instead of lazy.

Update, 2026-08-29 (0.5.04 Football Film Review headshot guard): Corey Ivy
appeared in stored Football Film Review puzzles because Football card hydration
fell back to `sport_players.external_id`, which can be a generic NFL silhouette
URL even when the canonical headshot registry has no verified image. Football
cards now use only canonical/headshot-table URLs, static Film Review payloads
must include a headshot URL for every deck player, and the static rebuild script
rejects puzzles with any missing headshot card.

Update, 2026-08-30 (0.5.05 Film Review repeat guard): rebuilt stored Film
Review puzzles from 2026-08-01 through 2026-08-30 after adding archive-wide
player usage caps. Baseball, Basketball, and Hockey now require zero player
repeats across the rebuilt archive range. Football now interleaves lineup slots
when generating Offense/Defense chains so it does not overuse consecutive
OL/DL connector paths; missing-headshot Football players are banned before
generation, ordinary Football players are one-use per unit, and notable
long-career/stat-qualified Football players are capped at eight uses per unit.
The rebuilt production set has 150 rows, 0 Corey Ivy appearances, 0 missing or
unverified Film Review headshots, and 0 repeat-cap violations. The static
file-storage mirror was refreshed at
`raw/file_storage/teammatetag-runtime/gameplay/film_review_daily_puzzles.json`
and uploaded to Supabase Storage. Film Review pair answer limits are now 1-4
team-season links.

Update, 2026-08-30 (0.5.06 headshot preload + overlap stint labels): extended
the eager headshot preload path beyond Film Review to Manager Mode, Division
Rivalry, and Playoffs card stacks, and made Manager hub daily-starter images
load eager/high-priority. Cross-year sports now adjust player-card display
labels for multi-team seasons so one season does not appear as two overlapping
full-year stints. Example verified: Connor Murphy now displays Chicago
Blackhawks `2017-2025` and Edmonton Oilers `2026` after his March 2, 2026
trade, while the underlying `2025-26` teammate season remains intact for
gameplay. Rehydrated all stored Film Review payload `card_map` rows from
2026-08-01 through 2026-08-30 with the new labels and refreshed/uploaded the
static Film Review storage mirror.

Update, 2026-08-28 (new Supabase recovery project): created/repointed local
`.env` to the new Free Supabase project `npymptruhptacfmheobv` after the prior
project exceeded disk/WAL limits and stopped accepting normal SQL/REST
connections. The local Python driver rejected Supabase's copied
`?pgbouncer=true` URI option, and the transaction pooler timed out locally, so
the recovery import used the working shared session pooler `DIRECT_URL`.
Do not commit `.env` or print keys. The new project has been rebuilt only with
compact runtime data for Baseball, Basketball, and Hockey:
`scripts/migrate_to_postgres.py`, `scripts/migrate_cross_sport_to_postgres.py`,
`scripts/import_nba_espn_game_teammates_to_postgres.py`,
`scripts/import_nhl_game_teammates_to_postgres.py`, and
`scripts/import_mlb_game_teammates_to_postgres.py --skip-live`. Verified counts:
Basketball has 106,107 strict proof rows, Hockey has 399,622 strict proof rows,
Baseball has 694,446 historical strict proof rows, and all imported proof sets
had 0 orphan player IDs. Database size after targeted cleanup was about 440 MB
before compact proof storage and Football import.

Update, 2026-08-28 (Football compact local runtime): added
`scripts/build_nfl_compact_runtime.py`. It never connects to Supabase; it
combines the local 2000-2012 Game Book source and 2013-2025 nflverse snap
source into `raw/nfl_game_teammates/nfl_compact_runtime.sqlite`, copying only
catalog rows, appearance/stint/position rollups, strict same-game teammate
proofs, coverage flags, search rows, and headshot URLs. The build also fills
the Football catalog from source-side `nfl_snap_players` so older Game Book
IDs missing from `db/teammatetag_local.sqlite` do not break proof loading.
Latest local compact build: 333.6 MB, 26,203 players, 1,800 team-seasons,
52,921 appearance rollups, 52,921 stints, 21,773 position rows, 1,550,846
strict teammate proof rows, 26 covered seasons, 0 missing proof players, and
0 missing proof teams. Do not upload Football before deciding whether this
text-ID proof table is small enough for Supabase Free or needs a more compact
integer-key runtime schema.
Follow-up, 2026-08-28: added and ran
`scripts/compact_nfl_local_runtime_storage.py`, which converts that refined
local Football runtime DB to integer-key proof storage with a compatibility
`sport_teammates` view. Output:
`raw/nfl_game_teammates/nfl_compact_runtime_int.sqlite`. Size dropped from
337.1 MB to 73.1 MB while preserving all 1,550,846 strict proof rows, with
11,775 player keys, 830 team-season keys, 0 missing proof players, and
0 missing teams. This is the local source to use for any Football Supabase
upload path; do not upload from the older text-ID runtime DB.

Update, 2026-08-28 (compact proof storage for three sports): added and ran
`scripts/compact_supabase_proof_storage.py --execute` against the new Supabase
recovery project. This keeps raw boxscore/snap data local and replaces the
large text-heavy online proof tables with compact integer-key tables plus
compatibility views named `sport_teammates` and `mlb_teammate_game_proofs`.
Verified exact row-count parity before dropping the old physical proof tables:
505,729 non-Football sport proof rows (Basketball + Hockey) and 694,446
Baseball proof rows before and after compaction. Smoke queries through the
compatibility views confirmed Trout/Ohtani, LeBron/Wade, Toews/Kane, and
Crosby/Malkin links. New Supabase database size after `VACUUM FULL`: about
269 MB, down from about 440 MB. Remaining data-work caveat: daily live updaters
that write directly to `sport_teammates` or `mlb_teammate_game_proofs` must be
updated to write compact-key rows (or use dedicated insert helpers) before they
are run against this compact schema.

Update, 2026-08-28 (Football compact import live in new Supabase): added and
ran `scripts/import_nfl_compact_runtime_to_supabase.py --execute`, importing
Football from `raw/nfl_game_teammates/nfl_compact_runtime_int.sqlite` into the
compact Supabase proof tables. This uploaded only refined runtime data: catalog
rows, search/card rollups, coverage flags, headshot URLs, and integer-key
same-game teammate proofs. No raw snap/Game Book player-game rows were
uploaded. Verified counts after import: Football has 26,203 players, 52,921
appearance rollups, 26 strict `game_boxscore` seasons from 2000-2025, and
1,550,846 strict proof rows visible through the `sport_teammates` compatibility
view, with 0 missing proof players and 0 missing teams. All non-baseball sports
are active in the `sports` table. Final new Supabase database size after
dropping redundant compact lookup/reverse indexes: about 462-463 MB. Smoke
queries confirmed Baseball Trout/Ohtani, Basketball LeBron/Wade, Hockey
Toews/Kane, Football Favre/Rodgers, Mahomes/Kelce, and Brady/Gronk. The first
Football import script version attempted `VACUUM FULL` after successful commit
and hit disk pressure; the script now uses `ANALYZE` instead. Do not recreate
the dropped redundant indexes on Free unless storage is re-evaluated.
Vercel production env vars were updated through the Vercel API to point
`DATABASE_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, and matching public Supabase URL/key vars at the
new Supabase project, then empty commit `20876d3` triggered a production
redeploy. Production smoke checks on `https://teammatetag.com` returned 200 for
home, `/film`, Baseball autocomplete, Football/Hockey/Basketball autocomplete,
and Football/Hockey/Basketball Film Review pages. After this recovery, revoke
the temporary Vercel token that was created for Codex.
Follow-up fix, 2026-08-28: Manager Mode initially failed on the new Supabase
project because runtime gameplay tables such as `manager_daily_starters` were
not created by the static data rebuild, and `ensure_runtime_schema()` could not
finish against the compact proof schema because `sport_teammates` and
`mlb_teammate_game_proofs` are compatibility views. Patched
`web/server.py` so runtime migration skips proof indexes when those relations
are views, then ran `ensure_runtime_schema()` once against the new DB. Restored
small supporting runtime tables by loading Baseball playoff traits/powerups and
importing the local `raw/headshot_registry_2026-08-15.csv` registry into
`player_headshots`. Production Manager smoke checks then returned starters for
Baseball, Football, Hockey, and Basketball. Database size after these runtime
support rows: about 470 MB. Additional production smoke checks confirmed
Manager Mode can create seeded games and accept valid strict-proof moves for
Baseball (Trout/Ohtani), Basketball (LeBron/Wade), Hockey (Toews/Kane), and
Football (Mahomes/Kelce). The daily live update scripts are intentionally not
run yet against this schema; they still need a compact-key write path instead
of direct writes to the proof compatibility views.
Follow-up support restore, 2026-08-28: Baseball Film Review also needed the
small `baseball_player_positions` support table in the new Supabase project;
ran `scripts/load_baseball_film_review_positions.py` and loaded 16,734
player-position totals. Basketball and Hockey Film Review needed the compact
`sport_player_images` URLs mirrored back into `player_headshots` because the
daily Film generator only uses verified headshots; restored 2,572 Basketball
and 8,451 Hockey verified image rows from compact runtime image URLs. Patched
`game/film_review_generator.py` so Hockey lineup slots accept the stored
`L`/`R` positions as `LW`/`RW`.
Update, 2026-08-28 (0.4.20): resumed visible version bumps. Fixed Manager hub
starter-name layout so first/last names can stack instead of ellipsizing, and
gave Film Review hub/Football lineup labels more vertical text room so names
like Jason Pierre-Paul are not clipped. Patched `scripts/update_mlb_live_data.py`
so MLB live refreshes work with compact Supabase proof storage: the updater now
detects the compact schema, creates compact player/team keys for live season
rows, and refreshes `compact_mlb_teammate_game_proofs` instead of writing to
the `mlb_teammate_game_proofs` compatibility view. Ran the 2026 MLB
season-to-date import against production: 2,046 completed games and 60,377
player-game appearances imported through 2026-08-28. Verified Tarik Skubal has
2026 Detroit and Los Angeles Dodgers rows, Dodgers stint dates
2026-08-04 through 2026-08-28, and strict 2026 Dodgers proof links to Shohei
Ohtani, Mookie Betts, and Freddie Freeman. Production Manager smoke confirmed
`Tarik Skubal -> Shohei Ohtani` is valid on the 2026 Dodgers. Database size
after the MLB current-season refresh was about 489 MB.
Update, 2026-08-28 (0.4.21): Manager hub sport tiles briefly moved the starter
headshot/name under the sport copy to avoid Basketball crowding. This layout
was superseded by `0.4.22`.
Update, 2026-08-28 (0.4.22): Reverted Manager hub sport tiles back to the
side-by-side layout the user preferred. The Today's Starter block now stays in
the open lane between the sport name and the bottom-right sport icon, with
mobile-specific sizing so Basketball title, starter headshot/name, and icon do
not overlap. Kept the first-name/last-name stacked starter labels from
`0.4.20`. Verified desktop, tablet, and mobile geometry with a long Basketball
starter-name stress case.
Update, 2026-08-28 (0.4.23): Adjusted Manager hub starter alignment by sport.
Baseball and Hockey keep the more central starter placement. Basketball and
Football use a narrower right-side starter block anchored closer to the sport
icon, creating more space after the sport name while preserving the
side-by-side layout. Verified desktop, tablet, and mobile geometry.
Update, 2026-08-28 (0.4.24): Started the offline-only Supabase size reduction
path. Added `scripts/build_minimal_runtime_sqlite.py`, which builds a separate
local refined runtime artifact at
`raw/runtime_compact/teammatetag_runtime_minimal.sqlite` without copying raw
boxscore/game/snap rows. The compact artifact preserves the essential runtime
facts only: players, teams, player-team-seasons/card rows, headshots, position
and trait rollups, coverage markers, and a single teammate team-season matrix
row for each pair/team/season. Latest local build is 261.0 MB and contains
7,168 Baseball players / 694,446 Baseball teammate rows, 2,601 Basketball
players / 106,107 Basketball teammate rows, 4,655 Hockey players / 399,622
Hockey teammate rows, and 11,775 Football players / 1,550,846 Football
teammate rows, with 0 missing proof players and 0 missing proof teams.
Added `scripts/smoke_minimal_runtime_sqlite.py`; it passed known-link and
valid-move checks for all four sports plus Film Review generation for Baseball,
Basketball, Hockey, Football Offense, and Football Defense against the compact
local artifact. No Supabase upload or duplicate production tables were created.
Also changed Film Review generation to use the teammate matrix directly when
strict game-boxscore coverage exists, reducing dependence on bulky
appearance/stint joins before the future production swap.
Update, 2026-08-29 (0.4.25): implemented the local-first compact MLB live-season
updater. Added `scripts/update_mlb_compact_live.py`, which fetches completed
regular-season MLB box scores from the free MLB Stats API into local SQLite
under `raw/mlb_live_runtime/`, derives appearances/stints/search rows and
same-game teammate proofs locally, then uploads only compact runtime rows to
Supabase. The GitHub daily workflow now runs this compact updater with
`--upload --prune-live-staging`, so the Actions runner may temporarily gather
boxscore data but Supabase retains only refined gameplay data. Local 2026 build
at `raw/mlb_live_runtime/mlb_live_2026.sqlite`: 9.0 MB, 2,022 games with actual
player appearances through 2026-08-28, 59,801 player-game rows stored locally,
1,590 player-team-season rows, and 28,994 compact teammate proof rows, with
0 missing proof players and 0 missing proof teams. Verified Tarik Skubal's 2026
Detroit/LAN stints and strict Dodgers proof links to Shohei Ohtani, Mookie
Betts, and Freddie Freeman. Uploaded 2026 compact rows to Supabase, pruned
empty same-season `mlb_live_*` staging rows, and ran targeted `VACUUM FULL` only
on those emptied staging tables; production database size reported about 484 MB
after cleanup. Updated `scripts/build_minimal_runtime_sqlite.py` so the offline
minimal runtime compiler includes the local live MLB runtime file when present.
Latest all-sport compact artifact with MLB 2026 included:
`raw/runtime_compact/teammatetag_runtime_minimal.sqlite`, 263.6 MB, 2,780,015
teammate team-season rows, all four sport smoke checks and Film Review
generation passed.
Update, 2026-08-29 (0.4.26): tightened the local-first data contract after
the user called out stale/redundant replacement risk. The legacy direct MLB
live updater `scripts/update_mlb_live_data.py` now refuses production writes
unless `TEAMMATETAG_ALLOW_LEGACY_MLB_LIVE_UPDATER=1` is explicitly set; it
remains importable only for shared MLB Stats API helpers. Expanded
`scripts/update_mlb_compact_live.py` so the local 2026 MLB runtime file also
stores tiny derived game/season stat rollups (`home_runs`,
`strikeouts_pitched`) and builds 2026 Baseball Playoffs support rows locally
before upload. Uploads now replace compact 2026 appearances/stints/proofs,
replace same-season HR/K powerup qualifiers, upsert tiny
`mlb_player_season_stat_rollups`, update player-card/search/team-season data,
and keep `mlb_live_*` staging empty. Latest local 2026 MLB file:
`raw/mlb_live_runtime/mlb_live_2026.sqlite`, 12.8 MB, 2,023 games with actual
player appearances through 2026-08-28, 59,829 local player-game rows, 1,591
player-team-season/stat rows, 29,006 compact teammate proofs, and 6 current
2026 HR/K powerup qualifiers. Production now has 29,006 MLB 2026 proof rows,
1,591 tiny stat-rollup rows, 0 `mlb_live_*` staging rows, and reports about
487 MB database size.
Also moved Baseball Playoffs support generation into
`scripts/build_minimal_runtime_sqlite.py` instead of relying on Supabase-only
helper tables: it rebuilds `player_playoff_traits` and
`player_powerup_qualifications` locally from Lahman through 2025 plus live MLB
season-stat rollups after Lahman's max season. Latest all-sport compact
artifact is 264.0 MB with 7,389 local Baseball Playoffs trait rows and 3,259
local Baseball powerup qualification rows. Added
`scripts/audit_runtime_data_hygiene.py`; it verifies local compact data,
local MLB 2026 source/proof/stat/qualifier rows, the compact MLB workflow, and
empty Supabase MLB staging rows. The audit and compact smoke tests passed.
Remaining consistency work: NBA, NHL, and NFL live updaters still need the same
local-first compact replacement pattern before their scheduled workflows are
safe to run for future seasons.

Update, 2026-08-29 (0.4.27): added local-first compact live updaters for
Basketball, Hockey, and Football. NBA/NHL now use
`scripts/update_cross_sport_compact_live.py basketball|hockey`, which fetches
completed regular-season boxscores locally, stores player-game rows in
`raw/basketball_live_runtime/` or `raw/hockey_live_runtime/`, derives compact
appearance/stint/stat/proof rows, and uploads only runtime rows plus compact
integer-key teammate proofs when `--upload` is used. NFL now uses
`scripts/update_nfl_compact_live.py`, which builds from nflverse snap counts
into `raw/football_live_runtime/` and uploads only compact runtime/proof rows;
it no-ops cleanly until the requested `snap_counts_{season}.csv` asset exists.
The scheduled NBA/NHL/NFL GitHub workflows now call these compact updaters with
`--upload --prune-live-staging`, matching the MLB local-first updater pattern.
The old direct live scripts (`update_nba_live_data.py`, `update_nhl_live_data.py`,
and `update_nfl_live_data.py`) now refuse production writes unless an explicit
legacy override env var is set, preventing accidental bulky staging/proof writes
to Supabase. `scripts/build_minimal_runtime_sqlite.py` now attaches future
Basketball/Hockey/Football live runtime DBs and folds their compact catalog,
coverage, headshot, stat, and teammate-proof rows into the minimal offline
runtime build without copying raw game/player-game/snap staging. Verified
legacy-script blocking, compact updater offseason no-ops, and
`scripts/audit_runtime_data_hygiene.py`; the fresh all-sport compact runtime is
264.0 MB with 26,420 players, 144,978 player-team-season rows, and 2,780,027
compact teammate proof rows. Supabase hygiene audit reports database size about
487 MB, so quota remains tight but the scheduled update paths are now guarded.

Update, 2026-08-29 (0.4.28): added the Baseball pitcher-only teammate exception
to `game/engine.py`. Under strict same-game coverage, regular Baseball links
still require a shared regular-season game by default, but if both players have
`games_pitched > 0` for the same team-season, they now count as teammates even
when they never appeared in the same game. This fixes starter-starter staff
links such as Clayton Kershaw/Zack Greinke on the Dodgers from 2013-2015
without expanding the compact proof table. Verified locally against the compact
runtime: `get_shared_seasons(kershcl01, greinza01)` returns `LAN` 2013, 2014,
and 2015, and Manager validation accepts `Kershaw -> Zack Greinke`.
Cleanup direction: the guarded legacy direct updaters are temporary. They
currently remain only because compact updater scripts import source-fetching
helpers/constants from them. Preferred next cleanup is to move those helpers
into neutral fetch/client modules, update compact scripts to import those, then
delete the old direct-write scripts instead of keeping guard/tripwire files as
long-term backups.

Update, 2026-08-29 (0.4.29): completed the live-data cleanup pass. Extracted
the source-fetching/date/parsing helpers needed by compact updaters into
`scripts/live_mlb_client.py`, `scripts/live_nba_client.py`, and
`scripts/live_nhl_client.py`; `update_mlb_compact_live.py` and
`update_cross_sport_compact_live.py` now import those clean clients instead of
legacy direct writers. Deleted obsolete direct-to-Supabase live scripts and
one-time heavy Postgres migration/import loaders, including the old MLB/NBA/NHL
/NFL live writers, historical proof importers, baseline migration scripts, and
old playoff loader scripts that are now replaced by local compact runtime
generation. Removed tracked stale NFL Game Book audit CSVs from `logs/`.
Replaced stale live-data docs with the current local-first compact plan and
deleted the old cross-sport deployment doc. `audit_runtime_data_hygiene.py` now
verifies those legacy scripts stay deleted. Verified active compact updater
no-op runs, Python compile, all-sport compact smoke tests, and the full hygiene
audit. Note: two untracked one-off retry files remain locally under `logs/`
because the shell blocked deletion; they are not committed and are not part of
the active loadout.

Update, 2026-08-29 (0.4.30): continued cleanup after a repo bloat audit. Removed
unused tracked static font trees under `web/static/fonts/*/static`; the CSS only
references the Sour Gummy variable fonts and the four Google Atkinson files.
Also removed tracked emergency Supabase purge/trim scripts, their SQL helpers,
and the stale additive Baseball history migration script. These were not part
of the active compact loadout and could encourage future direct/destructive
production operations. The top deployment policy now names the compact-only
runtime approach instead of referencing deleted emergency scripts.

## Current user experience

Update, 2026-08-28 (Football 2000-2012 Game Book gathering): added and cleaned
`scripts/build_nfl_gamebook_teammates.py` to gather pre-snap-count Football
participation data from NFL Game Book PDFs. The script uses nflverse
`games.csv` for the 2000-2012 regular-season schedule, builds modern NFL.com
game URLs first, falls back to official NFLGSIS Gamebook paths by schedule
GSIS id when the modern page lacks a PDF, and supports explicit PDF overrides
for known edge cases. It validates every PDF against the scheduled teams before
parsing so wrong-but-valid fallback PDFs cannot be imported. The parser reads
first-page `Lineups` and `Substitutions`, handles inherited substitution
positions and hybrid labels such as `DT-LS`, excludes `Did Not Play`/`Not
Active`, and resolves abbreviated Game Book names to app Football IDs by
team/week/jersey, unique player-registry fallback, and tracked manual
corrections in `scripts/data/nfl_gamebook_manual_corrections.csv`. Final local
clean build at `raw/nfl_game_teammates/nfl_gamebook_teammates.sqlite`: all
3,312 regular-season games from 2000-2012 are `ok`, 283,652 stored participant
appearances are resolved, 6,282 players appear, 0 Game Books are missing, and
0 parsed entries are unresolved. Three contradictory Game Book rows are
intentionally excluded in the manual correction file: `B.DeMarco` in
`2000_02_CLE_CIN`, `C.Clemons` in `2003_07_WAS_BUF`, and `V.Vaughn` in
`2006_01_SF_ARI`, because public roster/transaction evidence conflicts with
counting them as active regular-season participants. Audit CSVs under
`logs/nfl_gamebook_audit/` now show full 2000-2012 coverage and zero unresolved
players. Production import completed on 2026-08-28 using
`scripts/import_nfl_gamebook_teammates_to_postgres.py`: 414 team-seasons,
6,282 players, 3,312 games, 283,652 player-game appearances, 24,688
player-team-season rollups, 682,167 compact teammate proof rows, and all 13
season keys from 2000-2012 marked `game_boxscore`. The shared Football importer
now has a `--proofs-only` mode, a `--prune-live-after-refresh` mode for
historical imports, and streams compact proof rows from local SQLite with
Postgres `COPY`, avoiding Supabase temp-disk failures from large in-DB
self-joins. Follow-up still needed once Supabase SQL connections recover and
storage has been trimmed:
run `python scripts\import_nfl_snap_teammates_to_postgres.py --season-start
2013 --season-end 2025 --proofs-only` so the compact `sport_teammates` table
also contains the modern snap-count seasons. Gameplay can already validate
2013-2025 through `sport_live_player_games`; this follow-up is for compact proof
table consistency. Supabase was refusing new SQL connections after the first
attempt hit temp disk limits (`No space left on device`), but the 2000-2012 Game
Book import had already committed and verified before the connection issue.

Update, 2026-08-27 (0.4.19): moved Football to strict same-game snap proof for
covered modern seasons. Added `scripts/build_nfl_snap_teammates.py`, which
downloads/caches nflverse snap-count CSVs, maps PFR snap IDs to the app's
Football IDs through the nflverse player registry plus
`scripts/data/nfl_pfr_manual_id_overrides.csv`, and builds the local compact
proof source `raw/nfl_game_teammates/nfl_snap_teammates.sqlite`. Final local
2013-2025 build: 3,407 regular-season games, 310,466 player-game snap
appearances, 7,089 players, and 9 remaining PFR-only players backfilled as
`nfl_pfr:*` identities. Added
`scripts/import_nfl_snap_teammates_to_postgres.py` and ran it against
production. Production Football now has strict `game_boxscore` coverage for
2013-2025 with 3,407 games, 310,466 player-game rows in
`sport_live_player_games`, and 28,233 player-team-season rollups rebuilt from
snap appearances. Football links in those seasons are valid only if both
players recorded at least one offensive, defensive, or special-teams snap for
the same team in the same regular-season game. Seasons 2002-2012 intentionally
remain legacy `stint_range` because nflverse snap-count assets do not provide
full game-level snap rows for those seasons. The runtime was adjusted so sports
with partial `game_boxscore` coverage combine exact proof rows for covered
seasons with legacy fallback only for uncovered seasons. Added
`scripts/update_nfl_live_data.py` and `.github/workflows/update-nfl-live-data.yml`;
the workflow runs daily at 11:25 UTC and no-ops until the current-season
nflverse snap-count file exists. A 2026 dry-run no-opped because
`snap_counts_2026.csv` has not been published yet; a 2025 dry-run rebuilt
272 games and 25,393 snap appearances. Production smoke confirmed
Mahomes/Kelce via shared Chiefs games from 2018-2025. Bumped visible app
version to `0.4.19`.

Update, 2026-08-27 (0.4.18): added Basketball daily live-data updating and
tightened strict proof enforcement across cross-sport gameplay. The shared
`game.engine.get_shared_seasons` path and Film Review `_sport_link_allowed`
now use `sport_teammates` for any sport/season with
`sport_teammate_stint_coverage.coverage_type='game_boxscore'`, not only
Hockey. This means Basketball runtime validation now follows the intended
strict proof table: two players count only when both logged positive minutes
for the same NBA team in the same regular-season game. Added
`scripts/update_nba_live_data.py`, which reads ESPN scoreboard/summary
boxscores for completed regular-season games, maps ESPN athlete IDs through
`raw/nba_identity/espn_to_nba_crosswalk_auto.csv`, stages rows in
`sport_live_game_imports`/`sport_live_player_games`, refreshes Basketball
`sport_appearances`, `sport_player_stints`, `sport_teammates`, coverage, player
card/search years, career games, teammate counts, and ESPN headshot URLs.
Brand-new players not yet in the ESPN->NBA crosswalk are temporarily inserted
as `nba_espn:<id>` with ESPN headshots so live gameplay remains complete; the
script logs those names for later canonicalization to NBA person IDs. Added
`.github/workflows/update-nba-live-data.yml`, scheduled daily at 10:55 UTC
with manual dispatch options for season and season-to-date backfill. Dry runs:
the current offseason/default 2025 window found 0 games; 2025-10-21 found 2
completed regular-season games and 39 positive-minute appearances, with two
temporary ESPN-backed newcomers (Brooks Barnhizer and Will Richard). Production
Basketball remains at 112,959 strict proof rows across season keys 2000-2025
until the next real/imported game window runs. Bumped visible app version to
`0.4.18`.

Update, 2026-08-27 (0.4.17): implemented strict Baseball teammate validation
from MLB StatsAPI same-game boxscore proofs. Added
`scripts/build_mlb_game_teammates.py`, which builds local
`raw/mlb_game_teammates/mlb_game_teammates_v2.sqlite` from cached
`raw/mlb_statsapi` regular-season schedules/boxscores, filtering to players
with batting, pitching, or fielding evidence of actually appearing. Final local
historical counts for 2000-2025: 61,817 regular-season game records,
1,770,477 player-game appearances, 694,446 player-pair/team-season proof rows,
and 0 unmapped MLBAM player audit rows. Added
`scripts/import_mlb_game_teammates_to_postgres.py` and ran it against
production Supabase. Production Baseball now has 796,142 rows in
`mlb_teammate_game_proofs`: 694,446 historical proofs for 2000-2025 plus
101,696 live 2026 proofs derived from `mlb_live_player_games`. All 27 Baseball
season keys from 2000 through 2026 are marked `game_boxscore` in
`teammate_stint_coverage`, with 0 orphan proof player IDs. Runtime Baseball
links now require a proof row when a season has game-boxscore coverage; the
old stint-range path remains only as fallback for uncovered dev/local seasons.
Smoke checks confirmed Trout/Ohtani on the Angels and Judge/Soto on the 2024
Yankees through the proof table. A production audit found 328,171 old
same-team-season Baseball pairs that lack a same-game proof and therefore no
longer count once this code is deployed. `scripts/update_mlb_live_data.py` now
refreshes current-season `mlb_teammate_game_proofs` after each live import so
future MLB game days keep strict proofs current automatically. Bumped visible
app version to `0.4.17`.

Update, 2026-08-27 (Basketball strict proof investigation): started the
Basketball game-level teammate-proof pass after Hockey was completed. Added
`scripts/build_nba_game_teammates.py`, which can build a local
`raw/nba_game_teammates/nba_game_teammates.sqlite` proof DB from the local
NBA-ID `raw/nba_kaggle/PlayerStatistics.csv` by filtering to regular season,
positive minutes, official NBA franchises, and same-game/same-team player
pairs. First local build produced 31,181 regular-season games, 641,918
positive-minute appearances, and 115,328 teammate/team-season proof rows.
However, validation showed that this NBA-ID source is short for at least recent
seasons (`2023` has 1,164 games and `2024` has 1,225 games), while the local
SportsDataverse/ESPN `raw/nba/player_box_*.csv` files have expected recent
regular-season counts (`2023` 1,230, `2024` 1,232, `2025` 1,231 after
exhibition-team filtering). Do not import the NBA-ID proof DB to production as
the final Basketball truth source without filling those gaps. Recommended next
Basketball data path: use SportsDataverse/ESPN player boxscores for historical
proofs because they are free, already local, daily-refreshed upstream during
NBA season, and complete in recent seasons; then solve the ESPN-athlete-id to
current TeamMateTag/NBA-id mapping or intentionally migrate Basketball runtime
identities to ESPN IDs with matching ESPN headshots.
Follow-up, 2026-08-27: added `scripts/audit_nba_espn_id_consistency.py` to
compare ESPN athlete identities against NBA person IDs using normalized names
plus season/team footprints. Initial 2002-2025 audit found 2,471 ESPN
Basketball athletes, 2,486 NBA-ID source players, and wrote review artifacts
under `raw/nba_identity/`: 1,640 auto-mapped by footprint, 703 auto-mapped by
unique normalized name, and 128 still unmatched/alias-needed. Added
`scripts/build_nba_espn_game_teammates.py` to build strict Basketball proofs
from SportsDataverse/ESPN CSVs using the safe auto crosswalk only. Initial
build produced 28,766 regular-season games, 587,656 mapped positive-minute
appearances, and 103,048 teammate/team-season proof rows, while skipping 7,361
played rows from unresolved ESPN identities. The unresolved list is saved at
`raw/nba_game_teammates/nba_espn_unmapped_players.csv`; it includes real
gameplay-relevant players such as Nene, Darrell Armstrong, Ronald Murray, Goga
Bitadze, KJ Martin, Yi Jianlian, Steve Smith, and Didier Ilunga-Mbenga, so do
not import Basketball strict proofs to production until the 128-player alias
tail is resolved or an intentional ESPN-ID migration is chosen. SportsDataverse
is useful for Basketball and maybe Football, but should not replace the locked
official NHL API proof DB or MLB official-data path as the global source of
truth.
Follow-up, 2026-08-27 (Basketball ID gaps resolved locally): added tracked
verified alias overrides at `scripts/data/nba_espn_manual_id_overrides.csv`
and improved `scripts/audit_nba_espn_id_consistency.py` so it compares
adjacent season labels between sources and recognizes conservative public-name
aliases. The identity audit now resolves all 2,471 ESPN Basketball athletes:
2,363 by footprint and 108 by verified manual override, with 0 review/unmatched
rows in the generated audit. Rebuilt
`raw/nba_game_teammates/nba_espn_game_teammates.sqlite`; final local strict
Basketball proof counts are 28,766 regular-season games, 594,986 stored mapped
positive-minute appearances, and 106,107 teammate/team-season proof rows for
2002-2025. `raw/nba_game_teammates/nba_espn_unmapped_players.csv` now has 0
rows. The remaining 406 skipped team rows are exhibition/All-Star teams such as
Team LeBron, Team Giannis, East/West All-Stars, USA/World, Team Shaq, and Team
Chuck, which should stay excluded. Next production step is to write/import the
Basketball Postgres loader mirroring Hockey: backfill any missing proof players
from the ESPN/NBA crosswalk, refresh Basketball appearance/stint/card rollups,
load `sport_teammates`, and mark Basketball 2002-2025 coverage as
`game_boxscore`.
Follow-up, 2026-08-27 (Basketball strict proofs live): added
`scripts/import_nba_espn_game_teammates_to_postgres.py` and ran it against
production Supabase. Basketball now uses strict same-game regular-season proof
rows for covered seasons 2002-2025. Import source:
`raw/nba_game_teammates/nba_espn_game_teammates.sqlite` from SportsDataverse/
ESPN player boxscores plus the verified ESPN->NBA identity crosswalk. The
production import backfilled 35 missing Basketball proof players on first run,
then reran cleanly with no missing proof players. Final production counts:
106,107 Basketball rows in `sport_teammates`, 0 unmapped/orphan proof rows, 24
Basketball `game_boxscore` coverage seasons from 2002 through 2025, while 2000
and 2001 intentionally remain `stint_range` because the SportsDataverse NBA
player-box files begin at 2002. Production smoke checks showed valid strict
proofs for LeBron James/Dwyane Wade on Miami 2011-2013, Kevin Durant/Stephen
Curry on Golden State 2017-2019, Nene Hilario/James Harden on Houston
2017-2019, and Kenyon Martin Jr./James Harden on Houston 2021. Verified alias
names were applied so rows such as Goga Bitadze and Nene Hilario display
correctly; suffix parsing was corrected so Kenyon Martin Jr. has last key
`Martin`.
Follow-up, 2026-08-27 (Basketball 2000-2001 gap filled): clarified Basketball
season keys: `2025` means the 2025-26 NBA season. SportsDataverse/ESPN remains
the preferred Basketball source for 2002-2025, but it starts at season key
2002, so `scripts/import_nba_legacy_game_teammates_to_postgres.py` now imports
strict same-game proof rows for the 2000-01 and 2001-02 gap from the local
NBA-ID `raw/nba_game_teammates/nba_game_teammates.sqlite` build. That legacy
source has exactly 1,189 games for each of 2000 and 2001, every stored game has
two teams, and it uses NBA person IDs directly. Production import completed:
2,378 legacy regular-season games, 47,369 player-game appearances, and 6,852
proof rows imported for 2000-2001; 11 missing old short-stint players were
backfilled; 0 unmapped proof rows. Basketball production now has 112,959 strict
`sport_teammates` rows, 0 orphan proof rows, and `game_boxscore` coverage for
all 26 season keys from 2000 through 2025. The ESPN importer was also tightened
so future reruns delete/reload only its covered season range rather than all
Basketball proof rows, preserving the legacy gap import.
Follow-up, 2026-08-27 (Basketball stale-shell cleanup): added
`scripts/cleanup_basketball_unplayed_players.py` and ran it against
production. It removes only Basketball player shells with no
`sport_appearances` and no `sport_teammates` proof participation, plus their
search/image/headshot/trait dependent rows. Cleanup removed 135 old unplayed
Basketball player shells. Final production checks after cleanup: 2,477
Basketball players, 14,321 Basketball appearance rows, 14,321 matching stints,
112,959 strict Basketball teammate proof rows, 0 players/search rows without
appearances, 0 orphan proof rows, and 0 Basketball All-Star/exhibition teams in
`sport_teams`.

Update, 2026-08-27 (0.4.16): implemented strict Hockey teammate validation
from the completed official NHL game-level proof database. Hockey links now use
`sport_teammates` rows when `sport_teammate_stint_coverage.coverage_type` is
`game_boxscore`, meaning two Hockey players count as teammates only when both
appeared for the same NHL team in at least one completed regular-season
boxscore with TOI greater than zero. Added
`scripts/import_nhl_game_teammates_to_postgres.py` to copy the local proof DB
into Supabase, map official `nhl:<id>` rows to canonical production Hockey
players by player id or external id, mark strict coverage for season keys
2000-2025, and refresh Hockey teammate counts. Film Review uses the same strict
proof table through `_sport_link_allowed`; non-Hockey sports and Hockey dev DBs
without `game_boxscore` coverage continue to fall back to existing appearance
logic. Bumped visible app version to `0.4.16`.
Production import completed on 2026-08-27. Initial import left 175 source proof
rows unmapped because 8 recent short-stint/call-up players were missing from
production: Nolan Allan, Graeme Clarke, Matthew Stienburg, Pierrick Dube, Logan
Morrison, Cameron Butler, Aku Raty, and Frederic Brunet. The importer now
backfills missing proof players from the local official boxscore DB, using NHL
landing pages for full names, then reloads the proof graph. Final production
counts: all 399,622 Hockey strict teammate rows loaded into `sport_teammates`,
0 unmapped proof rows, and game-boxscore strict coverage marked for 26 season
keys from 2000 through 2025. Live validation confirmed Byfield -> Dubois is
valid on `LAK 2023`, while a loose same-team-season Hockey pair without a
strict proof now returns `not_teammate`. The daily NHL live updater now
refreshes same-game strict teammate proof rows from `sport_live_player_games`
after every import and keeps Hockey coverage marked as `game_boxscore`.
After playtesting TJ Brodie, production Hockey card data was found stale for
some post-2022 players because strict proof rows had been imported but
card-facing `sport_appearances` rollups still came from older sources. The
proof importer now also refreshes all official Hockey appearance, stint, team,
position, player final-year, and searchable career-game rollups from the same
local game-level DB before loading proofs. Production was refreshed: Brodie now
has Toronto season 2023 (78 games, 2023-10-11 through 2024-04-17) and Chicago
season 2024 (54 games, 2024-10-08 through 2025-03-01), so cards should show
`2023-24` Leafs and `2024-25` Blackhawks.
Final cleanup pass removed the remaining stale Hockey card/search data from
production: first 114 stale appearances and 26 obsolete non-official `hdb:*`
players, then a follow-up removed 35 more official-ID appearance artifacts and
31 empty official player shells that had no official game-level appearance and
no strict proof rows. Final checks: 0 non-`nhl:*` Hockey players, 0 unplayed
official Hockey shells, 0 Hockey appearance rows outside the official
game-level DB for 2000-2025, and all 399,622 strict proof rows still loaded.

Update, 2026-08-25 (0.4.15): corrected the Atkinson zero again after comparing
the user-visible result with the actual Google Fonts build. The ZIP/GitHub
variable font includes a `"zero"` OpenType alternate named `zero.zero`, but that
alternate is a dotted zero; enabling it caused the wrong glyph. The hand-drawn
custom slash was also too heavy. Replaced numeric font files with the four
Google-served Atkinson Hyperlegible Mono TTFs
(`AtkinsonHyperlegibleMono-Google-Regular/Bold/Italic/BoldItalic.ttf`), removed
the experimental custom and variable Atkinson files from active assets, and
removed `"zero"` feature forcing so the clean default Google slashed zero is
used. Bumped visible app version to `0.4.15`.

Update, 2026-08-25 (0.4.14): corrected the Atkinson numeric font again after
playtesting showed the prior `zero.zero` glyph was a dotted zero, not the
desired slashed zero. Generated new custom static semibold font files
`AtkinsonHyperlegibleMono-TMTSlashedNumbers.ttf` and
`AtkinsonHyperlegibleMono-TMTSlashedNumbersItalic.ttf` by drawing a diagonal
slash into both the normal `zero` and `zero.zero` glyphs, then updated CSS to
load those files for all numeric UI. Removed the earlier
`AtkinsonHyperlegibleMono-TMTNumbers*` files to avoid the dotted-zero variant.
Bumped visible app version to `0.4.14`.

Update, 2026-08-25 (0.4.13): made the Atkinson numeric swap robust by creating
custom local Atkinson font files where the normal `0` codepoint maps directly
to Atkinson's `zero.zero` glyph. CSS now loads
`AtkinsonHyperlegibleMono-TMTNumbers.ttf` and
`AtkinsonHyperlegibleMono-TMTNumbersItalic.ttf` for TeamMateTag numeric
surfaces, so the slashed-zero appearance no longer depends on browser support
for the `"zero"` OpenType feature. Bumped visible app version to `0.4.13`.

Update, 2026-08-25 (0.4.12): forced Atkinson Hyperlegible Mono numerals more
explicitly after playtesting showed zeros did not match the Google Fonts
slashed-zero sample. Added global `font-feature-settings: "zero" 1` and a final
numeric override for timers, Film Review stats, feedback timers, player-card
career years, team-season stint labels, autocomplete years, lineup numbers,
archive numbers, role labels, and the app version pill. These numeric surfaces
now prefer Atkinson directly with `font-variant-numeric: slashed-zero
tabular-nums` and `"zero"`/`"tnum"` OpenType features. Bumped visible app
version to `0.4.12`.

Update, 2026-08-25 (0.4.11): adjusted CSS line-height and small vertical
padding for the new Sour Gummy/Atkinson font pairing so text does not sit low
or get clipped in tight UI. Player-card names, launch-tile names/status text,
Film Review tile labels, hub headings, start-card headings, and modal headings
now get extra vertical breathing room while preserving the one-line player-card
name rule. Bumped the visible app version to `0.4.11`.

Update, 2026-08-25 (0.4.10): kept Sour Gummy as the site personality font but
replaced the numeric glyphs with the user-provided Atkinson Hyperlegible Mono
package. Removed the mistakenly bundled `web/static/fonts/carter-one/` assets,
added `web/static/fonts/atkinson-hyperlegible-mono/`, and changed the active
global CSS stack to `TeamMateTag Font`, a `unicode-range` composite where
digits `0-9` come from Atkinson and non-digits come from Sour Gummy. Existing
monospace UI snippets now prefer Atkinson too. Bumped the visible app version
to `0.4.10` so static CSS cache busting picks up the number-font change.

Update, 2026-08-25 (data tooling): started the local-first game-level teammate
proof project, beginning with Hockey. Added
`scripts/build_nhl_game_teammates.py`, which uses the free official NHL web API
club season schedules plus gamecenter boxscores to cache completed
regular-season games locally and build
`raw/nhl_game_teammates/nhl_game_teammates.sqlite`. The local database stores
actual player-game-team appearances with TOI greater than zero, then derives
`nhl_teammate_game_proofs` where two players are teammates only if both appeared
in the same regular-season game for the same team. This is the intended strict
source for future Hockey gameplay validation and compact production imports.
Recommended background run:
`python -u scripts/build_nhl_game_teammates.py --season-start 2000
--season-end 2025 --workers 1 --request-sleep 2.5 --progress-every 100`.
The script is resumable via local response cache, skips already stored games,
has a lock file, and supports `--game-id` for targeted proof tests.
On 2026-08-26 the builder was adjusted after a long run appeared frozen at
roughly 11,200 logged boxscores while the response cache continued advancing.
The importer now uses a bounded rolling queue instead of submitting every
pending boxscore to the executor at once, so completed games are committed and
logged steadily. If an older run is still stuck with cache files growing but DB
counts/log output not moving, stop it, remove the stale
`raw/nhl_game_teammates/cache/build.lock` if present, pull `main`, and restart;
already cached responses and already stored games will be reused.
It also retries transient `requests` network/DNS failures such as
`getaddrinfo failed`, logging them as `NETWORK_RETRY`, because home-network or
DNS hiccups should not end a multi-hour build.
The resumed Hockey proof build completed on 2026-08-27. Final local SQLite
counts in `raw/nhl_game_teammates/nhl_game_teammates.sqlite`: 30,222 official
regular-season games for season keys 2000-2025, 1,152,614 player-game
appearances, and 399,622 strict player-pair/team-season proof rows. Season
2004 correctly has 0 games because of the 2004-05 NHL lockout; season key 2025
represents the completed 2025-26 regular season. A targeted validation found
Quinton Byfield/Pierre-Luc Dubois proofed on `LAK` season 2023 with 80 shared
regular-season games and first proof game `2023020008` on 2023-10-11.

Update, 2026-08-25 (0.4.08): fixed a Hockey Manager Mode data miss surfaced
by Quinton Byfield -> Pierre-Luc Dubois. Production had Byfield on `LAK 2023`
but incorrectly had Dubois on Washington for 2023/2024 due older hockey source
rows; targeted official NHL repair now gives Dubois `Los Angeles Kings 2023-24`
and `Washington Capitals 2024-26`, and the actual production move validates as
`valid` with `Los Angeles Kings 2023-24`. Added
`scripts/repair_nhl_official_appearances.py`, which repairs NHL appearances and
strict stint ranges from the free official NHL player landing/game-log APIs for
targeted players or broader future sweeps. Player-card/search career ranges now
display cross-year sports through the ending calendar year, so active 2025-26
Hockey/Basketball/Football players show `2026` instead of stopping at stored
season key `2025`.
Follow-up audit showed the issue is not isolated: a bounded sample of active
hockey players (`--min-final-year 2025 --season-since 2020 --season-through
2024 --limit 25`) found 10/25 with official NHL team-season set differences.
A longer production repair sweep for active players began and repaired roughly
155 players before being stopped because it was too slow for an interactive
turn. Continue with a controlled/background run of:
`python scripts/repair_nhl_official_appearances.py --all --min-final-year 2025
--season-since 2020 --season-through 2024 --sleep 0.01 --progress-every 25`,
then rerun the matching
`--audit` command to confirm remaining differences. Keep `season-through 2024`
so the 2025-26 live updater remains the source of truth for current-season rows.
The repair script supports local response caching under
`raw/nhl_official_repair`, `--offset`, and `--skip-provenance`, so interrupted
runs can resume instead of refetching completed players. For the broader
2000-to-now eligibility sweep, use a slow/background run with `--season-since
2000 --season-through 2025 --workers 1 --sleep 1.25 --stint-mode multi-team
--only-different --skip-provenance` and monitor its log. `--only-different`
audits each player first and skips DB rewrites when official team-season rows
already match, so progress distinguishes true changed players from rows merely
rewritten. `--stint-mode multi-team` uses official season totals for every
player-season and fetches exact game-log stint dates only for seasons where the
player had multiple NHL teams, which is the efficient trade-link cleanup. Use
`--stint-mode all` for the slowest/strictest full exact date rebuild. The script
also normalizes accents in official team names such as `Montréal Canadiens` and
skips players with no official rows in-window rather than deleting their data.
After playtesting, the NHL API returned long 429 `Retry-After` windows even at 2
workers because the initial 8-worker attempt had already triggered throttling.
Wait for the throttle window to cool down before restarting; only raise workers
after a small batch runs without 429s.

Update, 2026-08-25 (0.4.07): fixed the remaining Manager Mode startup freeze
introduced by the 0.4.05 player-card stint ordering change. The card renderer
now accepts both single `label` stints and array `labels` stints, so drawing the
first Manager card no longer throws `Cannot read properties of undefined
(reading 'length')`. This restores the opening countdown, timer, and guess input
across Baseball, Basketball, Hockey, and Football Manager Mode.

Update, 2026-08-25 (0.4.06): fixed Manager Mode startup freezing when a browser
sent an invalid/stale `guest_id`. Baseball and sport Manager new-game endpoints
now validate guest ids before querying UUID columns; invalid values are ignored
and the game starts anonymously instead of returning a 500 that leaves the
loading card disabled.

Update, 2026-08-25 (0.4.05): changed player-card team-stint row ordering.
Card backgrounds still use the top three teams by games, but the visible stint
labels now read chronologically: the left column fills from oldest to newest
first, then any remaining teams continue down the right column. This removes the
back-and-forth/non-chronological feel on well-traveled player cards.

Update, 2026-08-25 (0.4.04): improved Manager Mode correct-guess feedback
across sports. Valid moves now say `TeamMates on:` with the requested colon.
When a link has more than four shared team-seasons, the old static `+x more`
pill is now a clickable `+x More` button. Toggling it expands the feedback area
with an additional row of the hidden shared team-seasons; clicking again hides
them. The expanded row resets automatically on the next rendered move so the
search/feedback card returns to its compact height after the next player is
played.

Update, 2026-08-25 (0.4.03): corrected cross-year sport player-card stint
labels. Hockey, Basketball, and Football cards now show single seasons as
`2025-26` instead of `2025`, and multi-season ranges as compact season spans
like `2007-20` instead of `2007-2020`. This fixes confusing cards such as
Jonathan Toews showing `Winnipeg Jets 2025` even though the underlying stint
ran from 2025-10-09 through 2026-04-16. Toews' Blackhawks comma/gap remains
intentional because NHL's player landing data has Chicago rows for 2019-20 and
2021-22, but no 2020-21 regular-season row.

Update, 2026-08-25 (0.4.02): removed All-Star/exhibition team memberships from
production data and added guardrails so they do not return. MLB live imports now
request/filter regular-season games only, fixing cases like Mike Trout showing
`American League All-Stars 2026`. NBA local builders, cleanup, Kaggle import,
and cross-sport migration now exclude All-Star/Rising Stars/`Team ...`/World/
OGs/Stripes exhibition teams, fixing cases like Matas Buzelis showing `Team
Vince 2025`. Ran `scripts/remove_exhibition_memberships.py` against production:
removed 61 Baseball exhibition appearances from 2 team-seasons, 1 MLB live
exhibition game, and 29 cross-sport exhibition appearances from 12 team-seasons.
Verification found no remaining exhibition memberships matching those patterns;
Mike Trout 2026 showed only `Los Angeles Angels`, and Matas Buzelis 2025 showed
only `Chicago Bulls`.

Update, 2026-08-25 (0.4.01): confirmed MLB live data is set up for automatic
daily GitHub Actions updates via `.github/workflows/update-mlb-live-data.yml`
at `10:20 UTC`, using the repo `DATABASE_URL` secret. Added the matching NHL
live-data foundation: `scripts/update_nhl_live_data.py`, generic cross-sport
live staging tables (`sport_live_game_imports` / `sport_live_player_games`),
and `.github/workflows/update-nhl-live-data.yml` scheduled daily at `10:45 UTC`.
The NHL importer uses the free public NHL web API schedule and gamecenter
boxscore feeds, imports only completed regular-season games, excludes goalies
with `00:00` TOI, refreshes hockey `sport_appearances`, strict game-date
stints, current-season goals/assists/points traits, positions, and search rows.
Production was seeded for the 2025-26 NHL season on 2026-08-25: 1,312 unique
regular-season games, 49,998 player-game rows, 1,123 live player/team
appearance pairs, 1,038 current-season trait rows, and 1,038 searchable live
players.

Update, 2026-08-23 (0.4.00): started the live-season data foundation. Added
`scripts/update_mlb_live_data.py`, a production Postgres MLB importer that uses
the free public MLB Stats API schedule and boxscore feeds to store idempotent
game-level appearance rows, roll them into `appearances`, refresh current-season
player stints from actual game dates, and add new `mlbam_<id>` players to search.
Added `mlb_live_game_imports` / `mlb_live_player_games` to the Postgres schema,
documented the multi-sport data plan in `docs/live_season_data_plan.md`, and
added a daily/manual GitHub Actions workflow for the MLB updater. Production was
seeded for 2026 season-to-date on 2026-08-23: 2,326 unique MLB games, 74,602
player-game rows, 4,068 current-season player/team appearance rows, and 3,475
searchable live players.

Update, 2026-08-23 (0.3.98): scaled the root homepage launch tiles up again.
Sport/mode names, bottom status copy, tile heights, and icons are larger, with
extra right-side padding and mobile caps to avoid icon/text overlap.

Update, 2026-08-23 (0.3.97): enlarged the bottom status/description copy on
the eight root homepage launch tiles and changed the Playoffs tile status to an
explicit three-line stack: `Powerups`, `and Win`, `Conditions`.

Update, 2026-08-23 (0.3.96): enlarged the primary sport/mode names on the root
homepage launch tiles so they take up more of each button while preserving the
bottom-left status text and icon spacing.

Update, 2026-08-23 (0.3.95): improved root homepage launch tile readability.
Added black outline-style shadows to the white tile labels/status text, reduced
status copy size slightly, moved the icon area farther right, added more
right-side text padding, and constrained the Playoffs status so `Powerups and
Win Conditions` can wrap cleanly instead of overlapping its icon.

Update, 2026-08-23 (0.3.94): restored the root homepage launch tile status
copy, such as `Hit the Field`, to the bottom-left of each button after the
recent smoky tile styling accidentally centered/moved it.

Update, 2026-08-23 (0.3.93): adjusted the root homepage launch tiles after
playtesting the smoky background. The tiles now keep the smoky style but use
more light/dark variation from each tile's color, with thicker default colored
borders and an even bolder hover border.

Update, 2026-08-23 (0.3.92): corrected the root homepage launch tile texture
again. Removed the diagonal/repeating texture entirely and replaced it with a
soft smoky color wash. Colored borders remain, and hover now thickens the border
to make the selected tile feel more active without changing text/icon placement.

Update, 2026-08-23 (0.3.91): adjusted the root homepage launch tiles again
after playtesting. The 0.3.90 version was too bright, moved the status text into
a pill, and made the icons too heavy. The final cascade now uses smoky color
surfaces with a thicker border, restores the lighter icon line weight, and lets
the lower status text sit naturally again.

Update, 2026-08-23 (0.3.90): corrected the root homepage launch tile polish
after playtesting. Version 0.3.89 made the eight main buttons too smoky and
reduced their vibrant color/readability. The final cascade now restores the
colorful tile surfaces with a brighter textured treatment, stronger white icon
contrast, and darker translucent status/name support for readability.

Update, 2026-08-23 (0.3.89): polished the eight root homepage launch tiles.
The existing sport/mode color identities are preserved, but the flat color-block
feel has been replaced with smoky layered surfaces, a colored top edge, subtle
diagonal texture, stronger borders, improved hover glow, and icon/status
treatments that better match the newer game/profile/film aesthetics.

Update, 2026-08-23 (0.3.88): refined the Playoffs powerup deck again. The
dropdown summary is centered and no longer leaves the label awkwardly left
aligned, the separate `One Use Each Game` row was folded into the `Your
Powerups` line, each usable powerup button now includes a short description of
what it does, and the opponent powerup scouting strip is centered under the
usable controls.

Update, 2026-08-23 (0.3.87): tightened the Playoffs powerup panel again after
playtesting. When opened, Your Powerups now span the full turn-card width as a
four-across desktop control deck with larger chips, bigger icons, and wrapping
labels/states so text does not get clipped. Opponent Powerups now sit as a
compact scouting strip below instead of reserving a large right-side column that
left dead horizontal space.

Update, 2026-08-23 (0.3.86): continued the broad polish pass. Profile and
Friends now use a wider dashboard layout with stronger stat cards, request
sections, friend rows, and leaderboard rows. The stale Friends line that said
friend challenges start Division Rivalry right away was replaced with neutral
add-friend copy. Film Review archive helper text was removed, in-game archive
rows now share the same subdued status treatment as the hub, and Film Review
lineup graphics collapse by default each time a review is opened or resumed.
Playoffs powerups now use a full-width centered summary button, a wider usable
powerup grid, a smaller opponent strip, and activation feedback that reminds the
player what the chosen powerup does.

Update, 2026-08-23 (0.3.85): hid Privacy and Terms from visible footers while
leaving their routes/templates available for later. Completed the next broad UI
polish pass: Playoffs in-game win-condition and powerup panels are denser and
more mobile-friendly, Profile/Friends copy and cards follow the worksheet
capitalization/aesthetic more closely, Film Review archive rows include a date
column with clearer action/status grouping, and mode-hub archive dropdowns say
`Choose Tape...`.

Update, 2026-08-23 (0.3.84): completed a support-page aesthetic sweep after
the Film Review sport graphics were accepted for now. Contact, Privacy, Terms,
Reset Password, and the local Headshot Audit utility now use the current smoky
app background, colored/top-accent panels, tighter 8px card radii, clearer form
surfaces, and worksheet-style capitalization polish where the old utility copy
was still visibly plain.

Update, 2026-08-23 (0.3.83): separated the Football Film Review offensive
outside WRs from SLOT/TE by tucking SLOT/TE inward and keeping WRs just inside
the sidelines with a gap. Defense coordinates remain in the accepted layout,
but defensive widgets and headshots are larger through a defense-only sizing
override.

Update, 2026-08-23 (0.3.82): final small Football Film Review spacing polish.
Moved SLOT and TE upward to clear the offensive tackles, tucked outside WRs
inward from the sidelines, moved defensive backs inward so larger widgets do
not clip the sideline, widened safeties to stay between CB and OLB lanes, and
enlarged football widgets/headshots again while preserving two-line name room.

Update, 2026-08-23 (0.3.81): refined Football Film Review spacing again.
Offense keeps the RB high while moving QB, receivers, tight end, slot, and OL
up closer to that unused space; K moved up from the goalpost area and regained
a larger widget. Defense safeties now sit horizontally between the CB and OLB
lanes on each side, the defense stays higher overall, and P moved up from the
bottom post with a larger widget.

Update, 2026-08-23 (0.3.80): enlarged Football Film Review widgets and gave
the football board more vertical room. Offense now spreads vertically with the
RB higher in the unused upfield space, the QB separated from both RB and OL,
and the receiving group offset near QB depth. Defense shifted substantially
upfield, with the defensive line higher, linebackers and corners beneath it,
safeties clear of the uprights, and K/P kept in the end zone above the goalpost
bar.

Update, 2026-08-23 (0.3.79): refined Football Film Review formations after
playtesting. Removed the middle-of-field hash marks while keeping sideline
hashes, flipped the offensive backfield behind the offensive line, moved the
defensive line upfield with linebackers/safeties between it and the end zone,
tightened both offensive and defensive lines horizontally, widened receivers
and tight ends toward the sidelines, reduced football widget width to avoid
overlap, and placed K/P just above the uprights inside the end zone.

Update, 2026-08-23 (0.3.78): rebuilt Football Film Review's lineup board as a
short, wide SVG half-field for both Offense and Defense. It now shows roughly
25 yards plus a distinct bottom end zone, consistent sideline and inner hash
marks, a yellow goalpost in the end zone, and all 12 lineup players on the
field with no sideline lane. Offense is arranged as if attacking the bottom end
zone, Defense as if defending it, with the kicker/punter placed in the end
zone.

Update, 2026-08-23 (0.3.77): tightened Film Review's game-over summary so it
no longer reads larger than the normal search card. Bench/sideline player
widgets are wider and taller, with larger headshots and two-line name room so
long bench names do not get cut off while staying centered in their bench lane.

Update, 2026-08-23 (0.3.76): finished the latest Film Review polish pass. The
hockey rink now uses larger faceoff circles and larger faceoff dots, with
`LW`/`RW` shifted outward/upward so the widgets no longer block the faceoff
dots. Hockey Film Review feedback and rules now use `Icing` / `ICING` with the
short `I` stat instead of Offside, Film Review prompt/feedback copy uses the
worksheet capitalization style, and the compact `0G | 1I | 0P` stat line is
larger in the search card across sports.

Update, 2026-08-23 (0.3.75): aligned the hockey Film Review neutral-zone dots
with the offensive-zone faceoff dots by moving the top dots outward to the same
left/right lanes.

Update, 2026-08-23 (0.3.74): final hockey Film Review rink positioning tweak.
The offensive-zone faceoff circles/dots and `LW`/`RW` widgets moved slightly
closer to the side boards.

Update, 2026-08-23 (0.3.73): refined hockey Film Review details. The bench
lane is more distinct against the blue background, the awkward faceoff hash
marks were removed, and all four hockey faceoff dots are compensated as ellipses
so they render visually round in the stretched rink SVG.

Update, 2026-08-23 (0.3.72): adjusted hockey Film Review styling. The outer
background returns to a cooler dark-blue bottom-right fade into a toned-out
light blue top-left, and the offensive-zone faceoff circles are compensated as
ellipses so they render visually round inside the stretched rink SVG.

Update, 2026-08-23 (0.3.71): final small hockey Film Review polish. The outer
background blue was lightened closer to the site's hockey accent, `LW`/`RW`
moved slightly closer to the side boards, center moved a bit lower without
touching the crease, goalie moved higher between the goal line and end boards,
and bench widgets were enlarged again.

Update, 2026-08-23 (0.3.70): refined hockey Film Review styling. The outer
board background is now stronger hockey blue while the ice stays pale, the top
rink edge is drawn as a red center-line-style stroke, neutral-zone dots moved to
the midpoint between that top line and the blue line, and all hockey player
widgets were enlarged.

Update, 2026-08-23 (0.3.69): refined the hockey Film Review frame so the rink
no longer bleeds offscreen. The SVG now draws the cropped rink directly inside
the visible board with a consistent thin margin, keeps the neutral-zone dots
near the top, moves defensemen closer to the blue line, moves center slightly up
off the crease, places goalie between goal line and end boards, and enlarges
both bench and on-ice widgets.

Update, 2026-08-23 (0.3.68): refined the hockey Film Review crop and placement.
The top crop now comes closer to the neutral-zone dots without compressing the
rink, the bench lane starts lower inside the visible frame, bench widgets are
larger and evenly spaced, defensemen moved back up near the blue line, center
moved barely lower, goalie moved lower between the goal line and end boards, and
the wings moved closer to the side boards.

Update, 2026-08-23 (0.3.67): corrected the hockey Film Review compaction to
crop the top instead of compressing the rink. The hockey SVG now renders taller
than the board and shifts upward, trimming the empty top space while preserving
rink proportions. `LW`/`RW` moved closer to the side boards and the goalie moved
slightly lower.

Update, 2026-08-23 (0.3.66): compacted the hockey Film Review rink vertically.
The top crop is closer to the neutral-zone dots, the bench stack is tighter,
`LW`/`RW` moved up and outward above the offensive-zone faceoff dots, the center
moved up away from the crease, and the goalie moved up just below the goal line.

Update, 2026-08-23 (0.3.65): rebuilt the hockey Film Review board as an SVG
half-rink inspired by the user's reference. The new background has a full-height
left bench, rink boards immediately to the right, bottom icing/goal line, goalie
crease, two offensive-zone faceoff circles, a blue line, neutral-zone dots, and
retuned player placement for forwards, defensemen, goalie, and bench skaters.

Update, 2026-08-23 (0.3.64): refined basketball Film Review court and bench
placement again. `PG` stayed fixed; `SG`/`SF` moved farther toward the sidelines,
`PF`/`C` moved outward between the paint and three-point arc, and bench widgets
were enlarged while keeping a centered one-column stack with tighter spacing.

Update, 2026-08-23 (0.3.63): retuned basketball Film Review starter placement.
The point guard moved slightly back up between the top line and three-point arc,
`SG`/`SF` moved farther toward the wings, and `PF`/`C` moved slightly away from
the hoop.

Update, 2026-08-23 (0.3.62): nudged the basketball Film Review point-guard
starter widget down slightly so it sits between the top court line and the
three-point arc.

Update, 2026-08-23 (0.3.61): refined the basketball Film Review board after
the 0.3.60 background fix. The paint is narrower so it no longer looks
overstretched, the five starter widgets are spread out more across the court,
and the one-column bench stack is vertically compressed to fit inside the bench
lane.

Update, 2026-08-23 (0.3.60): fixed the basketball Film Review background
itself by disabling SVG aspect-ratio preservation. The court artwork now
stretches to the wide/short board instead of staying square-ish, with the bench
full-height on the left and the court occupying the remaining right side.

Update, 2026-08-23 (0.3.59): made the requested large basketball Film Review
layout adjustment. The bench now runs nearly full height on the left with small
top/bottom gaps, the court starts immediately to its right and stretches to the
right edge, the whole board is much shorter/wider, `PG` sits near the top court
line, and the three-point arc plus paint were reshaped for the smushed court.

Update, 2026-08-23 (0.3.58): corrected the basketball Film Review board after
the 0.3.57 bench/court pass pinched the court too far. The court now uses nearly
the full horizontal space again, the bench is a narrow one-column lane with a
small gap before the court, bench widgets are centered inside that lane, and the
overall board is shorter.

Update, 2026-08-23 (0.3.57): refined basketball Film Review into a wider,
shorter board. The bench is now a lower-left rectangle separated from the court
by a small gap, bench widgets are placed inside it in a two-column layout, the
court is shifted/flatter, and `SG`/`SF` moved inward from the sidelines.

Update, 2026-08-23 (0.3.56): refined the basketball Film Review board again.
The court crop is shorter with less top blank space, starter widgets are larger,
and the bench lane now runs from point-guard height to the baseline with smaller
centered bench widgets spaced inside it.

Update, 2026-08-23 (0.3.55): refined the basketball Film Review board after
playtesting. The board is shorter to remove excess top space, the three-point
arc is flatter, the rim/backboard order is corrected, and bench widgets are
smaller, centered, and evenly spaced inside the side bench lane.

Update, 2026-08-23 (0.3.54): rebuilt the basketball Film Review board as a
simple SVG half-court inspired by the user's reference, rotated so the
hoop/baseline sit at the bottom. The court now has a sideline/endline frame,
three-point arc, paint, free-throw circle, hoop/backboard, and a side bench
strip; starter and bench coordinates were retuned to sit on those landmarks.

Update, 2026-08-23 (0.3.53): refined the baseball Film Review board after
playtesting. The accepted crop stayed in place while outfielder cards were made
larger and spread farther inside the outfield arc, `SS`/`2B` moved back toward
their natural halfway lanes, and the bullpen/dugout player widgets were centered
inside the smaller corner boxes.

- `/` is the sport-selection home. It includes account/profile access and
  links to Baseball, Basketball, Hockey, and Football.
- `/baseball` is the live baseball game hub with four modes.
- `/basketball`, `/hockey`, and `/football` now use the shared sport runtime
  online when `DATABASE_URL` is present. Local playtesting can still use SQLite
  by running with `TEAMMATETAG_LOCAL_SPORTS=1`.
- The header brand is `TeamMateTag`; version number is shown beside it.
- Use ASCII in code and player-facing strings. Do not use em dashes.

## Baseball modes

- **Batting Practice**: solo endless lineup, 20-second server-authoritative
  turn timer, 3-second opening countdown, Rule B team strikes, daily top-nine
  longest-lineup leaderboard.
- **Film Review**: nine-player / eight-connection puzzle. Guess team and season.
  A correct answer advances; one correct field is a foul. The first foul in a
  streak is safe; each additional consecutive foul is a strike. Three strikes
  ends the puzzle and shows the completed lineup. Every Film Review connection
  is deliberately generated with one valid team-season answer; a team-season
  cannot repeat within its puzzle. Team-first autocomplete offers matching
  team-season choices across the visible pair's playable career overlap, such
  as `Toronto Blue Jays 2010` through `Toronto Blue Jays 2019`. The guess
  endpoint remains authoritative about whether that selected team-season is a
  real teammate link.
  The generator ranks actual career games above recency, prefers modern players
  for the first two cards, and intentionally gets more difficult later in a
  lineup. League display names are preferred over legal first names so common
  forms such as Geno Smith and C.J. Mosley remain correct.

Update, 2026-08-22 (0.3.25): Film Review team autocomplete is now game-aware
and team-first across every sport. It returns matching team-season options only
inside the two visible players' playable career-overlap range, then lets the
guess endpoint decide Hit, Foul, or Strike. Stored daily puzzles are trusted
at launch instead of re-querying every pair. Normal production requests also
skip the historical runtime-schema migration pass; use
`TEAMMATETAG_AUTO_MIGRATE=1` only for deliberate schema changes.

Update, 2026-08-22 (0.3.26): Film Review accepts a team fragment plus a
typed year in autocomplete. For cross-year leagues, a typed `2011` offers
both `2010-11` and `2011-12` candidates where either could be meant. Film
Review lineup boards now begin collapsed on every screen. The account tray,
Film hub, Manager Mode leaderboard, sport-page return navigation, multiplayer
queue, player cards, Lineup, and out panels received the current UI pass.

Update, 2026-08-22 (0.3.27): Film Review autocomplete now also accepts a
partial season prefix (`2`, `20`, `201`, or `202`) after the team name. The
homepage account tray was simplified, football Film Review now describes its
two 12-player unit puzzles correctly, and the current UI pass further expands
the Film hub, game surfaces, cards, and queue treatment for mobile use.

Update, 2026-08-22 (0.3.28): the sport-specific Division Rivalry and Playoffs
queue screen now has its own visual treatment instead of the generic start
card. Player-card metadata and link labels are centered in the active game;
Film hub preview players are larger to use the available space.

Update, 2026-08-22 (0.3.29): fixed the sport queue class so its redesigned
layout is applied to the actual multiplayer setup rather than the Football
Film Review unit picker. The header brand now displays `TeamMateTag.Com` and
mode-specific How to Play dialogs no longer repeat their heading.

Update, 2026-08-22 (0.3.30): selecting any Film Review archive action closes
the archive. Non-Film player cards use team-stint columns around a centered
portrait and career summary; links and game-over panels have stronger color.
Update, 2026-08-22 (0.3.31): player cards now receive structured team stints
(team ID, span, and season count). The client uses the top three franchise
tenures and an all-four-sport primary-color catalog to render card background
blends. It applies automatically to current and future players as their data
changes, with a muted fallback for unrecognized historical/special teams.

Update, 2026-08-22 (0.3.32): one-season cross-sport card stints display the
single calendar year rather than a full league-season span. Team stints are
plain side-aligned text rather than pills, player names are kept on one line,
and Playoffs' in-game Win Condition and Powerups widgets have a denser mobile
layout. Film Review archive actions close the archive when selected.

Update, 2026-08-22 (0.3.33): UI/UX playtesting from 0.3.32 cleaned the
Playoffs hub mobile header so Exit, How to Play, Win Conditions, and Powerups
fit as compact controls without overlap. The stale Multi-Sport Queue helper
sentence was removed from hub pages to match the 0.3.11 direction. Contact,
Privacy, Terms, and Reset Password now use the shared `APP_VERSION`, cache-bust
their stylesheet with it, and display the current `TeamMateTag.Com` brand.

Update, 2026-08-22 (0.3.34): implemented the missing UI/UX fixes from the
handoff before 0.3.33. Player-card team-color backgrounds now choose the top
three stints and order the colors chronologically. Film Review cards receive
team-stint color hints while still hiding the team text. Cross-sport card stint
labels now show a single calendar year for one recorded team-season, clarifying
midseason moves such as Derrick Rose's 2017 Cavaliers stint. Player names have
fit classes and stay on one line, team-stint side text remains plain aligned
text, lineups render explicit numbers, Film Review hub previews use larger
portraits/names, and mobile Playoffs in-game Powerups use full-width compact
single-line chips while Win Condition boxes stay dense.

Update, 2026-08-22 (0.3.35): normalized player-card color and team-column
formatting across sports and game modes. Local and cached Film Review cards now
keep `team_stints`, so hockey and football show top-team background colors
during gameplay before puzzle reveal. The Struck Out/Fouled Out/Punted/Game
Misconduct side list now uses the same burned team-season pill treatment as
link bars when a team-season reaches three marks.

Update, 2026-08-22 (0.3.36): expanded `/film` hub preview cards so player
headshots and names consume more of each sport button, with long names wrapping
inside the preview instead of disappearing. Playoffs in-game Win Conditions now
render as compact always-visible progress strips, while the Powerups drawer
shows ready counts in its summary and opens into a denser action-first layout
with opponent powerups treated as secondary scouting information.

Update, 2026-08-23 (0.3.37): refined the 0.3.36 playtest pass. Correct
team-season feedback now renders as compact link-style chips instead of a long
comma sentence. Struck Out/Fouled Out/Punted/Game Misconduct side widgets are
centered pills. `/film` previews are integrated back into the sport buttons
without inner boxes, long names wrap only at spaces with a smaller compact
fallback, status text sits under the sport/unit name, the Film Review link bar
is shorter, and the desktop Film hub uses three columns so Football Defense is
visible without the page becoming unnecessarily tall. Playoffs powerups now
prioritize the user's action buttons and collapse opponent powerups into a
single scouting summary rather than duplicating the full control grid. Film
hub preview loading now tolerates malformed stale guest IDs instead of failing
the archive-summary request.

Update, 2026-08-23 (0.3.38): applied the worksheet-style capitalization pass to
active game, queue, mode-hub, reference, and game-over copy. Playoffs powerup
buttons no longer say Ready during the opening countdown or while it is the
opponent's turn; they show contextual labels such as After Tipoff, Your Turn,
or Used This Turn. Opponent powerups are now a compact one-row scouting strip
with colored names that fade after use. Playoffs game-over summaries now name
the Player who completed the Win Condition and the specific Win Condition met.

Update, 2026-08-23 (0.3.39): fixed cross-sport player-card background team
ranking. Basketball, football, and hockey cards now send games and franchise
color IDs with team stints, so historical IDs such as Oakland Raiders resolve
to the correct palette. The client ranks the top three teams by longest tenure
left-to-right instead of re-sorting those teams chronologically.

Update, 2026-08-23 (0.3.40): completed a final audit of the UI/UX playtest
items originally carried forward from 0.3.32. Player-card side team text now
sorts by longest tenure using the same ranked stint data as the background
colors, while preserving the special one-season card label such as `2017`
instead of `2017-18` for cross-year sports. Player names are forced to one
line with a client fit pass and final CSS overrides, and team-season side text
is plain left-aligned/right-aligned text with no rectangular year boxes. The
previous 0.3.38 and 0.3.39 fixes remain logged above for copy/powerup/game-over
and cross-sport color ranking recall. No known outstanding items remain from
the 0.3.32 UI/UX handoff pass after this audit; continue normal playtesting for
subjective spacing or sport-specific edge cases.

Update, 2026-08-23 (0.3.41): rebuilt the Film Review lineup board as actual
sport surfaces instead of a plain slot grid. Baseball now draws a diamond with
DH/bullpen space, basketball draws a half court with starters on the floor and
bench slots on the sideline, hockey draws a half rink with forward/defense/
goalie placement plus bench slots, and football draws offensive or defensive
half-field formations with kicker/punter on special-teams sideline. Boards now
open by default so correct guesses visibly fill the sport graphic as the lineup
is solved.

Update, 2026-08-23 (0.3.42): redid the Film Review board graphics around the
reference diagrams. The background surfaces are simple line-only diagrams with
home plate, hoop/baseline, hockey net/endboard, and football end zone at the
bottom. Background label text was removed from bench/dugout/bullpen/special
teams areas. Baseball Film Review now targets 12 players and 11 connections by
adding RP and CP bullpen slots from pitcher appearances; archive rebuilds should
regenerate baseball Film Review tapes for the new length. Football formations
now orient offense toward the bottom end zone and defense protecting it, with a
SLOT role available on offense. Film Review link bars are centered against the
card chain across sports.

Update, 2026-08-23 (0.3.43): refined the Film Review board diagrams after
playtesting screenshots. Football now uses evenly spaced yard lines, side hash
marks, a clear bottom end zone, wider uprights without a box, and offense/defense
formations oriented around the bottom end zone. Basketball now has visible
sidelines, endline, three-point arc, paint, rim, and a clear side bench. Hockey
now shows the blue line, icing line, two faceoff circles, net, crease, and an
off-ice bench strip on the correct side. Baseball keeps the diamond but adds a
clearer mound plus visible dugout/bullpen spaces in the lower foul territory,
with player chips enlarged where the layout permits.

Update, 2026-08-23 (0.3.44): rebuilt the baseball Film Review board as a
baseball-only cleanup pass after playtesting. The diamond now uses explicit
field layers instead of crossing diagonal gradients, with home plate at the
bottom, visible base/mound markers, foul lines that open toward the outfield,
and bullpen/dugout boxes pulled fully inside the lower foul territory.

Update, 2026-08-23 (0.3.45): replaced the baseball Film Review field drawing
with a simple SVG diagram based on the cleaner reference image. The baseball
surface no longer uses layered gradient linework; it now has a fixed outfield
arc, diamond, foul lines, base markers, mound, and home plate that render
predictably under the player chips.

Update, 2026-08-23 (0.3.46): refined the SVG baseball Film Review diamond after
playtesting. Second base now sits inside the infield instead of near the
center-field wall, the board background uses the site's baseball red, the mound
is drawn as a mound/plate instead of another base, and simple no-text bullpen
and dugout graphics sit behind the RP/CP and DH areas.

Update, 2026-08-23 (0.3.47): tightened the baseball Film Review SVG layout.
The outfield wall is pushed higher to reduce dead top space while the
outfielders sit below it, second base moved lower inside the infield, and the
bullpen/dugout became vertical bottom-corner rectangles sized for stacked
player chips.

Update, 2026-08-23 (0.3.48): made a small baseball Film Review polish pass.
The DH chip is centered in the dugout, 2B and SS are nudged slightly up and
toward the middle, and the center-field wall is pulled closer to the top edge
to reduce dead space above the diagram.

Update, 2026-08-23 (0.3.49): enlarged and spread the baseball Film Review board
chips. Baseball now gets slightly larger board spots and headshots than the
shared sport default, while the position coordinates are spread outward enough
to keep the larger chips clear on mobile and desktop.

Update, 2026-08-23 (0.3.50): made a final baseball Film Review board scale
pass. The baseball player chips and headshots are slightly larger again, the
position spread is widened to preserve mobile spacing, and the SVG field art is
scaled vertically so a little top/bottom empty space is cropped by the board.

Update, 2026-08-23 (0.3.51): changed the baseball Film Review board crop from
an SVG-only scale to an actual shorter board surface. The SVG now intentionally
overflows that shorter surface, trimming the red top/bottom bands, while
baseball widgets and headshots are enlarged again and repositioned to stay
inside the cropped board.

Update, 2026-08-23 (0.3.52): softened the baseball Film Review board crop after
playtesting. The top and bottom now keep small gaps around the outfield wall,
home plate, bullpen, and dugout; the bullpen/dugout boxes were tightened around
their widgets; RP/CP moved back into the bullpen; and LF/RF plus SS/2B were
pulled inward to sit more naturally inside the field.
- **Division Rivalry**: online two-player alternating lineup. 20-second turns,
  Rule B team strikes, matchmaking, challenge codes, friends, rematches,
  requeueing, ELO, and profile statistics.
- **Playoffs**: Division Rivalry plus one of each powerup per player and a
  chosen or random win condition. Each player's latest win-condition choice
  is remembered for the next match. Balance and quality testing are deferred.

## Cross-sport multiplayer staging

- Basketball, hockey, and football now expose local Division Rivalry through
  `/api/local/<sport>/dr/*`. The client uses the same queue, game, move,
  server-clock, forfeit, rematch, and requeue contract as production baseball.
- These local matches are process-memory playtesting only. They intentionally
  omit account statistics, challenge codes, and friends until the sports data
  moves to persistent shared storage for deployment.
- The frontend selects the local adapter only for non-baseball sports. A
  production migration can preserve the client endpoints and replace the
  local adapter with a database-backed implementation.
- Basketball, hockey, and football now also have local Playoffs at
  `/api/local/<sport>/po/*`. Each has sport-specific names for five tactical
  powerups and selectable win conditions using indexed career, peak-season,
  award, longevity, movement, and championship data.
- `scripts/load_local_sport_traits.py --download-nhl` builds the ignored,
  additive `sport_player_traits` table. It currently loads NBA regular-season
  totals from the local CC0 Kaggle archive, NFL weekly totals from nflverse,
  and NHL career totals from the CC BY Kaggle player database.
- `sport_player_season_traits` is the indexed local table for condition
  evaluation. It holds 25,525 NBA, 47,577 NFL, and 44,611 NHL player-season
  rows, so peak-season win conditions are a lookup rather than a runtime scan.
  NBA season stats are current through 2025, NFL through 2024, and HockeyDB
  season statistics through 2017; modern NHL career traits remain available.
- Current source gaps are explicit in `sport_trait_provenance`: 746 NHL
  career-stat source names did not uniquely resolve to local player IDs.
- NBA awards resolve 498 local players with MVP, Rookie of the Year, or
  All-Star counts. NHL awards now resolve 322 players with Hart, Calder, or
  First/Second Team All-Star counts through season-aware Hockey Databank name
  matching. NFL honors are stored in the local honors table.
- Championship counts are championship credits, not a claim that every player
  received a physical ring. NBA derives 73 Finals champion seasons from local
  box scores. NFL honors history credits Super Bowl I-LIX roster membership.
  NHL credits playoff participants from HockeyDB through 2017 and season-roster
  membership for 2018 onward. NHL covers all 107 awarded Cup seasons and
  explicitly excludes 1918-19 and 2004-05, when no Cup was awarded.
- `scripts/load_local_honors_history.py` loads NFL Super Bowl I-LIX, honors,
  and all-pro history. It also creates `sport_honors` and
  `sport_honor_unresolved`, preserving honors facts and any unresolved source
  rows for later matching. NFL coverage includes AP MVP, offensive/defensive
  ROY, Pro Bowl selections, and AP first-team All-Pro selections (1999-2025).
  See `docs/local_honors_data.md` for the required refresh order.
- Historical honors cleanup on 2026-07-31 added conservative season-aware and
  unique-surname resolution. It reduced the persisted unmatched history to 43
  NBA, 565 NHL, and 825 NFL source records without guessing among duplicate
  players. The loader explicitly excludes the cancelled 2004-05 NHL season
  from Stanley Cup credits.
- `scripts/reconcile_local_identities.py` is the durable, source-aware local
  identity layer. It imports raw honors observations, accepted legacy links,
  and ranked candidates into separate SQLite tables, then writes
  `db/identity_review_queue.csv` for review. Manual accepted matches are
  preserved across refreshes. See `docs/player_identity_reconciliation.md`.
- `scripts/supplement_hockeydb_history.py` is the NHL historical graph
  supplement. It stores HockeyDB external IDs, fills NHL player-team-season
  stints missing from the roster API, and adds official NHL stats IDs and
  appearances for 2024-25 and 2025-26. Run it before honors and reconciliation
  refreshes. The active identity review queue is now 285 references: 4 NBA,
  179 NFL, and 102 NHL. NFL's remaining entries are same-name collisions and
  require source-page identifier extraction rather than name matching.
- Historical source scope is MLB 1903 onward, NBA/BAA 1946-47 onward (never
  ABA), NHL 1917-18 onward, and NFL 1966 onward. The old NFL reference-ID
  supplement script was removed during the 2026-08-29 cleanup; use the active
  compact Football runtime/headshot syncs rather than resurrecting old
  source-specific helpers.
- The current active identity queue is 195: 4 NBA, 91 NFL, and 100 NHL after
  the identifier and season-label cleanup passes.
- `scripts/supplement_nhl_official_ids.py` resolves NHL career-stat references
  through official NHL search and per-season game logs. It records brief
  call-up team stints and reduced the active queue to 131: 4 NBA, 91 NFL,
  and 36 NHL.
- Pro Bowl source positions now combine with season and career dates to resolve
  same-name NFL players. The active queue is 103: 4 NBA, 71 NFL, and 28 NHL.
- `scripts/supplement_nba_historical_ids.py` preserves evidence-backed
  NBA/BAA historical identities absent from the base archive. It resolves the
  final four NBA award references: the 1980-81 Atlanta guard Eddie Johnson and
  Alex Groza's Indianapolis Olympians seasons.
- `scripts/supplement_nhl_official_ids.py` now also compares source career-game
  totals with official NHL records to split same-name players. The active
  identity queue is now 96: 71 NFL and 25 NHL. There are no active NBA
  references.
- Official NHL search-name aliases resolve transliteration and punctuation
  differences only after position and season-game-log verification. This
  reduced the active queue to 90: 71 NFL and 19 NHL.
- `scripts/download_nfl_rosters.py` caches the missing 2002-25 nflverse
  roster releases. The old NFL roster-identity supplement script was removed
  during the 2026-08-29 cleanup after the compact Football runtime became the
  active source of truth. `scripts/supplement_hockeydb_identity_claims.py`
  resolves historical NHL
  identities only when HockeyDB's name, first season, position, and career
  games all agree. The active queue is now 43: 27 NFL and 16 NHL.
- `scripts/supplement_hockey_reference_identities.py` uses verified
  Hockey-Reference player IDs for historical names unavailable or differently
  spelled in HockeyDB and the NHL API. NHL's active reconciliation queue is
  now zero; the remaining queue is 27 NFL references.
- `scripts/supplement_pfr_identity_claims.py` resolves the final NFL
  same-name records using reviewed Pro Football Reference player IDs, position,
  and career-window evidence. The active cross-sport identity reconciliation
  queue is now zero. Data-only reconciliation passes update this file but do
  not change the visible application version.
- `scripts/build_game_data_catalog.py` builds the canonical game-facing SQLite
  views: `game_player_catalog`, `game_team_season_catalog`, and
  `game_teammate_links`. It also writes `game_data_audit` with per-sport
  coverage and the active reconciliation count. Future cross-sport game logic
  should use these views rather than the raw import tables.
- Cross-sport Playoffs uses `LOCAL_PLAYOFF_CONFIG` in `web/server.py` for
  basketball, football, and hockey. Each sport has its own powerup names,
  qualification stat, timer pressure, and 11 distinct condition types. Every
  sport has seven powerups: five +5-second expanded-link tools, one +15-second
  clock tool, and one opponent-time pressure tool. The
  current pool avoids duplicated career-stat objectives: where a stat appears
  twice, one is a peak-season feat and the other is career-based. Do not bump
  the visible version for data-only maintenance.
- Playoffs reference behavior: the global home page provides a sport selector;
  a sport page shows only that sport's powerups. Cross-sport win conditions
  now include All-Star or Pro Bowl selection marathons and championship totals.
  Three burned team-seasons or a completed win condition ends the game.
- Playoffs condition pools are intentionally broad and selectable. Basketball,
  football, and hockey each have 11 options, including peak-season feats,
  career totals, career-franchise, longevity, movement, honors, and combined
  championship totals. Baseball has eleven options. The condition eligibility
  audit is run against the local catalog before changing thresholds; the rare
  single-player options currently have 11-48 qualifiers, while combined and
  multi-player options have larger pools by design.
- Refresh order for full local Playoffs data: run
  `python scripts/load_local_sport_traits.py`, then
  `python scripts/load_local_honors_history.py`. The second command restores
  complete NFL championship credits after the nflverse trait refresh.
- `scripts/migrate_cross_sport_to_postgres.py` is the idempotent deployment
  importer. It replaces only Basketball, Football, and Hockey runtime rows in
  Supabase, preserving Baseball and account data. It imports franchises,
  team-seasons, players, appearances, search rows, Playoffs traits, and season
  traits. It intentionally excludes raw sources, identity curation, unresolved
  records, and headshots. Do not materialize `sport_teammates` or `teammates`:
  indexed appearances are the source of teammate links and keep Free-tier
  storage viable.

## Shared lineup rules

- A move must name a teammate of the last player, and a player cannot repeat
  in the same lineup.
- Every shared team-season receives a strike on a valid connection.
- At three strikes a team-season is **Struck Out**.
- Rule B: if any shared team-season for a proposed pair is Struck Out, the
  entire move is invalid even if another shared team-season remains open.
- Teammate membership is season-level: both players need an appearance for
  that team in that season. Rare real-world non-overlaps are accepted.

## Baseball data

- Current production scope: MLB 2000 through 2025. Lahman files locally cover
  1871-2025, but the full historical pair graph does not fit alongside the
  live graph in the current free Supabase database. Historical expansion is
  blocked on storage migration or a game-engine move to on-demand connections.
- Production tables: `players`, `teams`, `appearances`, `teammates`,
  `players_searchable`, plus supporting franchise and nickname tables.
- IDs are Lahman-style player IDs. Pair table invariant:
  `player_a_id < player_b_id`.
- Baseball sources/pipeline: Lahman plus Chadwick crosswalk. See `etl/`,
  `db/schema_postgres.sql`, and `scripts/migrate_to_postgres.py`.
- 2026 and pre-2000 baseball expansion remain deferred.

## Cross-sport expansion: active work

Goal: NBA, NHL, and NFL should use the same four-mode structure as baseball.
Baseball terminology can be generalized later, after the game data works.

### Local multi-sport dataset

`scripts/build_local_sports_dataset.py` builds the ignored local SQLite file
`db/teammatetag_local.sqlite`. It uses indexed player-team-season appearances,
not a materialized player-pair graph, so the full local histories remain
practical to build and query. Validate it with:

```powershell
python scripts\build_local_sports_dataset.py
python scripts\verify_local_sports_dataset.py
python scripts\clean_local_sport_data.py
```

Current source scopes are MLB 1871-2025 (Lahman), NFL 1966-2025 (nflverse),
NBA 2002-2025 (SportsDataverse ESPN box scores), and NHL 1917-2025 (NHL public
roster API). The NBA source has no reusable pre-2002 history in this pipeline;
do not describe it as a full NBA-history dataset until that source gap is
resolved. Raw downloads and the SQLite database are intentionally ignored by
Git and must not be committed. This local dataset has not been loaded to
Supabase.

Do not label data as complete through 2026 yet. As of July 2026, Lahman only
contains completed seasons through 2025. NFL and NHL can be refreshed during
their active seasons from their roster sources; NBA needs a verified current
season source refresh.

### Current data-quality blockers

- The NHL builder includes the `20252026` source season, but the official
  roster snapshot cached at `raw/nhl/WPG/20252026.json` does not contain
  Jonathan Toews. Treat historical NHL roster snapshots as incomplete until a
  second source based on player-game appearances or transactions is added.
- Jonathan Toews is a confirmed example: his official player landing record
  reports Winnipeg Jets, 82 games, 2025-26. The local appearance was inserted
  and `scripts/refresh_nhl_player_seasons.py` generalizes this player-season
  backfill method.
- Do not promise a headshot for every historical player yet. Native NBA and
  NFL URLs leave legacy gaps. Before production, build a cached photo resolver
  with league-native URLs first and a rights-cleared fallback source, recording
  source and license per image.
- Team stints on local cards now consolidate separated returns to one team into
  comma-separated year ranges.
- `scripts/audit_local_sport_data.py` reports coverage and short career gaps.
  `scripts/run_local_data_quality_pass.py` recomputes football/hockey career
  positions from raw source rows and writes a structural quality report.
  `scripts/build_local_photo_cache.py` caches league-native NBA, NFL, and NHL
  headshots locally with source URLs. Do not use Wikimedia fallbacks in public
  production without a licensing review.
- Native cache result: 30,561 images, 19.82 GiB. This has been superseded for
  Baseball and Basketball by the compact canonical headshot caches under
  `raw/player_headshots/<sport>/`; use `scripts/report_headshot_gaps.py` for
  current unresolved-player reporting.
- `scripts/remove_placeholder_headshots.py` removes known NBA/NFL silhouette
  responses that otherwise return HTTP 200 and would be mistaken for photos.
- `scripts/apply_verified_photo_overrides.py` holds reviewed Commons fallback
  images with source and license notes. Current overrides: Devin Hester (public
  domain) and Lance Briggs (CC BY-SA 3.0).
- `scripts/find_wikimedia_photo_candidates.py` records explicit Commons
  candidates or `no_candidate` states for native-image misses. It does not
  publish candidates until the image/player match and license are reviewed.

The preferred NBA-history replacement is Kaggle dataset
`eoinamoore/historical-nba-data-and-player-box-scores`, which is marked CC0
and reports player box scores from 1947 onward. It is about 1.86 GB. After
extracting it into `raw/nba_kaggle/`, run
`python scripts\import_nba_kaggle.py`. The importer replaces only local NBA
rows and must be validated before changing the stated NBA scope.

1. Data source evaluation and ingestion for NBA, NHL, NFL.
2. Build season-level roster/appearance records and derived teammate graphs.
3. `game/engine.py` now supports local sport-aware player lookup and
   teammate validation through the appearance model. It is backward compatible
   with the live baseball pair-table engine.
4. Next implementation: local browser Batting Practice for NFL, NBA, and NHL,
   then a generic server/frontend adapter before any production data migration.

The new additive schema is `db/cross_sport_schema_postgres.sql`:

- `sports`, `sport_franchises`, `sport_teams`
- `sport_players`, `sport_appearances`, optional `sport_teammates`
- `sport_players_searchable`, `sport_player_aliases`,
  `sport_data_provenance`

It deliberately does not alter the working baseball tables. Apply it with:

```powershell
cd C:\Users\laude\Desktop\base2nerdle
python scripts\setup_cross_sport_schema.py
```

That migration is additive and safe to run repeatedly.

Data-source research and rollout criteria are maintained in
`docs/cross_sport_data_plan.md`. `scripts/load_nfl_superbowl_era.py` remains a
production loader only for a future larger database. Do not run it against the
current free Supabase project. The local builder is now the source-of-truth
development artifact until the generic on-demand connection engine is built.

## Important files

- `web/server.py`: Flask routes, database access, game state, auth, online play.
- `web/static/main.js`: client state, rendering, timers, autocomplete, polling.
- `web/static/style.css`: dark UI styles.
- `web/templates/index.html`: sport home and current baseball screens.
- `game/engine.py`: shared baseball lineup validation.
- `db/schema_postgres.sql`: original baseball production schema.
- `db/cross_sport_schema_postgres.sql`: generic NBA/NHL/NFL schema.
- `scripts/build_local_sports_dataset.py`: local all-sport dataset builder.
- `scripts/verify_local_sports_dataset.py`: local scope and teammate validator.

## Known follow-ups

### Film Review lineup generation (in progress)

Film Review is moving from a static nine-card baseball deck to deterministic
daily lineup chains. The requested card counts and slots are documented in
`docs/film_review_lineups.md`:

- Baseball: 10 cards: C, 1B, 2B, 3B, SS, LF, CF, RF, DH, SP.
- Football: 24 cards: a complete 11-player offense plus K, then a complete
  11-player defense plus P.
- Hockey: 11 cards: 2 LW, 2 C, 2 RW, 4 D, G.
- Basketball: 12 cards: 2 PG, 2 SG, 2 SF, 2 PF, 2 C, 2 flexible cards.

`game/film_review_generator.py` creates deterministic local chains for a
given sport and calendar day. It requires every adjacent pair to share a
unique team-season, never repeats a player, and favors modern established
players. `scripts/run_local_data_quality_pass.py` now populates
`sport_player_positions`, which preserves all usable player positions rather
than reducing each player to one card label.

Use these local checks before connecting generated decks to the web mode:

```powershell
python scripts\run_local_data_quality_pass.py
python scripts\generate_film_review_local.py baseball
python scripts\validate_film_review_local.py --days 14
```

Baseball, football, hockey, and basketball can generate valid
role-constrained chains. Basketball uses a Wikidata cache keyed by NBA.com
player ID for exact PG/SG/SF/PF/C eligibility. Its game-by-game source still
provides only broad G/F/C, so do not claim that the listed order of multiple
career roles measures minutes or starts at each position.

The initial exact basketball-position coverage is 93.01% (4,548 of 4,890
local NBA players). `scripts/refresh_bref_nba_position_gaps.py` is a slow,
resumable Basketball-Reference fallback for the remaining records. It must be
run conservatively because the source rate-limits requests. Do not call the
NBA position metadata complete until the fallback resolves the remaining
eligible players and a quality pass is rerun.

### Cross-sport Film Review (local playtesting)

Update, 2026-08-01: the compact cross-sport catalog is now in Supabase and
contains 39,947 players, 37,261 position rows, 210,721 appearances, 24,088
aggregate trait rows, 117,227 season trait rows, and 27,431 remote headshot
URL records. The live database measures roughly 165-171 MB, below the Free
plan's 500 MB database threshold. Raw source archives and the 20+ GB local
headshot cache are intentionally not uploaded. `sport_teammates` and the old
Baseball `teammates` materialized pair graph must remain empty/dropped: gameplay
derives links from indexed appearances.

`web/server.py` now has Postgres-backed routes for non-baseball Batting
Practice and Film Review: `/api/sports/<sport>/bp/*` and
`/api/sports/<sport>/fr/*`. These are persistent and use the exact same game
engine as local play. `TEAMMATETAG_LOCAL_SPORTS=1` still intentionally routes
local development through SQLite.

Update, 2026-08-01 (0.1.34): non-baseball Division Rivalry and Playoffs now
use `sport_online_games`, `sport_online_queue`, and sport-scoped rematch/
postgame tables in Supabase. Each sport has independent random queues, game
state, Playoffs condition selection, seven powerups, player usage, ELO, and
Division Rivalry result rows. The original Baseball tables and routes remain
unchanged. Cross-sport friend/code challenges are intentionally hidden for now
because their existing Baseball invitation/history tables do not have a sport
field; do not claim those are cross-sport-ready until ported.

Update, 2026-08-01 (0.1.35): Playoffs powerups render in a closed `Powerups`
dropdown directly above the guess form, keeping the current player card visible
immediately below the form. The shared deck renderer now tolerates a transient
missing chain response without clearing visible cards. Verified NFL DR: Devin
Hester to Matt Forte is valid through the 2008-2013 Chicago Bears and the
Postgres response contains both cards and a fresh turn clock.

Update, 2026-08-01 (0.1.36): fixed the Postgres grouping error in the
cross-sport Playoffs trait query. Previously a valid NFL Playoffs link could
be applied and then fail while evaluating its win condition, leaving the
browser on stale state. Devin Hester to Matt Forte now returns `valid` through
the online Playoffs endpoint. The powerup dropdown lays both players' lists
side-by-side when opened, and win-condition boxes are more compact.

Update, 2026-08-01 (0.1.37): cross-sport multiplayer now reaps expired
Supabase games before every queue, status, game, move, and timeout request.
This is required on Vercel because a stopped browser poll cannot be trusted to
finish a 20-second game. It prevents abandoned games from being returned as
active forever and blocking either user from requeueing. Existing stale NBA,
NFL, and NHL test rows were finalized during this pass.

Update, 2026-08-01 (0.1.38): the shared Baseball engine now derives links
from indexed `appearances` rows, exactly as the cross-sport engine does. This
fixes Baseball Division Rivalry after removal of the obsolete 400 MB
`teammates` pair table; verified Anthony Rizzo to Kris Bryant returns valid.
Cross-sport Division Rivalry server state now reports client mode `mp` rather
than database mode `dr`. The former disabled the browser's multiplayer
countdown, timer, polling, and game-over handling. Verified NFL DR now returns
`mp`, a three-second countdown, and a 20-second clock.

Update, 2026-08-01 (0.1.39): cross-sport multiplayer polling is single-flight
and pauses while a move is submitted. It rejects an older response that would
shorten the chain, renders cards only when game state actually changes, and
does not reset the visual timer for ordinary poll drift. Cross-sport player
cards and team names are cached in a warm Flask process, avoiding repeated
Supabase hydration on every poll. This fixes delayed, disappearing, and
repeatedly animating cards seen in NBA/NHL Division Rivalry and applies to
Playoffs as well.

Update, 2026-08-01 (0.1.40): removed NBA exhibition records `All-Star Giannis`,
`All-Star LeBron`, `OGs`, and `Stripes` from the local source and production
catalog (18 appearances across four team-seasons). The importer excludes them
on future refreshes. They therefore cannot show on player cards or create
links. Profile Baseball struck-out teams now explicitly filter to Baseball,
and profile labels adapt to the selected sport. Playoffs condition widgets
show the full requirement in small italic text; multiplayer replay buttons
use sport-specific wording.

Update, 2026-08-02 (0.1.41): cross-sport rematch status now has the same
complete contract as Baseball, so a live opponent no longer incorrectly shows
"rematch unavailable". If the opponent leaves while a player has requested a
rematch, that player is automatically returned to the random queue; requesting
after a departure also requeues immediately. Move feedback uses sport-specific
out terminology. `patch_hockey_utah_transition.py` repairs eight continuous
Arizona-to-Utah player records, including Clayton Keller: ARI through 2023 and
UTA from 2024. Online hockey cards and link labels normalize to full team names.

Profile responses now include `stats.sports.baseball|basketball|football|hockey`.
New cross-sport BP/FR results write their sport ID, so stats are isolated.
`guest_sport_ratings` and `sport_player_usage` are ready for cross-sport
multiplayer results and data reporting.

Film Review is available on every ready sport page. Baseball continues to use
the production Postgres Film Review API. Basketball, hockey, and football use
the local SQLite daily-deck adapter at `/api/local/<sport>/fr/*` while their
appearance data remains local. The new local decks use the required lineup
sizes: basketball 12, hockey 11, football 12 per selected unit. Football asks
the player to choose offense (11 positions plus K) or defense (11 positions
plus P). Film Review returns explicit lineup slots so the frontend can fill a
baseball diamond, basketball rotation, hockey lines, or football formation as
players are revealed. The board begins with only the leadoff player filled;
each later position fills only after the preceding team/year connection is
solved. Hockey presents two rows under adjacent LW, C, RW, LD, RD, and G
columns. Film Review feedback is sport-specific: baseball Hit/Foul/Strike,
basketball Bucket/Rim Out/Turnover, hockey Goal/Offside/Penalty, and football
Complete/Incomplete/Turnover. They use the same team-plus-year
guessing, foul streak, three-strike, and full-lineup reveal behavior as
baseball. Do not describe the non-baseball modes as deployed until the
cross-sport data is moved out of the ignored local SQLite database.

Football board order is fixed for presentation: offense has OT, OG, C, OG, OT;
then WR, WR, WR, TE, RB; then QB and K. Defense has EDGE, DT, DT, EDGE; then
OLB, MIKE, OLB; then CB, S, P, S, CB.

Use `python scripts\generate_film_review_local.py football --unit offense`
or `--unit defense` to print a daily Film Review test key.

Update, 2026-08-02 (0.1.42): cross-sport Film Review now uses a daily
Central-time puzzle identity beginning with Film Review #1 on 2026-08-01.
Each signed-in or guest profile gets one official attempt per sport per day;
the official game resumes after refresh and its result feeds a per-sport daily
win streak. The in-game Film Review Archive shows current and prior days as
unseen, completed, failed, or in progress. Older days can be reviewed after
completion or retried as archive practice without changing the daily streak.
The archive currently covers basketball, football, and hockey, whose
deterministic generators are backed by the production compact catalog.
Baseball still uses its established rotating Film Review deck and needs a
separate historical daily-deck generator before it can join this archive.
Basketball cards without a stored catalog image now fall back to NBA's official
headshot CDN, including Al Harrington and Austin Croshere. Cross-sport
multiplayer game-end summaries now use the correct sport language, including
"teams with game misconducts" in hockey.

Update, 2026-08-02 (0.1.43): Film Review #1 is now the 2026-08-01 archive
puzzle and the current 2026-08-02 puzzle is Film Review #2. The archive panel
was moved to the top of the Film Review screen so it cannot interrupt the
lineup board and the player-card connection chain.

Update, 2026-08-02 (0.1.44): Baseball Film Review now uses the same daily
attempt, archive, review, retry, and streak model as the other three sports.
Its former fixed rotating deck was removed. `scripts/load_baseball_film_review_positions.py`
loads compact Lahman position totals into `baseball_player_positions`; the
daily generator uses these roles plus historical teammates to deterministically
build a distinct 10-player chain with no repeated team-year link. The puzzle
date is its seed, so midnight Central automatically advances every sport to a
new shared puzzle without a scheduled task. The production position table was
loaded with 48,699 player-position totals. Film Review #1 is 2026-08-01 and
Film Review #2 is 2026-08-02.

Update, 2026-08-02 (0.1.45): fixed a Film Review archive loading race on
sport pages. The archive now waits for, and retries after, guest-profile
bootstrap instead of remaining empty if a player opens Film Review quickly.
Also added a one-time compatibility migration: an August 2 game created when
that date was incorrectly numbered #1 is replaced on the next start with the
correct deterministic Film Review #2. No browser storage clearing is needed.

Update, 2026-08-02 (0.1.46): daily Film Review decks are now immutable global
records in `film_review_daily_puzzles`, keyed by sport, Central date, and
Football unit. On first access for a date, the server generates and saves one
deck; every player then receives that exact deck forever in the archive, even
after data refreshes. No cron is required: archive dates are derived from the
Central calendar and midnight automatically exposes the new current day, whose
deck is created lazily on its first play. Verified valid 2026-08-03 generators
for Baseball (10), Basketball (12), Hockey (11), and Football offense/defense
(12 each).

Update, 2026-08-02 (0.1.47): existing in-progress daily games now seed their
deck into the immutable global puzzle catalog the next time they are resumed.
This closes the migration edge case from before the catalog was introduced and
ensures every active and future Film Review has a permanent archive deck.

Update, 2026-08-02 (0.1.48): Film Review titles display their puzzle date.
Football profile Film Review records now separately display offense and defense
results for newly completed games. The delete-account password input spans the
full profile form. The first solo mode is consistently named Manager Mode.
The home page now offers sport-first and mode-first navigation; dedicated
`/manager`, `/film`, `/division`, and `/playoffs` pages
route a selected sport into its existing game surface via `?mode=`. Multi-sport
online queue selection is intentionally not implemented yet: it needs a shared
lobby that atomically removes the player from every selected sport queue when
one match forms.

Update, 2026-08-02 (0.1.49): mode hubs now bootstrap the local profile.
Manager Mode sport tiles show the player's per-sport longest lineup. Film
Review lists each sport's current-day state and direct archive links, colored
by unseen, completed, or failed status. Query-mode launches wait for profile
bootstrap, so a Manager Mode or Film Review sport button enters the selected
mode directly instead of stopping on the sport home page.

Update, 2026-08-03 (0.1.50): mode hubs gained a first shared multi-sport
queue backed by `multi_sport_queue`: a player can select one or more sports,
match only on overlapping sport choices, and get redirected directly into the
matched sport page with `?mode=<mp|po>&game_id=...`. This pass originally kept
Baseball's old game tables underneath and was superseded by 0.1.51.

Update, 2026-08-03 (0.1.51): Baseball Division Rivalry and Playoffs now use the
same `sport_online_games`, `sport_online_queue`, `sport_online_rematches`,
`sport_online_postgame_exits`, and `sport_online_invites` lifecycle as
Basketball, Hockey, and Football. `/api/sports/baseball/<dr|po>/*` is handled
by the same generic multiplayer routes as the other sports. The shared helpers
adapt Baseball by using the original Baseball player, team, appearance,
powerup, and win-condition tables for validation and rendering while storing
the online game lifecycle in the same sport-scoped tables as every other
sport. Baseball challenge codes also use `sport_online_invites`; do not route
new Baseball multiplayer work through legacy `dr_games`, `po_games`,
`dr_queue`, `po_queue`, `dr_invites`, or `po_invites`.

Update, 2026-08-03 (0.1.52): the top sport tiles on `/division-rivalry` and
`/playoffs` now queue immediately for that selected sport instead of navigating
to the sport home page. Manager Mode and Film Review sport tiles still launch
directly into those games. The separate multi-sport queue panel remains for
players who want to select more than one sport before searching.

Update, 2026-08-03 (0.1.53): fixed mode-hub queue scope and Film Review
archives. Clicking a sport tile on `/division-rivalry` or `/playoffs` now
continues polling only that selected sport; it does not switch to the
multi-sport checkbox selection unless the player clicks the multi-sport
`Find Match` button. Manager Mode and Film Review query launches now call
`startBp()` and `startFr()` directly after profile bootstrap, rather than
routing through the sport home mode picker. `/film-review` shows a same-width
archive dropdown directly under each sport tile, with labels such as
`#2 - Aug 2 - in progress`; selecting an archived puzzle navigates directly to
that sport's Film Review puzzle URL.

Update, 2026-08-03 (0.1.54): static CSS and JavaScript assets now include the
visible app version as a query string, for example `main.js?v=0.1.54`, so
browsers and Vercel do not keep stale hub launch code after deploys. Sport page
query launches now run after the profile bootstrap attempt even if bootstrap
throws, so `/baseball?mode=bp` calls `startBp()` directly instead of leaving
the player on the Baseball mode picker.

Update, 2026-08-03 (0.1.55): fixed the sport-page query launch blocker. Sport
pages do not render the home-page profile/account/friends controls, but
`main.js` was binding those listeners unconditionally before the query-launch
handler. The bindings are now null-safe, and profile, leaderboard, and friends
refreshes skip home-only DOM when absent. This allows `/baseball?mode=bp` and
other mode-hub URLs to reach `startBp()` or `startFr()` instead of staying on
the sport mode picker.

Update, 2026-08-03 (0.1.56): sport pages now render direct-launch query
parameters into `body` data attributes, such as `data-launch-mode="bp"`.
`main.js` reads those attributes before `window.location.search`. This makes
the path from `/manager-mode` -> Baseball equivalent to clicking Baseball ->
Manager Mode, even if the URL query string is later removed by history cleanup
or browser navigation quirks.

Update, 2026-08-03 (0.1.57): mode-first solo/daily launches no longer depend
on query strings or profile bootstrap timing. `/manager-mode/<sport>` and
`/film-review/<sport>` render the sport page with the appropriate launch mode.
The mode hub sport tiles use those routes. On sport pages, Manager Mode and
Film Review launch immediately when `data-launch-mode` is `bp` or `fr`, while
profile bootstrap continues in the background. This makes Homepage -> Baseball
-> Manager Mode and Homepage -> Manager Mode -> Baseball converge on the same
in-game state.

Update, 2026-08-03 (0.1.58): `/manager-mode/<sport>` and
`/film-review/<sport>` are now canonical launch shortcuts instead of alternate
sport-page URLs. They set a short-lived launch cookie and redirect to
`/<sport>`, so Homepage -> Baseball -> Manager Mode and Homepage -> Manager
Mode -> Baseball both end at `/baseball` while still starting Manager Mode.

Update, 2026-08-03 (0.1.59): mode-first launches now preserve their return
context. The game still runs at the canonical sport URL, but a launch from
`/manager-mode/<sport>` exits back to `/manager-mode`, and a launch from
`/film-review/<sport>` exits back to `/film-review`. Sport-first launches keep
the existing behavior and exit back to that sport's mode picker.

Update, 2026-08-03 (0.1.60): public mode URLs are now short and hyphen-free:
`/manager`, `/film`, `/division`, and `/playoffs`. Mode-first sport launches
use `/manager/<sport>` and `/film/<sport>`, then redirect into the canonical
sport URL for gameplay. Old `/manager-mode`, `/film-review`, and
`/division-rivalry` paths remain compatibility redirects only.

Update, 2026-08-03 (0.1.61): Manager Mode loading labels are sport-specific
and capitalized: Baseball Leadoff, Basketball Tipoff, Football Snapper, and
Hockey Faceoff. The server now uses a small psycopg connection pool on warm
instances (`psycopg[binary,pool]`) while retaining the old direct-connection
fallback. This should reduce repeated Supabase connection overhead after cold
start; true first-load latency may still include Vercel and Supabase wake-up
time.

Update, 2026-08-03 (0.1.62): `/film` archive dropdowns now use a neutral
selector row, so choosing Today's puzzle triggers navigation even when Today
is already the default listing. Opening an unseen archive Film Review records
that puzzle as in progress; completed/failed archive attempts update the
archive status but daily streak logic still only counts won dates. `/manager`
now shows each sport's daily starter with headshot, uses the same daily starter
when a Manager Mode run starts, and includes a sport-filtered Manager
leaderboard panel with personal/global all-time, personal/global today, and a
daily records dropdown.

Update, 2026-08-03 (0.1.63): `/film` now loads all sport archive dropdowns
through one `/api/film/archive_summary` request and uses the label `Choose
lineup...` with two-digit years in archive dates. Returning users on mode hubs
use the locally stored guest ID immediately and refresh profile bootstrap in
the background, avoiding a slow profile roundtrip before archives or Manager
leaderboards render. `/manager` daily starter cards are laid out side-by-side
inside sport tiles, and daily starter selection now uses recent, higher-volume
players with image-backed candidates where available. Manager Mode scores are
stored as full lineup length, including the starter, and the records archive
only shows entries from 2026-08-01 onward. Manager timeout finalization retries
until the server confirms game over, fixing missing game-over banners.

Open data-quality note: Alex Groza exposed that early NBA/BAA teammate coverage
and search availability still need a dedicated historical audit. The daily
starter pool now avoids these early-era records, but the broader historical NBA
graph should be validated before old NBA players are used as default starters
or prominent puzzle anchors.

Update, 2026-08-03 (0.1.64): fixed two cross-sport Manager Mode parity bugs.
`bp_runs.seed_player_id` no longer carries the original Baseball-only foreign
key to `players(player_id)`, because NBA/NHL/NFL seeds use sport-prefixed IDs
such as `nhl:8471469`. That obsolete constraint could make non-baseball
timeouts crash while saving the run, returning an HTML error page and causing
the browser's JSON parse failure instead of a game-over banner. Cross-sport
card hydration now deduplicates player-team-season rows before building team
year ranges, fixing repeated Hockey lines such as Pekka Rinne's Nashville
tenure. The shared `api()` helper now handles non-JSON server responses with a
readable error instead of surfacing raw `JSON.parse` text.

Update, 2026-08-04 (0.1.65): Manager Mode game-over text now reports full
lineup length including the starter, matching saved leaderboard scores. Film
Review daily attempts are now keyed by unit as well as sport/date, so Football
offense and defense are separate 12-player lineups with separate archive rows,
statuses, and solve rates. `/film/football` defaults to offense if no unit is
provided, preventing the old combined offense+defense deck. `/film` shows
sport streaks, today solve percentages, and a two-player preview for today's
lineup; Football exposes explicit Offense and Defense buttons and archive
entries include unit labels. `/manager` now loads lightweight tile data from
`/api/manager/tiles` first, then fills the heavier leaderboard from
`/api/manager/summary` afterward.

Update, 2026-08-04 (0.1.66): Manager Mode daily starters are now persisted in
`manager_daily_starters` by sport and Central date, so they do not change
between requests or Vercel instances during the same day. `/film` renders
player previews as a right-side column inside sport tiles. Football Film
Review is represented by one football tile split horizontally into Offense and
Defense halves; each half has its own streak, preview, and solve rate, while
the shared Football archive dropdown includes unit labels. Archive dropdowns
now say `Select Archived Tape...`.

Update, 2026-08-04 (0.1.67): `/film` Football now renders Offense and Defense
as two stacked selectable boxes rather than side-by-side controls. Film preview
names get a wider adaptive column and no longer break inside words. Manager
Mode daily starter selection avoids repeating starters from the prior 21 days
when choosing future persisted starters, while preserving existing saved daily
rows forever. Timed move submissions now send the browser's remaining time and
the server allows a narrow 1.25-second grace window when the player submitted
at the buzzer, preventing valid Manager, Division Rivalry, and Playoffs moves
from losing solely to request latency.

Update, 2026-08-04 (0.1.68): `/film` hub tiles now put league, sport, streak,
and today's solve percentage on the left side, with only the two preview
players on the right. Football Film Review is two independent stacked cards:
Offense has its own archive dropdown between Offense and Defense, while
Defense has its own archive dropdown below Defense aligned with the other
sport archive row. Hovering one Football unit no longer highlights the other.

Update, 2026-08-04 (0.1.69): `/film` applies a compact Hockey-only tile rule
so Hockey's main Film Review button stays in line with the tighter Football
Offense/Defense cards without changing the Baseball and Basketball buttons
the user liked.

Update, 2026-08-04 (0.1.70): `/film` sport tiles no longer stretch to match
the tallest item in their grid row. This keeps Hockey and its archive dropdown
at the same natural size as Football Offense, leaving the empty space below
Hockey and beside Football Defense intentionally unused for now.

Update, 2026-08-04 (0.1.71): `/film` now treats Football Offense and Football
Defense as two ordinary sport-grid items rather than nesting both inside one
Football tile. Baseball, Basketball, Hockey, Football Offense, and Football
Defense therefore use the same button and archive dropdown sizing in the same
two-column grid. Removed the special Football/Hockey sizing overrides that
caused the previous stretch/shrink cycle.

Update, 2026-08-04 (0.1.72): `/film` keeps Football Defense in the right
column directly below Football Offense by inserting a desktop-only empty grid
spacer before the Defense tile. The spacer is hidden on mobile, where the Film
choices collapse to one column.

Update, 2026-08-04 (0.1.73): API routes now return JSON for unexpected server
exceptions instead of Flask HTML error pages, so the browser no longer reports
opaque `500 non-JSON response` alerts. Daily Film Review puzzle rows are also
validated before use; if an old persisted row has the wrong date, unit, deck,
or slot shape, the server deletes and regenerates that row for the requested
sport/date/unit. This was added after a reported Football Defense archive #3
launch failure.

Update, 2026-08-04 (0.1.74): Film Review terminology and results were updated
across sports. Football feedback now says `COMPLETION` and `INCOMPLETION`.
Winning shows `Fully Scouted`; losing shows `Benched`; final detail text is
`x/y Lineup`. Finished Film Review chains render
chronologically from top to bottom, and a loss reveal fills the lineup board as
a key with earned players green and missed players red. `/film` sport buttons
and archive dropdowns use statuses `new`, `unseen`,
`in progress`, `benched`, and `fully scouted`, and include puzzle-level fully
scouted status. User-facing percentages were later removed in 0.2.17.

Update, 2026-08-05 (0.1.75): Film Review button statuses are now title case
(`New`, `In Progress`, `Benched`, `Fully Scouted`). Final daily Film
Review banners show the current streak; archived attempts omit streak text.
The in-game Film Review Archive filters Football by the active unit, so
Defense no longer lists Offense tapes, and archive actions preserve the unit.
Cross-sport Film Review team autocomplete now uses explicit current NBA, NHL,
and NFL team-name lists instead of raw `sport_teams` names, avoiding entries
such as `AFM`, `ANA`, `ARI`, or historical relocated names. Shared-link display
also canonicalizes old/current franchise names for Film Review answers.

Update, 2026-08-05 (0.1.76): Mode hub pages (`/manager`, `/film`,
`/division`, `/playoffs`) now use normal header controls: Exit to home, a `?`
rules modal, and Playoffs-specific Win Conditions and Powerups reference
buttons. Sport/home page `?` rules were expanded into structured explanations
for all four modes, and the home/sport `Ref` button now opens Playoffs
win-condition and powerup reference content. Film Review archive rows now show
one `Continue` button for in-progress old games; only Benched/Fully Scouted
archive rows show Review and Retry. Football Film hub typography was normalized
through the shared Film tile styles.

Update, 2026-08-05 (0.1.77): Added a global `[hidden]` CSS rule so author
styles cannot override hidden UI state. This fixes the Lineup and sport-specific
out toggles appearing on the homepage, sport pages, and Film Review screens;
they should only appear during active Manager Mode, Division Rivalry, or
Playoffs games.

Update, 2026-08-05 (0.2.0): Cross-sport mode integration is now considered the
first 0.2 baseline. The visible How to Play rules were expanded on homepage,
sport pages, and mode hubs to explain teammate links, player actions, team
marks, maxed teams, daily Film Review tapes, online turn flow, rematches,
Playoffs powerups, and Playoffs win conditions. Shared mode-hub queue status
now checks Baseball in the same `sport_online_games` table as NBA, NHL, and
NFL, fixing a Baseball `/division` or `/playoffs` wait-state mismatch after a
match is created. Hub-created multiplayer redirects now include
`source=division` or `source=playoffs`, so exiting a hub-launched match can
return to the proper mode page.

Update, 2026-08-14 (0.2.1): direct sport tiles on `/division` and `/playoffs`
now navigate to that sport's normal queue screen, preserving its single-sport
queue, challenge-code, and Playoffs preference controls. The shared multi-sport
queue and direct sport queues now match each other under the same per-mode
advisory lock. A direct Hockey queue can therefore immediately match a
Baseball/Hockey/Football multi-sport search on Hockey; the resulting game uses
the existing sport page and game lifecycle. Verified this exact Division
Rivalry scenario against the runtime configuration.

Update, 2026-08-14 (0.2.2): Film hub summary no longer generates and hydrates
daily preview cards for all sports during page load, removing the largest
source of repeat navigation delay. Direct mode and matched-game launches hide
the sport home screen while the launch request bootstraps, preventing a visible
flash of the sport mode tiles before the requested queue or game screen.

Update, 2026-08-14 (0.2.3): Film hub archive rates are now fetched as one
grouped aggregate per sport rather than one query per archive day, reducing
runtime summary response from roughly 5.25 seconds to 1.5 seconds in the
runtime check. Player preview cards load in a separate non-blocking request,
so the Film hub is usable before their data arrives. Multi-sport queue choices
and Playoffs preferences are stored locally; `Find New Match` after a game
entered from `/division` or `/playoffs` returns to that hub and resumes the
same multi-sport search. Sport-page games retain their sport-page requeue flow.

Update, 2026-08-14 (0.2.4): multi-sport matched-game redirects now fetch the
game immediately with the stored guest id rather than waiting for profile
bootstrap. Returning to a multi-sport mode hub with `Find New Match` preserves
the selected sports and Playoffs condition choices but does not automatically
requeue; the player can adjust the loadout and explicitly search again.

Update, 2026-08-14 (0.2.5): all active game modes now enforce a modern-era
floor of 2000 for autocomplete eligibility and teammate links across MLB, NBA,
NHL, and NFL. Historical records remain in the catalog for a later expansion,
but a pre-2000-only player or a pre-2000 teammate connection cannot be used
today. Random Playoffs assignments now exclude each guest's three most recent
random conditions within the same sport; explicit condition choices are not
altered. The local SQLite playtest path applies the same recent-repeat rule
for its in-memory session.

Update, 2026-08-14 (0.2.6): reset all derived gameplay records to align with
the modern-era scope, including scores, leaderboards, ELO, team-out counts,
daily attempts, active games, daily starters, and persisted Film Review decks.
Accounts, auth, friendships, and athlete catalog records were retained. Film
Review was backfilled from 2026-08-01 through 2026-08-14 for all sports and
both Football units (70 puzzles). New dates are still generated and persisted
on first request. Daily generators now prefer player pairs with exactly one
valid shared team-year; when a multi-year overlap is used, solved links show
all valid answers. The TeamMateTag header now links home without an underline,
all sports are marked playable on the home page, and sport/mode copy was
rewritten to describe the actual rules.

Update, 2026-08-14 (0.2.7): Supabase was pruned to the active 2000-present
catalog while retaining a complete local historical snapshot at
`db/archive/teammatetag_historical_catalog_2026-08-14.sqlite` (SHA-256
`221eb75ef592de85115c057b15a07f061282081b25b193519a4e17736dc69f29`). The
archive is deliberately ignored by Git. Removed cross-sport pre-2000
appearances, team seasons, season traits, and historical-only player metadata;
Baseball was already modern-era for appearances, so only historical-only player
metadata was removed. After `VACUUM FULL`, public Supabase table storage fell
from about 170 MB to about 72 MB. All five Film Review generators were checked
against the reduced runtime catalog successfully.

Update, 2026-08-14 (0.2.8): added a verified-headshot pipeline. The
`player_headshots` registry stores a source URL, provider, byte hash,
perceptual hash, dimensions, audit status, and reviewer notes per player;
Supabase stores this lightweight metadata, not image binaries. Player cards
now suppress sources marked `placeholder`, `missing`, `wrong_player`, or
`bad_crop` unless a reviewed fallback URL exists. `scripts/audit_runtime_headshots.py`
downloads and decodes actual image bytes, detects known provider placeholders
and byte-identical collisions, then writes flagged rows to
`raw/headshot_audit_report.csv`. It is resumable by sport/offset/limit because
league CDN rate limits make a 29,560-player scan unsuitable as one request
burst. A localhost-only review UI is available at `/headshot-audit` when the
local Flask server is running; production access requires setting
`HEADSHOT_AUDIT_TOKEN`. Brian Schneider, Luke Ridnour, Trent Cole, Clifton
Geathers, and Jason Krog are seeded as blocked placeholders. The full photo
coverage goal remains active: do not count a HTTP 200 response as a headshot.

Update, 2026-08-14 (0.2.9): the headshot scanner now skips every already
checked registry record by default, not just manual approvals. Repeated
`--limit 500` batches therefore advance through the remaining catalog. Use
`--force` only when intentionally rechecking prior results.

Superseded Football headshot investigation, 2026-08-14/15: old NFL catalog
URLs had thousands of generic placeholders, and the previous ESPN/Wikimedia/
TheSportsDB/FootballDB resolver scripts were replaced by the canonical local
Football registry workflow on 2026-08-29. Do not rerun the old direct resolver
commands. Use `scripts/sync_football_headshots.py`; it validates bytes,
rejects known placeholders, writes one compressed local JPEG per verified
player, and writes explicit missing-player reports for photo-dependent
selection filters.

ESPN recovery, 2026-08-15: the original ESPN fallback incorrectly looped over
unavailable records and never reached all historical ESPN IDs. It was changed
to use the same durable provider-attempt table and prioritize players by games
played. The complete known-ID pass promoted 1,100 more verified ESPN images,
including Thomas Jones and Fred Taylor. `scripts/index_espn_nfl_athletes.py`
builds a local identity index from ESPN's public 20k-player historical NFL
catalog. Use it to match unresolved nflverse players by name and birth date
before requesting an alternate ESPN/college-football portrait. Do not use
Madden game assets: they are not a licensed public media feed for redistribution.

The ESPN index is checkpointed by catalog page in
`raw/espn_nfl_athlete_pages/page_01.csv` through `page_21.csv`; each file holds
up to 1,000 athlete identities. Run the remaining pages sequentially with
`python scripts/index_espn_nfl_athletes.py --page N --workers 16`. This makes
progress observable and prevents a long scan from losing all work. The
TheSportsDB resolver treats 429/5xx/non-JSON responses as transient and does
not permanently mark them as no-match; retryable attempt rows were cleared on
2026-08-15.

Cross-sport headshot pass, 2026-08-15: `scripts/export_headshot_registry.py`
writes a local ignored snapshot of every production source URL, status, hash,
and provider at `raw/headshot_registry_YYYY-MM-DD.csv`. This is the local
record of confirmed mappings; do not needlessly revisit a verified player.
Checkpointed `audit_runtime_headshots.py` batches are running for baseball,
basketball, and hockey while the football resolvers continue. Audit first,
then use provider-specific fallbacks only for the flagged rows.

Cross-sport ESPN identity pass, 2026-08-15: use
`scripts/index_espn_sport_athletes.py` for checkpointed ESPN athlete identity
catalogs. It writes immutable local CSV pages containing ESPN ID, name, birth
date, debut year, active flag, and position. Catalog sizes: MLB 38 pages,
NBA 1 page, NHL 12 pages; the NFL has its existing dedicated 21-page index.
These jobs collect identities only. After a sport's pages are complete, match
the flagged runtime players to ESPN by normalized name plus birth date/career
context, then request and byte-validate the ESPN portrait URLs. TheSportsDB
will be the secondary source, with exact identity checks and the same image
audit; it must never promote a generic placeholder.

Initial image-audit snapshot, 2026-08-15: all active 2000-present catalogs
have completed the byte-level scan. Baseball: 7,168 total, 4,856 verified,
2,312 flagged. Basketball: 2,566 total, 1,705 verified, 861 flagged.
Football: 15,236 total, 10,552 verified, 4,684 flagged. Hockey: 4,590 total,
3,303 verified, 1,287 flagged. "Flagged" means the current URL was proved to
be a placeholder or unavailable; it is not displayable coverage. "Unchecked"
is zero for all four sports. The local registry export remains the durable
record of source URL, provider, hash, dimensions, and audit state.

Important ESPN catalog limitation: the public NBA core catalog returned 614
current athletes on one page, not the full historical league. It is useful for
current NBA IDs and portraits, but historical NBA identity matching must also
use the local `raw/nba_kaggle/positions_v2/NBA_PLAYERS.csv` birth-date source
and TheSportsDB or another validated historical source. The local NBA source
contains player name, debut/final years, position, and birthday. Do not claim
the ESPN catalog is comprehensive for NBA history.

Superseded NBA headshot workflow, 2026-08-29: the old NBA identity bridge,
ESPN catalog pass, BBGM one-off importer, web-image resolver, and their
Basketball-specific CSV outputs were deleted after the verified outputs were
folded into the canonical local cache. Current Basketball headshot truth is
`raw/headshot_registry/basketball_headshots.sqlite` plus exactly one saved
image per player under `raw/player_headshots/basketball/<player_id-safe>.jpg`.
Rebuild with `scripts/sync_basketball_headshots.py`; it proves it can rebuild
from that canonical cache without the old CSV reports.

Current gap reporting, 2026-08-29: `scripts/report_headshot_gaps.py` writes
current per-sport CSVs and `raw/headshot_gap_reports/headshot_gap_summary.md`
from the compact local runtime. Old all-sport headshot reports were deleted.

Small community CSV pass, 2026-08-15: the IvoVillanueva MLB and NHL roster
repositories were assessed. They are current-roster-oriented rather than
historical maps, matching only 8 active baseball gaps and 15 hockey gaps.
`scripts/import_small_community_headshots.py` byte-validated and promoted 7
baseball and 15 hockey URLs as `Community roster CSV`, again marked
playtest-only pending source/license review. Current status after this pass:
baseball 4,863 verified / 2,305 unresolved; basketball 2,463 / 103; football
10,577 / 4,659; hockey 3,318 / 1,272.

Community-source research, 2026-08-15: Reddit and GitHub found no NFL or NHL
equivalent of the 5,408-entry Basketball GM map. NFL community results are
Madden roster/face assets with incomplete or sometimes incorrect portraits,
not a stable player-ID URL database. NHL results include Hockey Legacy Manager
rosters with current-player photos, not a broad downloadable historical map.
MLB has a stronger next lead: the OOTP Developments photo-pack forum hosts
current and historical MLB photo packs, including 2026 updates. Assess the
pack's filename/identifier convention and source before importing; retain each
mapping as playtest-only provenance until a licensing pass.

ESPN/OOTP pass, 2026-08-15: all NFL and NHL ESPN identity pages are complete.
`resolve_sport_espn_headshots.py --sport hockey` matched 1,151 unresolved NHL
identities and promoted 358 validated ESPN portraits. The old NFL ESPN catalog
resolver was deleted after its verified rows were folded into the canonical
Football sync.

Superseded Baseball headshot workflow, 2026-08-29: the old OOTP zip/staging
folder, one-off Baseball Reference/Wikimedia resolver CSVs, and OOTP publish
bridge were deleted after their verified outputs were folded into the canonical
local cache. Current Baseball headshot truth is
`raw/headshot_registry/baseball_headshots.sqlite` plus exactly one saved image
per player under `raw/player_headshots/baseball/<player_id>.<ext>`. Rebuild
with `scripts/sync_baseball_headshots.py`; it now proves it can rebuild from
that canonical cache without the old OOTP source folder.

Manual replacement workflow, 2026-08-15: `scripts/export_headshot_submission_sheet.py`
creates an Excel-friendly CSV with stable sport/player IDs and blank
`replacement_url` / `source_note` fields. `scripts/import_headshot_submissions.py`
downloads every supplied URL, requires a decodable non-placeholder image, then
updates the runtime registry. Current review sheets are generated locally under
the sport-specific review sheets. The sheets and raw images stay
Git-ignored; a reviewer can fill only the two blank fields and hand the file
back to the assistant for validation and import.

NHL historical-photo pass, 2026-08-15: FHM's Historical Photos Megapack 3.5
was downloaded locally from its maintained FHM forum listing (6,650 photos,
updated June 2026). `scripts/import_fhm_historical_nhl_headshots.py` matched
only normalized-name-plus-birth-year identities and found 691 unambiguous
2000-present NHL gaps. All 691 were byte-checked, had no duplicate selected
image hash, were uploaded to public Supabase Storage under
`hockey/fhm-historical/`, and their runtime URLs now resolve publicly. The
current FHM 24-25 pack added another 5 unambiguous current-player photos. NHL
playable headshot gaps fell from 913 to 217. Both FHM sources are community
playtest sources and remain marked for license/source review. The historical
import uses the local-only `py7zr` package (`python -m pip install py7zr`);
do not add it to production Vercel requirements.

Headshot identity audit, 2026-08-15: source imports had created a small number
of duplicate source IDs for the same person. `synchronize_duplicate_headshot_aliases.py`
now copies a verified image across aliases without touching player or teammate
data. It identifies baseball aliases through a shared RetroSheet ID and NHL
aliases through normalized name, birth year, position, and team-season career.
The OOTP importer also permits same-RetroSheet aliases, which restored Kevin
Youkilis under both legacy player IDs from a single OOTP image. Review-sheet
exports now include position and team context, collapse NHL source aliases, and
leave genuine same-name players as separate rows. Current review sheets:
baseball 92 rows, basketball 103 rows, hockey 210 distinct-player rows. The
only remaining repeated NHL display name is the two distinct Alexandre Picards
(defenseman versus left wing).

## Current handoff: headshot and NHL identity cleanup

Update, 2026-08-15: the immediate user goal is accurate, production-visible
headshots for every player in the current 2000-present playable catalog. The
site to test is `https://teammatetag.com`; Vercel deploys from GitHub `main`.
All confirmed registry URLs are used by production cards. Local source archives
and generated review CSVs are under `raw/` and deliberately Git-ignored.

Production headshot work completed:
- The OOTP MLB Facepack V18 has 2,211 unambiguous matched images published to
  the public Supabase Storage bucket `player-headshots` under `baseball/ootp/`.
  The initial 40.22 MB upload completed successfully. Production URLs return
  HTTP 200. OOTP images may later need provider-specific crop treatment.
- The FHM Historical Photos Megapack 3.5 was downloaded locally from the FHM
  forum/Google Drive. Its 6,396 uniquely keyed player photos matched 691
  unresolved 2000-present NHL players by normalized name plus birth year. All
  691 were published under `hockey/fhm-historical/`. The current FHM 24-25
  pack added 5 more under `hockey/fhm-current/`.
- All community/FHM/OOTP content is explicitly marked playtest-only in
  `player_headshots.review_note`; it needs license/source review before any
  commercial release decision.
- Supabase Storage is being used for images, not Postgres. The bucket is public
  and the web app only reads the public object URLs. `SUPABASE_URL` and the
  service-role key are required only in the ignored local `.env` to publish
  assets. The service-role key was supplied in the previous conversation and
  should be rotated later, with the replacement also updated in Vercel if the
  deployed app uses it for Supabase Auth.

Current playable headshot status (raw source-record counts; aliases remain in
the data until the cleanup below):
- Baseball: 5,145 verified, 92 unresolved. Kevin Youkilis was repaired after
  finding that one person existed under `youkike01` and `youklke01`; both now
  use the same OOTP image in production.
- Basketball: 2,463 verified, 103 unresolved.
- Football: 10,783 verified, 4,453 unresolved (3,787 placeholders and 666
  missing). The long-running SportsDB fallback job may still improve this.
- Hockey: 4,374 verified, 215 unresolved raw records. The reviewed NHL sheet
  collapses known duplicate source identities and currently shows 210 distinct
  people.

Review workflow for manual replacements:
- `scripts/export_headshot_submission_sheet.py` creates CSVs with stable IDs,
  position, teams, career years, and blank `replacement_url` / `source_note`.
- `scripts/import_headshot_submissions.py --input <sheet>` validates direct
  image URLs, blocks known placeholder hashes, then updates the live registry.
- Current local review sheets should be regenerated from
  `scripts/report_headshot_gaps.py` output as needed. Do not edit IDs or
  player fields; fill only replacement URL/source note fields in new sheets.
- MLB repeated names remaining in the sheet are genuine different players,
  distinguished by position/team history. NBA's only repeated display name is
  two different Marcus Williams players (PG versus SF). NHL's only remaining
  repeated display name in the corrected sheet is two different Alexandre
  Picards (defenseman versus left wing).
- Specific user questions resolved: `braunry01` is pitcher Ryan Braun
  (2006-07) and is the remaining MLB review-sheet row; famous Brewers outfielder
  Ryan Braun is `braunry02` and has a verified MLBAM photo. Carlos Hernandez
  appears for three distinct older players in the sheet, separated by years,
  position, and teams; the current Kansas City pitcher Carlos Hernandez is a
  separate verified record. Kevin Youkilis is now verified under both legacy
  source IDs and no longer appears in the sheet.

Completed identity cleanup, 2026-08-15:
- `scripts/canonicalize_sport_player_aliases.py` is the production repair pass
  for source-level duplicate sport players and nickname aliases. It writes
  `raw/sport_player_alias_canonicalization.csv` on dry run and applies changes
  only with `--apply`.
- Production NHL cleanup merged 89 Hockey Databank alias records into canonical
  official `nhl:<id>` player records. Examples now resolved: Matthew/Matt
  Grzelcyk, Samuel/Sammy Blais, Alex/Alexander Steen, Dmitri/Dmitry Orlov,
  John/Johnny Gaudreau, Michael/Mike Matheson, Evgeny/Evgenii Dadonov, and
  Anthony/Tony DeAngelo. A final dry run now reports zero NHL merge candidates.
- The same script normalized 1,116 HockeyDB source-team appearances from old
  source codes such as `hdb:CAL`, `hdb:FLO`, `hdb:WAS`, `hdb:CBS`, `hdb:NAS`,
  `hdb:AND`, `hdb:VEG`, and `hdb:PHO` into the runtime team IDs used by the
  game where the target team-season exists.
- `sport_player_aliases` now has 8,849 alias rows. Non-baseball move lookup in
  `game/engine.py` and both local/production sport autocomplete endpoints in
  `web/server.py` now consult this table. Verified examples:
  `Matthew Grzelcyk`, `Samuel Blais`, `Anthony DeAngelo`, `Dmitri Orlov`,
  `John Gaudreau`, `Michael Matheson`, and `Evgeny Dadonov` all return the
  canonical NHL player.
- `scripts/supplement_hockeydb_history.py` was patched so future HockeyDB
  refreshes understand common nickname/formal-name variants and should not
  recreate these duplicate `hdb:*` player rows.

Headshot cleanup snapshot after the identity pass:
- Baseball local canonical cache: 7,389 verified / 0 missing / 0 placeholders
  for the 2000-present playable Baseball catalog. The compact runtime rebuild
  now reads Baseball headshots from
  `raw/headshot_registry/baseball_headshots.sqlite`, and
  `raw/player_headshots/baseball/` contains exactly one validated local image
  for each Baseball player ID. The old OOTP zip/staging folder and the old
  Baseball-specific BRef/Wikimedia/OOTP resolver scripts were deleted after
  the canonical cache proved complete. Production still needs a future clean
  upload/swap from this local cache; do not recreate direct-to-production
  Baseball headshot importers.
- Basketball local canonical cache: 2,601 verified / 0 missing /
  0 placeholders for the 2000-present playable Basketball catalog. The compact
  runtime rebuild now reads Basketball headshots from
  `raw/headshot_registry/basketball_headshots.sqlite`, and
  `raw/player_headshots/basketball/` contains exactly one compressed local JPEG
  for each Basketball player ID. The old Basketball-specific BRef/Wikimedia/
  ESPN/BBGM/web-image scripts and CSVs were deleted after the canonical cache
  proved complete. Production still needs a future clean upload/swap from this
  local cache; do not recreate direct-to-production Basketball headshot
  importers.
- Hockey local canonical cache: 4,655 verified / 0 missing / 0 placeholders
  for the 2000-present playable Hockey catalog. The compact runtime rebuild now
  reads Hockey headshots from `raw/headshot_registry/hockey_headshots.sqlite`,
  and `raw/player_headshots/hockey/` contains exactly one compressed local JPEG
  for each Hockey player ID. The sync fills the canonical cache from the old
  verified local cache, reviewed crops, FHM facepacks, verified source CSVs,
  local NHL roster cache, ESPN catalog images, and official NHL CDN fallbacks;
  it rejects the repeated NHL missing-image placeholder by SHA. The old
  placeholder-heavy Hockey folder was replaced only after the guarded sync hit
  4,655/4,655 verified. Deploy-ready Hockey WebPs live under
  `raw/file_storage/player-headshots/hockey/` and currently total 32.7 MB.
- 2026-08-15 crop cleanup: added `scripts/crop_recent_headshots.py` to normalize
  recent fallback photos into 360x450 card portraits, upload them to Supabase
  Storage under `player-headshots/<sport>/cropped/`, and update both
  `player_headshots` and `sport_player_images`. Published 217 cropped NBA/NHL
  fallback images: all basketball `Web image search` rows, all hockey
  `Web image search` rows, all basketball/hockey `Wikimedia Commons` rows, and
  all hockey `HockeyDB` rows. The cropper has a Wikimedia-specific fetch
  fallback for intermittent HTTP 429s. On 2026-08-15 these 217 rows were
  recropped from their original fallback URLs with looser, higher framing
  (`PORTRAIT_ZOOM=0.95`) after testing showed the first crop was too tight and
  low. Local review files: `raw/cropped_headshots_review.md` and
  `raw/cropped_headshots_review.csv`.
- 2026-08-15 Film Review fixes: archive rows exposed a player's own
  `progress_percent`, but user-facing percentages were removed later in
  0.2.17. A finished daily attempt
  opens as review/retry instead of a dead resume state. Cross-year sports
  (NBA/NHL/NFL) display shared seasons as labels such as `2020-21`, and Film
  Review accepts either year for that season. Added
  `sport_teammate_exclusions` for transaction/date-overlap corrections; seeded
  Brad Wanamaker / Jeff Teague / Boston Celtics / 2020 because Wanamaker left
  before Teague joined for 2020-21. Deleted the cached 2026-08-15 basketball
  puzzle containing that invalid link so it will regenerate.
- Football: 10,863 verified, 666 missing, 3,707 placeholder. The top remaining
  prominent gaps, such as David Harris, Charles Johnson, Adam Jones, and Grady
  Jackson, are still ESPN/nflverse placeholder responses and need another
  source strategy.
- Important current-season data gap: public NHL sources show Matt Grzelcyk had
  a 2025-26 Chicago Blackhawks stint, but the runtime catalog still shows his
  canonical NHL row through Pittsburgh 2024. Treat this as a current-season
  hockey data refresh issue, separate from the alias merge.

Latest code/data commits, all pushed to `main`:
- `f45d23d` Add production MLB headshot publisher.
- `ac85dfc` Record production MLB headshot publication.
- `528892e` Add manual headshot review workflow.
- `79d7241` Import historical NHL playtest headshots.
- `49ee7c8` Audit duplicate player headshot identities.
The current handoff commit includes the most recent team-code/position
normalization and Kevin Youkilis alias repair.

Retention policy, 2026-08-15: preserve every completed ESPN catalog page under
`raw/espn_<league>_athlete_pages/`, including athletes outside the current
2000-present playable catalog. These identity files are a future expansion
asset: when historical players become playable, match their local player record
to the retained ESPN ID and reuse the same validated portrait pipeline. Do not
delete the pre-2000 identity checkpoints merely because they are not currently
eligible in gameplay.

- The apex DNS record is currently missing: public resolvers return no A/AAAA
  record for `teammatetag.com`, while `www.teammatetag.com` has a Vercel CNAME.
  This explains the Firefox failure and can also affect Chrome when its cache
  expires. In Cloudflare DNS, add the exact apex A record shown in Vercel's
  Project Settings > Domains. Vercel's general fallback is `76.76.21.21`.
- Supabase password-reset links may still route through an unwanted Vercel
  sign-in flow. This was explicitly deferred.
- Update `README.md` after the cross-sport data sources and first loader are
  selected. It is currently stale.
- 0.2 follow-up priorities: finish quality-testing `/division` and `/playoffs`
  queue/rematch behavior across all sports, overhaul the UI after functionality
  is stable, fill player-picture gaps with clearer fallback handling, and
  profile storage/load-time/database growth as user volume increases.
- Supabase storage: full NFL roster data (118,070 player-team-seasons) plus
  baseball pair edges exceeded the free project capacity. Do not rerun the
  historical NFL or baseball loaders against production until moving to a
  larger database or changing the connection storage/query strategy.

Update, 2026-08-15 (0.2.11): Film Review quality and speed pass.
- Bumped visible app version to `0.2.11`; legal/account templates were updated
  from stale `0.1.33` text.
- `/film` now uses a single `archive_summary` request. Preview cards are read
  only from already-stored daily puzzles instead of generating/hydrating every
  sport's current puzzle on page load, and preview images use lazy/async
  loading. Test-client timing dropped to roughly 3.0s cold and 1.8s warm from
  this environment.
- Added `scripts/rebuild_film_review_puzzles.py` for repeatable archive
  rebuilds. It clears stored puzzles/attempts/results for selected sports/date
  ranges, validates every adjacent pair, and stores regenerated puzzles.
- Rebuilt Film Review #1 through #15 (`2026-08-01` through `2026-08-15`) for
  baseball, basketball, and hockey. Football was intentionally left alone for a
  later pass.
- Generator now scores candidates by career games, teammate count, recency, and
  headshot provider reliability. Starters are chosen from the top 5 eligible
  players for the opening slot; early links use narrower high-quality windows,
  while later links gradually allow more obscure players. Fallback-photo
  providers are penalized, so searched-web/Wikimedia/HockeyDB-style images are
  avoided near the beginning unless unavoidable.
- Baseball Film Review slot order now begins with `DH` instead of `C` or `SP`
  to avoid obscure catcher/reliever starters. Current sample openings include
  Robinson Cano, Albert Pujols, Ichiro Suzuki, Carlos Beltran, and Nelson Cruz.
  Basketball sample openings include Russell Westbrook, LeBron James, Chris
  Paul, Kyle Lowry, and Stephen Curry. Hockey sample openings include Alex
  Ovechkin, Brad Marchand, David Perron, and James van Riemsdyk.

Update, 2026-08-15 (0.2.12): strict teammate-overlap validation for NBA/NFL.
- Bumped visible app version to `0.2.12`.
- Added compact strict teammate-validation tables:
  `sport_player_stints` and `sport_teammate_stint_coverage`.
- Added `scripts/build_teammate_stints.py`, which builds local stint ranges and
  publishes them to Supabase when `DATABASE_URL` is available.
- Basketball strict coverage now uses NBA game/date evidence from
  `raw/nba_kaggle/PlayerStatistics.csv`, with NBA season start year parsed from
  `gameId` so the 2019-20 COVID bubble does not get mixed into 2020-21.
- Football strict coverage now uses nflverse weekly roster overlap from
  `raw/nfl/weekly_rosters`, excluding free-agent/cut/traded/retired statuses.
- Runtime teammate checks now reject cross-sport links for covered seasons
  unless both players overlap on the same team in the same stint window. This
  applies through `game.engine.get_shared_seasons`, so Manager Mode, Division
  Rivalry, Playoffs, and most typed-link validation share the correction.
- Current strict coverage published to Supabase: basketball 2000-2025
  (14,049 stints) and football 2002-2025 (54,705 stints), 68,754 total rows.
- Verified against Supabase through `PgEngineConn`: Brad Wanamaker/Jeff Teague
  no longer resolve on Boston 2020; Derrick Rose/Carlos Boozer and Devin
  Hester/Matt Forte still resolve.
- Hockey is not strict yet because the current local NHL cache does not contain
  complete per-game or transaction stint windows. It still uses the
  season-level appearance fallback until NHL overlap evidence is added.

Update, 2026-08-15 (0.2.13): strict teammate overlap across all four sports.
- Bumped visible app version to `0.2.13`.
- Added baseball-only strict tables: `player_stints`,
  `teammate_stint_coverage`, and `teammate_exclusions`, with matching SQLite,
  Postgres, and runtime-schema definitions.
- Patched the baseball branch of `game.engine.get_shared_seasons` so covered
  baseball seasons require overlapping player stint ranges.
- Expanded `scripts/build_teammate_stints.py`:
  - `--sports` selector supports targeted rebuilds.
  - MLB stints are derived from official MLB Stats API regular-season
    boxscores, cached under `raw/mlb_statsapi`, with MLBAM IDs mapped back to
    Lahman/Baseball Reference IDs through the Chadwick register.
  - NHL stints are derived from official NHL GameCenter regular-season
    boxscores, cached under `raw/nhl_gamecenter`.
  - Boxscore fetching is parallel and cache-first.
- Published strict stint data to Supabase:
  - baseball: 37,773 stints, 2000-2025 strict coverage.
  - basketball: 14,049 stints, 2000-2025 strict coverage.
  - football: 54,705 stints, 2002-2025 strict coverage.
  - hockey: 25,739 stints, 2000-2025 strict coverage.
- Verified in production through `PgEngineConn`:
  - Kris Bryant / Frank Schwindel and Anthony Rizzo / Frank Schwindel no
    longer resolve through 2021 Cubs season-only overlap.
  - Anthony Rizzo / David Ross and Anthony Rizzo / Gleyber Torres still
    resolve.
  - Patrick Kane / Jonathan Toews still resolves; Kane / Connor Bedard does
    not.
- Film Review candidate generation now filters through strict overlap SQL for
  baseball and all cross-sport generators, preventing daily puzzle builders
  from proposing stale season-level-only links.
- Rebuilt Film Review archive rows for 2026-08-01 through 2026-08-16 for all
  four sports, including football offense and defense: 80 rows total.

Update, 2026-08-15 (0.2.14): headshot status correction and NFL fallback tooling.
- Bumped visible app version to `0.2.14`.
- Clarified the image-count definition:
  - MLB has full playable 2000-present display coverage.
  - NBA and NHL had verified registry URLs that were not published to
    `sport_player_images`; syncing those fixed display coverage to 100%.
  - NFL still has a large usable-image gap when placeholders are counted as
    missing. The correct current gap after two web-image batches and bad-row
    cleanup is 3,843
    playable NFL players with `player_headshots.status IN ('placeholder',
    'missing')`.
- Synced 74 verified NBA/NHL registry headshots into `sport_player_images`.
- Added `scripts/sync_verified_headshots_to_display.py` so verified
  `player_headshots` URLs can be republished into the app display table.
- Superseded NFL web-image resolver notes: verified rows from the old
  source-specific Football passes were folded into
  `scripts/sync_football_headshots.py`; the old resolver scripts and stale
  review reports were deleted during the 2026-08-29 cleanup.
- Fixed `ensure_runtime_schema()` so it no longer tries to add a primary key to
  `film_review_daily_attempts` when the table already has one.
- Important NFL data-quality fix: nflverse 2025 weekly roster rows contained
  some no-identifier records with implausible `years_exp` values, for example
  Bob Stein and Ernie Koy. The football loaders now skip 2002+ rows without a
  durable player identifier, and 31 bad fallback-ID football records were
  removed from production.

Superseded FootballDB/priority headshot workflow, 2026-08-15/16: the old
FootballDB, ESPN, web-image, Wikimedia, manual review, and priority-export
scripts/reports were deleted after the 2026-08-29 canonical Football sync.
Current Football headshot source of truth:
- `scripts/sync_football_headshots.py`
- `raw/headshot_registry/football_headshots.sqlite`
- `raw/player_headshots/football/`
- `raw/headshot_gap_reports/football_missing_after_canonical_sync.csv`
- `raw/headshot_gap_reports/football_missing_50plus_after_canonical_sync.csv`
- `raw/file_storage/manifests/headshots/football_missing.json`
Current local Football coverage is 8,637 verified / 3,138 unresolved across
11,775 runtime players. Among 50+ game players, 3,946 are verified and 746 are
explicitly listed as unresolved. Unresolved Football players stay playable when
typed by a user but should be excluded from photo-dependent starters and Film
Review puzzle generation.

Update, 2026-08-16 (0.2.16): curated puzzles now require verified headshots.
- User decided to stop chasing every obscure NFL photo for now. Remaining NFL
  placeholder/missing players should stay playable in user-driven modes
  (Division Rivalry and Playoffs) if someone names them, but they should not be
  selected by curated daily experiences.
- Bumped visible app version to `0.2.16`.
- `game/film_review_generator.py` now requires `player_headshots.status =
  'verified'` for Film Review eligibility whenever the headshot registry table
  exists. This blocks missing/placeholder/bad-crop NFL players from starters
  and from every planned Film Review card.
- Existing daily Film Review rows are revalidated in `web/server.py`; cached
  puzzles whose deck includes a non-verified headshot are deleted and rebuilt.
- Manager Mode daily starters now require a verified headshot as well, including
  baseball, basketball, hockey, and football. User-played cards in Manager Mode
  may still show placeholders if the user chooses an unresolved player.
- Updated `scripts/validate_film_review_local.py` so football validation checks
  the actual offense/defense puzzle units instead of the obsolete 24-card full
  football lineup.
- Validation run passed:
  `python scripts\validate_film_review_local.py --days 14 --start 2026-08-16`
  generated 14/14 for baseball, basketball, hockey, football offense, and
  football defense.

Update, 2026-08-17 (0.2.17): playtest bug pass for baseball search and Film Review.
- Bumped visible app version to `0.2.17`.
- Fixed baseball autocomplete excluding active/current players. The `players`
  table stores active players with `final_year = NULL`, so autocomplete now
  uses `COALESCE(final_year, 9999) >= 2000`. Verified that `/api/autocomplete`
  and `/api/sports/baseball/autocomplete` both return Kris Bryant for
  `kris bryant`.
- Patched `/api/sports/baseball/autocomplete` to delegate to the established
  baseball autocomplete path so baseball does not use cross-sport search logic.
- Patched cross-sport Manager Mode endpoints to route baseball engine calls
  through `_engine_sport("baseball")`, keeping baseball on the established MLB
  tables if those endpoints are reached.
- Verified Rizzo to Kris Bryant through `/api/bp/move` returns `valid`.
- Removed Film Review percentage display from the end summary, in-game archive,
  and `/film` mode hub labels. API fields may still exist internally, but the
  player-facing percentage is gone.
- Fixed Film Review progress counting on failure: zero solved links now shows
  `0/total`; after the first solved link, progress resumes from the revealed
  lineup count.
- Added `/api/cron/generate-film-review`, which prebuilds today's Film Review
  puzzles for baseball, basketball, hockey, football offense, and football
  defense. It supports optional `CRON_SECRET` through `Authorization: Bearer`
  or `?token=`.
- Updated `vercel.json` with daily cron hits at `05:05 UTC` and `06:05 UTC`.
  The endpoint is idempotent; the two schedules cover midnight Central across
  daylight/standard time. Manual test generated all five daily puzzle units for
  2026-08-17.

Update, 2026-08-17 (0.2.18): Film Review hub storage/performance pass.
- Bumped visible app version to `0.2.18`.
- Film Review daily puzzle rows now store `preview_cards` directly inside the
  immutable puzzle JSON. This makes `/film` read the day's starter preview from
  the stored daily tape instead of hydrating player cards repeatedly on every
  hub load.
- Existing daily puzzle rows are enriched lazily the next time they are read,
  and newly generated rows are stored with preview data immediately.
- `/api/film/archive_summary` now reads all user Film Review attempts in one
  query and computes archive rows/streaks in memory, instead of running
  repeated sport/unit queries.
- `/api/film/archive_summary` and `/api/film/previews` load all current-day
  puzzle previews in one query through `_film_preview_map_for_day`.
- Local endpoint timing after cached previews: first cold test request about
  6.6 seconds in the local shell, repeated warm requests about 0.9 seconds.
  The midnight Vercel cron remains important because it ensures the daily tape
  and preview payload are present before users open `/film`.

Update, 2026-08-17 (0.2.19): Film Review launch payload cache.
- Bumped visible app version to `0.2.19`.
- Film Review daily puzzle rows now also store the full launch payload needed
  by `/api/fr/new` and `/api/sports/<sport>/fr/new`: `card_map` and
  `shared_per_pair`, in addition to the `preview_cards` from 0.2.18.
- Launch routes now copy cards and teammate-link answers from the immutable
  daily puzzle JSON instead of recalculating every player card and every link
  the first time a player opens that day's puzzle.
- Existing puzzle rows are enriched idempotently when read. The cron endpoint
  now supports `?days=N` with a max of 60, so after deploy run
  `/api/cron/generate-film-review?days=60` once to backfill the archive and
  keep first player puzzle loads from doing enrichment work.
- Local launch timing after enrichment: baseball, basketball, hockey, and
  football Film Review starts were about 0.65-0.75 seconds through Flask's test
  client. The remaining time is mostly database round trips and game-row
  creation, not puzzle generation.

Update, 2026-08-18 (0.2.20): cross-year Film Review season input and card ranges.
- Bumped visible app version to `0.2.20`.
- Basketball, hockey, and football Film Review now use split season inputs
  (`YY - YY`) instead of a single year box. The first box auto-advances after
  two digits and pre-fills the first digit of the next season year when obvious.
- Cross-year Film Review validation now requires the exact season span, such as
  `24-25` for the 2024-25 season. Guessing only the ending calendar year no
  longer counts as a season match.
- Baseball Film Review still uses the existing four-digit year input.
- Cross-sport player cards now render consecutive team spans compactly, e.g.
  `Chicago Blackhawks 2007-2023` instead of
  `2007-08 to 2022-23`. Single cross-year seasons still display as
  `2024-25`, and separated same-team returns remain comma-separated ranges.

Update, 2026-08-18 (0.2.21): Film Review season input simplification.
- Bumped visible app version to `0.2.21`.
- Basketball, hockey, and football Film Review now use one editable full
  start-year field, e.g. `2020`, with a read-only suffix that displays the
  submitted season as `2020-21`.
- The submitted value remains the exact season label (`2020-21`), so backend
  validation from 0.2.20 still requires the correct cross-year season instead
  of accepting either calendar year.
- Updated Film Review page and rules copy from "team and year" to
  "team and season" where appropriate.

Update, 2026-08-20 (0.2.22): Film Review no-repeat opening and faster guess response.
- Bumped visible app version to `0.2.22`.
- Film Review generation now reads prior stored daily puzzles and avoids:
  - any prior first-two opening player appearing in the first two slots again;
  - any prior adjacent teammate pair appearing again anywhere in the lineup.
- The no-repeat rule is enforced by daily generation, cron prebuild, and
  `scripts/rebuild_film_review_puzzles.py`. Existing rows that violate the
  rule are considered invalid and rebuilt when read.
- Added seed-suffix retries so deterministic daily puzzles can find an
  alternate lineup without changing the public puzzle date/number.
- Film Review state responses no longer calculate daily streak on every active
  guess. Streak is now computed only when the puzzle is finished, reducing
  unnecessary DB work before showing Hit/Foul/Strike feedback.
- Dry run against production data showed baseball 2026-08-20 would rebuild away
  from the repeated Cano/Overbay opening to Edwin Encarnacion/Jeff Conine.

Update, 2026-08-20 (0.3.00): UI/UX stage started.
- Bumped visible app version to `0.3.00`; this marks the start of the stage 3
  visual and usability pass.
- Added a shared visual foundation in `web/static/style.css`: darker app-style
  shell, sticky translucent header, stronger button/input styling, sport accent
  colors, mode accent colors, improved sport/mode tiles, polished queue panels,
  refined game surfaces, mobile layout tightening, and clearer powerup chip
  colors.
- Homepage mode links now use mode-specific card classes. Sport pages now apply
  the same Manager Mode, Film Review, Division Rivalry, and Playoffs tile
  language through the shared design system.
- Mode hub pages (`/manager`, `/film`, `/division`, `/playoffs`) now share the
  same hub styling, sport tile polish, and multi-sport queue treatment.
- Powerup references on mode hubs now render with the same chip/icon/color
  pattern used inside Playoffs, so the queue/reference/game UI teaches the same
  visual vocabulary.
- This pass is intentionally UI-first and avoids changing teammate matching,
  timer, queue, archive, or gameplay logic. Next UI passes should focus on
  screen-specific information architecture: Playoffs HUD density, mobile
  gameplay ergonomics, profile/friends polish, and Film Review archive browsing.

Update, 2026-08-20 (0.3.01): homepage redesign pass.
- Bumped visible app version to `0.3.01`.
- Root homepage now uses a compact collapsible account tray instead of a large
  profile/account block. The tray shows the active display name and whether the
  user is signed in or playing as a guest.
- Root homepage sport and mode choices are now one equal 8-tile launch grid
  with large color blocks and inline SVG line icons: baseball, basketball,
  puck, football, headset, video camera, foam finger, and trophy.
- Added a stronger display-font stack and brighter color treatment for the
  homepage only. The sport pages keep their existing shared tile foundation for
  now while page-by-page UI work continues.
- Renamed the in-app `Ref` modal title to `Playoffs Reference`.
- Playoffs reference win-condition content now renders as a table distinct from
  powerup chips. Powerup copy was normalized across sports so same-function
  powerups use matching phrasing and keep their shared color/icon treatment.

Update, 2026-08-20 (0.3.02): homepage polish iteration.
- Bumped visible app version to `0.3.02`.
- Added the user-provided Panton trial webfont files under
  `web/static/fonts/WEB/` and configured the site to use Panton first with
  system fonts as fallback. Confirm licensing before production use beyond
  playtesting.
- Root homepage now separates Sports and Gamemodes into two labeled sections.
  Tiles no longer show `Sport` or `Mode` labels.
- Sports tile captions are now `Hit the Diamond`, `Hit the Court`, `Hit the
  Ice`, and `Hit the Field`. Mode tile captions are now `Solo Lineup`,
  `Daily Puzzle`, `Head-to-head`, and `Powers + Win Conditions`.
- Root homepage copy changed to `Pick a Sport or Gamemode`.
- Account tray no longer appends `- guest` for guest profiles.
- Homepage icons were revised: basketball, puck, football, camera, foam finger,
  and trophy line art were cleaned up. Icons now sit bottom-right while names
  stay top-left and captions sit bottom-left.
- Playoffs Reference powerup rows now match the organized two-column structure
  of the win-condition table area, while preserving powerup chip colors.

Update, 2026-08-20 (0.3.03): homepage icon/reference cleanup.
- Bumped visible app version to `0.3.03`.
- Forced root homepage tile icons to bottom-right with final CSS overrides
  because older duplicated homepage rules were overriding the intended position.
- Reworked the Division Rivalry hand/foam-finger icon and Playoffs trophy icon.
- Changed the Playoffs homepage caption from `Powers + Win Conditions` to
  `Powers and Win Conditions` because the trial Panton plus glyph rendered
  poorly.
- Replaced Playoffs Reference powerup letter placeholders with first-pass inline
  SVG line icons across the in-app reference and mode-hub reference. Baseball
  now has bubblegum, pine tar/bat, bat donut/bat, sunglasses, glove, strike
  zone, and flaming-ball/quick-pitch style icons. Basketball, football, and
  hockey use matching sport-themed first-pass line icons for review.
- Removed duplicate powerup names from the reference copy column. The colored
  chip carries the name/icon; the row copy now focuses on the effect.
- Powerup reference rows now use a distinct gray table-like background separate
  from the default dark modal background.

Update, 2026-08-20 (0.3.04): Carter One font trial.
- Bumped visible app version to `0.3.04`.
- Added the user-provided Carter One font under
  `web/static/fonts/carter-one/` and made it the active global site font.
- Kept the earlier Panton files in `web/static/fonts/WEB/` as a fallback and
  comparison option during the UI/UX pass.

Update, 2026-08-20 (0.3.05): LT Karaoke Body and icon polish.
- Bumped visible app version to `0.3.05`.
- Added the user-provided LT Karaoke Body family under
  `web/static/fonts/lt-karaoke-body/` and made it the active global site font.
  Removed the earlier Carter One and Panton font files from local static assets.
- Homepage mode captions now use `Head-to-Head` and `Powerups and Win
  Conditions`.
- Replaced the Division Rivalry homepage icon with a clearer raised index
  finger/number-one hand.
- Reworked first-pass Playoffs powerup SVGs in both `web/static/main.js` and
  `web/static/mode_hub.js`: candy-wrapper Bubblegum, pine-tree Pine Tar,
  clearer Bat Donut bat, mitt-shaped Backup Mitt, 3-by-3 ABS strike zone,
  home-plate Quick Pitch, improved Heat Check flame, locker Sixth Man, circular
  arrows Switch, overhead court Full-Court Press, brighter Trick Play sparkles,
  X/O Package Change, clearer Breakaway puck, faceoff-dot Line Change, and
  action-line Forecheck.
- Added a brighter homepage atmosphere layer with multi-color radial lighting,
  subtle grid texture, and a glassier home panel to move away from the flatter
  dark background.

Update, 2026-08-21 (0.3.06): homepage structure and rules cleanup.
- Bumped visible app version to `0.3.06`.
- Removed the duplicate root homepage `TeamMateTag` heading beneath the header;
  the homepage now keeps `Pick a Sport or Gamemode` as the first-page prompt.
- Removed the hard-edged glass panel around the root homepage launch grid so the
  sport/mode tiles sit directly on the blended background.
- Changed the account tray affordance from `Edit` to `Login` and added more
  spacing between the opened tray summary and profile/login controls.
- Replaced the Division Rivalry homepage hand icon with a foam-finger-like
  number-one outline to avoid the middle-finger read.
- Rewrote the `?` How to Play copy in `web/static/main.js` and
  `web/static/mode_hub.js` for clearer, shorter mode flow explanations:
  Manager Mode, Film Review, Division Rivalry, and Playoffs now define the
  key flow, team-mark rules, sport-specific out terms, and Film Review feedback
  terminology more directly.

Update, 2026-08-21 (0.3.07): rules sheet restructure and icon note.
- Bumped visible app version to `0.3.07`.
- Simplified the Division Rivalry homepage icon again. The raised pointer is
  now on the edge of the hand, with less interior detail, to avoid reading as a
  middle finger.
- Rebuilt the `?` How to Play content in both `web/static/main.js` and
  `web/static/mode_hub.js` as a single non-redundant rules sheet: game modes
  first, vocabulary with examples second, and a sport-term key at the bottom.
- Added rules modal styling for colored game-mode cards, compact vocabulary
  cards, and a responsive sport-term table.
- TODO for the UI/UX pass: revisit the Playoffs Reference icons. Several are
  acceptable placeholders, but the full powerup icon set still needs a more
  deliberate second pass for clarity and consistency.

Update, 2026-08-21 (0.3.08): tighter rules copy and non-bloom color.
- Bumped visible app version to `0.3.08`.
- Rewrote the How to Play rules sheet again to better match the user's style:
  shorter, less repetitive, baseball terms first, with sport-specific wording
  only in the key. Removed the `Top Player` vocabulary card and changed
  `Team Marks` language to `Team Strikes`.
- Kept all public vocabulary labels capitalized, including multi-word terms
  such as `Teammate Link`, `Team-Season`, `Team Strikes`, `Blocked Guess`, and
  `Win Condition`.
- Replaced the corner/radial bloom page background with angled color bands and
  subtle field/court-like texture so color is present without the repeated
  corner-fade effect. Homepage sport tiles now use angled color bands instead
  of radial blooms for the same reason.

Update, 2026-08-21 (0.3.09): scoped modal color pass.
- Bumped visible app version to `0.3.09`.
- Reverted the global dark page shell back to the restrained dark background.
  The user liked the homepage direction and clarified that additional color
  should be focused on modal/reference screens, not the whole homepage.
- Moved the richer angled color treatment into `.modal-content`, especially for
  `?` How to Play and `Ref` / Playoffs Reference surfaces. Rules cards and the
  sport-term table now carry more color while the main page stays calmer.

Update, 2026-08-22: copy editing worksheet.
- Created `docs/TeamMateTag_Copy_Edit_Worksheet.docx` as an editable worksheet
  for the user to revise the `?` How to Play and `Ref` / Playoffs Reference
  copy outside the app. It includes stable IDs, current text, and blank edit
  columns for game modes, vocabulary, sport terms, reference intros,
  win-condition categories, all sport powerups, and win-condition dropdown
  labels.
- Added `scripts/create_copy_edit_worksheet.py` so the worksheet can be
  regenerated from the current known copy structure if needed.

Update, 2026-08-22 (0.3.10): worksheet copy applied and matte texture.
- Bumped visible app version to `0.3.10`.
- Applied the user's filled worksheet edits to the shared `?` How to Play copy
  in both `web/static/main.js` and `web/static/mode_hub.js`.
- Applied Playoffs Reference copy updates for reference intros, win-condition
  category descriptions, and powerup descriptions across baseball,
  basketball, football, and hockey.
- Renamed several powerup display labels from the worksheet: basketball
  `All-Star Call-Up` now displays as `Star Power`, football `Pro Bowl Call-Up`
  now displays as `Bowler`, and hockey `All-Star Call-Up` now displays as
  `All-Star`.
- Updated local Playoffs gameplay thresholds to match the edited reference text
  where the rule changed: hockey `Breakaway` now requires 400+ career goals,
  hockey `Veteran Presence` now requires 800+ career points, and football
  `Trick Play` now uses a 20+ touchdown season stat instead of loose career
  touchdowns.
- Reworked the global background again: no corner bloom and no flat black.
  The site now uses a restrained matte dark gradient with subtle grain,
  low-contrast color wash, and faint field/court-like texture.

Update, 2026-08-22 (0.3.11): sport-specific rules/reference cleanup.
- Bumped visible app version to `0.3.11`.
- Fixed the missed Sport Terms worksheet edits: the Meaning column now uses the
  user's updated definitions, including `Tipped Pass`, basketball `Foul`, and
  `3 Misses and you're Benched`.
- Changed sport-page `?` modals to show only the How to Play Game Modes
  section, using that sport's terms instead of the full homepage vocabulary and
  sport-term table. Root homepage and gamemode hub `?` modals still show the
  broad overview, vocabulary, and Sport Terms key.
- Changed sport-page `Ref` modals so the Win Conditions section lists the
  actual sport-specific Win Condition names and requirements instead of broad
  category rows. Root homepage/gamemode hub reference surfaces may still use
  broad or all-sport overviews.
- Cleaned the gamemode hub queue copy: `Multi-Sport Queue`, removed the helper
  sentence about picking one or more sports, and removed redundant league text
  from the multisport queue options.
- Locked sport colors to the requested set: baseball red, basketball orange,
  hockey blue, football green. This fixes Baseball and Football both reading as
  green on gamemode queue pages.
- Reworked the background again toward a more colorful matte app/game surface:
  color is back in the page background, while `?` and `Ref` modals use a calmer
  readable dark panel with color reserved for cards/tables.
- Refreshed `scripts/create_copy_edit_worksheet.py` so future copy worksheets
  start from the current terms and Ref intro instead of stale 0.3.10 wording.

Update, 2026-08-22 (0.3.12): context-specific rules and Playoffs label cleanup.
- Bumped visible app version to `0.3.12`.
- Replaced the visible diagonal line background with a smoky multi-color dark
  background. User disliked the colored stripe/line treatment and prefers color
  blended into the page more naturally.
- Added more color structure to rules Vocabulary cards and Ref tables so the
  modal content is not plain dark/gray, while keeping text readable.
- Changed gamemode hub `?` modals (`/manager`, `/film`, `/division`,
  `/playoffs`) to show only the selected mode's rules, with no Vocabulary or
  Sport Terms sections.
- Changed in-game sport-page `?` modals so active games show only that specific
  mode's rules using that sport's terminology. Sport home screens still show
  the condensed all-mode game-mode section.
- Updated Playoffs win-condition dropdown labels on the multisport hub and
  sport pages to include the required amount/threshold, e.g. `Sunset Kingdom:
  3 Japanese Players`.
- Fixed Baseball Ring Chaser reference text to match the server rule: 15
  combined World Series rings.

Update, 2026-08-22 (0.3.13): background and modal color correction.
- Bumped visible app version to `0.3.13`.
- User disliked the colored stripe background and also dislikes repeated
  top-left corner color blooms. Replaced the global background with a broader
  multi-color smoky field using red, orange, yellow, green, blue, and violet
  areas distributed around the viewport.
- Removed the repeated corner-fade treatment from `?` and `Ref` content:
  rules cards, Vocabulary cards, modal panels, and Ref tables now use readable
  horizontal color bands, colored borders, and text labels instead of diagonal
  corner blooms.
- Accessibility direction: do not rely on color alone. Keep labels, headings,
  borders, and icons/powerup names visible for colorblind users.

Update, 2026-08-22 (0.3.14): fixed missed background cascade.
- Bumped visible app version to `0.3.14`.
- Corrected a miss from `0.3.13`: the smoky background was scoped mainly to
  `body.dark`, but gamemode hub pages such as `/playoffs` use
  `body[data-mode-hub]` without the `dark` class. The global smoky background
  now applies to `html`, `body`, sport pages, and gamemode hub pages.
- Removed the old body stripe source and replaced sport-tile stripe overlays
  with a subtler bottom color glow.
- Removed the rainbow Win Conditions / Ref table treatment. Ref tables now use
  neutral readable surfaces with a restrained blue header and clear text labels.
- Continued visual direction: no striped backgrounds, no rainbow tables, no
  repeated corner-bloom treatment inside cards/modals/tables.

Update, 2026-08-22 (0.3.15): tile/icon and rules vocabulary distinction.
- Bumped visible app version to `0.3.15`.
- Made the `?` Vocabulary section visually distinct from Game Modes: it now
  reads as compact definition rows with pill labels and left color bars instead
  of another grid of similar feature cards.
- Added the homepage mode icons to sport-page mode buttons and removed their
  generic colored circle pseudo-icon.
- Rebuilt the Division Rivalry icon from scratch so the raised finger is on the
  edge and reads more clearly as a `#1` hand/foam-finger concept instead of a
  middle-finger shape.
- Cleaned gamemode hub sport buttons: removed the giant league ghost text on
  those pages, hid repeated league text, increased sport-name scale, and added
  sport icons in the lower-right so labels do not overlap.

Update, 2026-08-22 (0.3.16): glossary and foam-finger correction.
- Bumped visible app version to `0.3.16`.
- Fixed `/football` sport-page headline from `Hit The Gridiron` to
  `Hit The Field`.
- Reimagined the `?` Vocabulary section as a compact glossary/reference list
  with term labels, definitions, and category color bars instead of card blocks
  that looked too similar to Game Modes.
- Replaced the Division Rivalry icon again after looking up foam-finger shape
  references: now it is a simple foam prop outline with `#1`, minimal lines,
  and no anatomical finger-detail clutter.
- Cleaned more visible rules/button copy to better preserve the capitalization
  style from the copy worksheet.

Update, 2026-08-22 (0.3.17): foam-finger icon retry from user reference.
- Bumped visible app version to `0.3.17`.
- User provided a reference image for the Division Rivalry foam finger. Replaced
  both homepage/sport-page Division Rivalry SVGs with a simpler foam prop
  silhouette: tall raised index finger on the left, rounded finger bumps to the
  right, chunky palm outline, and minimal `#1` interior marks.

Update, 2026-08-22 (0.3.18): foam-finger interior cleanup.
- Bumped visible app version to `0.3.18`.
- Kept the Division Rivalry foam-finger outline but removed the interior finger
  detail lines the user disliked. Replaced them with a path-drawn `#1` so the
  hashtag renders as actual crossing strokes instead of broken text.

Update, 2026-08-22 (0.3.19): foam-finger #1 placement.
- Bumped visible app version to `0.3.19`.
- Kept the Division Rivalry foam-finger outline unchanged. Moved the path-drawn
  `#1` upward and made it slightly larger so it fills the palm better.

Update, 2026-08-22 (0.3.20): stronger foam-finger #1 adjustment.
- Bumped visible app version to `0.3.20`.
- User still saw too much empty palm space above the `#1`; moved the `#1`
  higher again and enlarged it more noticeably while keeping the outline fixed.

Update, 2026-08-22 (0.3.21): sport-page gamemode color alignment.
- Bumped visible app version to `0.3.21`.
- Left the foam finger unchanged after user said it is okay now, maybe slightly
  too big.
- Added sport-page-specific CSS overrides so gamemode buttons match homepage
  gamemode colors: Manager Mode gray, Film Review violet, Division Rivalry
  pink, Playoffs yellow.
Update, 2026-08-22 (0.3.22): playtest bug pass after mobile/Film Review feedback.

- Film Review now sends the current pair's exact valid team-season answers in
  game state. The browser uses those answers for the autocomplete list, so the
  input is now one combined field such as `Chicago Bears 2020-21` instead of
  separate team and year boxes.
- The Film Review answer suggestions are deduped by displayed team plus season,
  which prevents duplicate source IDs from showing the same visible answer
  twice, such as two `Vegas Golden Knights 2017-18` rows.
- Film Review lineup boards now render as collapsible boards and include small
  headshots for filled slots. On narrow mobile screens the board defaults
  collapsed so the two visible players and answer box stay closer together.
- Film Review generation now uses a tighter early-choice window and early-score
  floor. Early links should skew more recent and recognizable while still
  allowing deeper players later in the lineup if needed.
- Added a football Film Review/gameplay guard against suspicious recent-season
  rows where a long-retired player reappears after a multi-year gap. This was
  triggered by a bad `Philip Rivers 2025 Colts` row and now rejects that class
  of link in Film Review generation, Film Review validation, and the shared
  game engine.
- Added football display-name overrides for `Dak Prescott` and `Nyheim Hines`
  so cards, prompts, and autocomplete use the expected public names even if a
  source table contains legal/given-name variants.
- Mobile Lineup/Out panels were compacted into a two-column layout with
  scrollable sections. The ordered Lineup list now uses tabular numbers so
  double-digit entries do not jump or wrap awkwardly.

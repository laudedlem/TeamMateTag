# TeamMateTag redesign: owner preferences and implementation handoff

Read this alongside the TMT5 quick handoff in CLAUDE.md. This is a distilled
reference from the existing development conversations, not a replacement for
the actual code. The most recent owner feedback takes precedence over older
ideas in the dated log. Do not restart the design from scratch.

## Current assignment

The owner is iterating on the offline baseball redesign before extending it
to basketball, hockey, and football. Manager Mode was the design reference;
the last two passes carried the same visual language into the other baseball
modes. The owner has not yet approved the latest pass for production.

On a new machine, begin on the shared offline-ui branch. Follow
OFFLINE-LAPTOP.md, launch the local game, and wait for the owner's next
playtest feedback rather than inventing a new backlog. Provide a working
localhost link whenever making a visible change. Push tested changes on
offline-ui so work resumes on the other computer; do not deploy.

## Visual direction

- Clean browser sports trivia game, inspired by the compact presentation of
  Cine2Nerdle/Krillion, with real sporting objects as the visual language:
  trading cards, dry-erase coaching boards, scorecards and pitch clocks.
- The original cloudy color background was intentionally replaced by tight
  diagonal repeating TMT chains. The connected T crossbars enclose the M.
  Keep the textured monochrome backdrop and refine the rest around it.
- Player cards are intended to look like physical vertical Topps cards,
  not dashboard widgets. Preserve personality in the large bold player name,
  while stats, years and team information use legible, consistent numbers.
- Use the bundled Feltful marker font for coaching board text, strike
  headings and replay, with modest heavier stroke for legibility. The owner
  rejected earlier thin brush fonts and generic computer handwriting.
  Do not apply marker lettering to the player card stats.
- Use efficient space and readable labels. Avoid empty padding, clipped
  text, wrapping one word pointlessly, shifting layouts, or forcing page
  scrolling just to see the current play. Resize content according to
  viewport and actual data rather than one example. Keep the preferred 120%
  scale on tall desktops. Shorter baseball playfields scale all three columns
  together to keep the card vertical and the deck control visible on laptops.
  Mobile keeps a stacked layout.

## Baseball card specification

- Silver leadoff rim/nameplate; subsequent rim and nameplate use the highest
  strike earned by that move: yellow (1), orange (2), red (3). White outlined
  name text must remain clearly legible. Preserve the small baseball corner
  and leadoff label without collisions.
- Position inside white home plate, abbreviated career-year range and flag
  form the bio box. The owner reverted recent unsuccessful bio/plate size
  experiments; keep current proportions unless asked.
- Large round headshot blends into the surrounding team colors (no white
  rectangle behind it). Honors bottom-align with portrait, grow upward,
  and expand the whole section downward beyond six honors. Left-align
  honor names, right-align repeat counts like 2x, only when more than one.
  World Series has no redundant "rings" label. The number of seasons sits
  in two lines at the lower right of the portrait.
- The headshot/honors and team grid share a continuous background from
  primary colors of the player's top three franchises; a one-team player
  uses that team's two colors. Honor text/panel are legible off-colors.
- Teams immediately follow the portrait, no Teams header or separator
  between those two sections. Use actual franchise marks and compact
  continuous year ranges (2012-21), not exhibition teams. Cleveland is
  Guardians, including old seasons. Linked team seasons come first as
  highlighted tiles with the previous player's abbreviated name highlighted
  too. Each linked club uses its own highest strike color, not just the
  overall card color. Remaining career seasons for that club are listed
  separately, so there is no repeated year. Keep balanced rows; requested
  fills for 4-8 teams were 4/0, 3/2, 3/3, 4/3, 4/4 rather than a lone
  bottom tile. Actual code can flex for larger lists.
- Below teams, the Career Record/Season Record sections have consistent black
  section outlines and a rim-colored separator between teams and stats.
  Separate batting and pitching stats. Include career bWAR/fWAR where
  available, useful counting stats and rate stats; season highs include year
  and powerup-relevant stats. Season record ends with bWAR; when fWAR highs
  are missing use another meaningful stat rather than empty fWAR.
- All metadata must come from verified local data, no made-up values or
  duplicated season entries. Do not infer stats from roster presence.

## Manager Mode and the shared competitive layout

The card is the central focus. Default collapsed deck shows only top card;
no second card or old separate link strip. At the bottom, centered on the
card (not viewport), the full-width green Expand Deck/Collapse Deck button
has large white marker lettering. Collapse is translucent over older cards
and opaque at the end. Reserve its space even at leadoff. Expanding must
not resize top card, older cards retain the same styling and the strike
highlights they earned on their own turns.

Left column: three bordered whiteboard/scorecard ledgers in fixed order
Strikeouts, 2 Strikes, 1 Strike. Full perimeter colored border, large
legible marker headings and counts, light-blue dashed line under open
headers, thinner dark dashed ruled paper lines. Blank empty sections.
Team logos/name with grouped two-digit years, efficient inline wrapping.
Each ledger starts with full-width rows, reallocates unused height between
sections, switches to two columns when needed, then scrolls only as last
resort. Strikeouts prioritize visibility and can take height from lower
levels (leave at least one visible row for each open lower ledger).
All three collapse independently and retain their order.

Right column: whiteboard frame with prompt/name next to numeric segmented
pitch clock (including hundredths, no Pitch Clock label). Clear At Bat
search and Guess button. Player autocomplete always has separate name and
career-year lines; do not clip the final row with a pointless scrollbar.
Instant Replay shows both teammates, small headshots and grouped team/year
links, instead of repeating a team name for each year. Wrong guesses give
large readable Not TeamMates or Link Struck Out, names and struck-out seasons
highlighted if relevant, with brush-underlined "Pick a Different TeamMate."
Game-over uses the same whiteboard style and brush-underlined Final.
Text is cleared on each turn/new match; desktop focuses the input when one's
turn starts. Search must remain open, not collapse.

## Last pass: other baseball modes (awaiting owner playtest)

- Division Rivalry and Playoffs queue screens now have whiteboard styling.
  Division Rivalry previously could leave input disabled after startup:
  authoritative zero-countdown poll now enables it, even without a turn
  change. Keep timer and turn logic intact when editing the UI.
- In Playoffs the right rail is Search, Powerups, Win Conditions in that
  order. The latter two independently collapse to actual headers, not
  blank full-height boxes. Win conditions have readable progress dots, count,
  description and small qualified-player headshots/count contributions on
  expansion. Keep those extra details collapsed by default. No unlock notice
  in search (it leaked into Manager Mode). Powerup board indicates opening
  lock; update/remove it when unlocked. Buttons are compact colored/icon
  controls with concise descriptions, not tall narrow text. Last pass made
  Bubblegum fit label + hint in two lines. Check desktop short heights and
  mobile for overflow; scroll inside an open panel only as needed.
- Film Review desktop uses a three-column presentation: previous active
  player at left, next active player in center, archive/diamond/guess board
  at right. Correct solve shifts center player left and brings in a new
  player in center. Below the two cards, show the most recently solved link
  (the previous pair, including both small headshots, actual shared team and
  accepted year). Keep it after an incorrect guess on the new pair.
  Do not reveal current team stints before solving. Whole-lineup expansion
  is deferred for a separate design pass. Offline FR answer matching now
  uses local team aliases, not live Postgres. Last passed a real correct
  answer and a responsive browser check.
- Before wider rollout, confirm the owner likes these layouts. Other sports
  should eventually adapt the same card/board concept with their own stats,
  positions, sport objects and terminology (not baseball-specific art).

## Core gameplay and data invariants

- Manager Mode is solo timed teammate recall. Division Rivalry alternates
  turns with one shared chain. Team-season links count toward a 3-strike
  limit. A player cannot be reused. Incorrect guesses do not end the turn.
  Film Review gives a pair and asks for one valid shared team-season.
  Playoffs adds powerups and win conditions on top of the rivalry rules.
- A teammate must have actually appeared in the same game on the same
  franchise/team as the other player; retain the established MLB pitcher
  exception. Team/history cards only show actually played team-seasons,
  never a future traded-to team or an all-star/exhibition club. Calendar
  career years must include spring appearances as appropriate; use consistent
  existing sport season conventions. Keep suffixes and full names, one
  identity per career, flexible search aliases with one canonical result.
- Playoffs: first four plays lock powerups and win progress. On a powerup
  turn, a normal legal teammate play still counts normal strikes; a qualified
  non-teammate sharing a franchise is an escape with no team-season strike.
  No win-condition credit on powerup-assisted turns. Franchise/qualification
  appears instead of a fictitious team-season when not teammates.
  Time/pressure powerups follow their rules. Normal successful win progress
  needs obvious distinct card coloring for both sides and legible text.
  NFL 20+ TD season uses rushing/receiving TD, not passing TD.
- Live bot fallback: real humans first for 8-10 seconds, temporary guest
  identity, human-like varying time, relevant/famous candidates with chance
  for obscure choices, legal moves/strikes/powerups, no bot leaderboard or
  stored statistics. Bot should not routinely fail on move five with all
  powerups idle; capable of long chains and natural win/loss conditions.
  Rematch retains identity, alternates starter, expires if human stays
  inactive around 25-35 seconds. Do not assume simplified local preview
  bot has identical behavior to production; test production separately
  only after approval.
- Friend matches behave like regular gameplay, with H2H records for exact
  sport/mode, challenge/rematch and saved win-condition preferences. Incoming
  and outgoing challenge cards use consistent colored sport/mode/status
  tags, one live request per direction per friend, 30-second expiration away
  from same finished lobby, resend/clear and independent dismissal. A shared
  finished lobby allows untimed challenges until either leaves; both users
  must enter same agreed game. Leaving mid-match awards opponent win with
  explicit friend-left message. See CLAUDE.md 0.6.xx history for details.
- Film Review puzzles should generally favor recent players (last decade),
  with occasional older eras. Future themed weekdays (e.g., 2000s Tuesday)
  remain an idea, not a mandate to rebuild puzzles during UI work. Search
  must accept historical abbreviations while showing one canonical team/year
  (e.g., ANA -> Los Angeles Angels, Oakland/ATH -> Athletics, Expos/Nationals).

## Technical and release guardrails

- Live teammatetag.com is on main, version 0.6.45 at handoff. Offline CSS/JS
  cache suffix is card51 for CSS and card50 for JS. Only bump live version when actually releasing.
- Keep desktop authoritative for raw archives. Daily sync on login/early
  morning catches missed dates, dedupes into existing player careers,
  packages compact runtime/proofs and staggers verified sports uploads.
  No raw data or duplicated seasons in Supabase; no unnecessary large
  queries, billing changes or capacity spikes. Do not publish from laptop.
- Local snapshot includes compact SQLite, headshots and card sources. It is
  sufficient to play all four modes across all four sports, not to rebuild
  the entire raw pipeline or publish fresh games. All 16 startup checks and
  19 focused tests passed from an extracted package. Refresh data on desktop
  before actual deployment. Some historical and seasonal data issues are
  documented in CLAUDE.md; do not assume fresh season stats beyond snapshot.
- Main UI files are web/templates/index.html, web/static/main.js,
  web/static/style.css, web/static/baseball-card.css and local player payload
  helpers web/server.py and web/baseball_card_data.py. Preserve offline flags.
  Test actual interactions, viewport fit, and error paths, not just syntax.
- Keep the owner informed about meaningful changes. They prefer targeted,
  incremental playtesting over sweeping rewrites, no unapproved changes
  to storage/billing/deployment and concrete verification. If a significant
  data/publishing issue comes up, stop and clarify before risky recovery.

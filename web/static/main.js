// Teammate Tag client. Three modes share this file:
//   home -> mode picker
//   mp   -> Division Rivalry (multiplayer)
//   po   -> Playoffs (multiplayer with powerups)
//   bp   -> Batting Practice (solo timed chain)
//   fr   -> Film Review (daily puzzle)

const els = {
  homeScreen: document.getElementById('home-screen'),
  profileNameInput: document.getElementById('profile-name-input'),
  profileSaveBtn: document.getElementById('profile-save-btn'),
  profileOpenBtn: document.getElementById('profile-open-btn'),
  friendsOpenBtn: document.getElementById('friends-open-btn'),
  profileStatus: document.getElementById('profile-status'),
  accountLoggedOut: document.getElementById('account-logged-out'),
  accountLoggedIn: document.getElementById('account-logged-in'),
  accountUsernameInput: document.getElementById('account-username-input'),
  accountEmailInput: document.getElementById('account-email-input'),
  accountPasswordInput: document.getElementById('account-password-input'),
  accountRegisterBtn: document.getElementById('account-register-btn'),
  accountLoginBtn: document.getElementById('account-login-btn'),
  accountResetBtn: document.getElementById('account-reset-btn'),
  accountLogoutBtn: document.getElementById('account-logout-btn'),
  accountTrayAction: document.getElementById('account-tray-action'),
  accountSummary: document.getElementById('account-summary'),
  accountStatus: document.getElementById('account-status'),
  profileScreen: document.getElementById('profile-screen'),
  friendsScreen: document.getElementById('friends-screen'),
  profileScreenName: document.getElementById('profile-screen-name'),
  profileSportSelect: document.getElementById('profile-sport-select'),
  profileBpBestLabel: document.getElementById('profile-bp-best-label'),
  profileBpPlaysLabel: document.getElementById('profile-bp-plays-label'),
  profileFrLabel: document.getElementById('profile-fr-label'),
  profileDrEloLabel: document.getElementById('profile-dr-elo-label'),
  profileDrRecordLabel: document.getElementById('profile-dr-record-label'),
  profileTopStruckLabel: document.getElementById('profile-top-struck-label'),
  profileBpBest: document.getElementById('profile-bp-best'),
  profileBpPlays: document.getElementById('profile-bp-plays'),
  profileFrRecord: document.getElementById('profile-fr-record'),
  profileFrStreak: document.getElementById('profile-fr-streak'),
  profileDrElo: document.getElementById('profile-dr-elo'),
  profileDrRecord: document.getElementById('profile-dr-record'),
  profileTopStruck: document.getElementById('profile-top-struck'),
  deleteAccountCard: document.getElementById('delete-account-card'),
  deleteAccountPasswordInput: document.getElementById('delete-account-password-input'),
  deleteAccountBtn: document.getElementById('delete-account-btn'),
  deleteAccountStatus: document.getElementById('delete-account-status'),
  friendsStatus: document.getElementById('friends-status'),
  friendTargetInput: document.getElementById('friend-target-input'),
  friendRequestBtn: document.getElementById('friend-request-btn'),
  incomingRequestsList: document.getElementById('incoming-requests-list'),
  outgoingRequestsList: document.getElementById('outgoing-requests-list'),
  incomingChallengesList: document.getElementById('incoming-challenges-list'),
  outgoingChallengesList: document.getElementById('outgoing-challenges-list'),
  challengeHistoryList: document.getElementById('challenge-history-list'),
  friendsList: document.getElementById('friends-list'),
  friendProfilePanel: document.getElementById('friend-profile-panel'),
  friendDetailLabel: document.getElementById('friend-detail-label'),
  friendProfileName: document.getElementById('friend-profile-name'),
  friendProfileStats: document.getElementById('friend-profile-stats'),
  friendChallengePanel: document.getElementById('friend-challenge-panel'),
  friendProfileClose: document.getElementById('friend-profile-close'),
  siteFooter: document.getElementById('site-footer'),
  startScreen: document.getElementById('start-screen'),
  gameScreen: document.getElementById('game-screen'),
  frScreen: document.getElementById('fr-screen'),
  frSetupScreen: document.getElementById('fr-setup-screen'),

  brandSubtitle: document.getElementById('brand-subtitle'),
  exitBtn: document.getElementById('exit-btn'),
  headerToggles: document.getElementById('header-toggles'),
  toggleLineup: document.getElementById('toggle-lineup'),
  toggleOut: document.getElementById('toggle-out'),
  referenceBtn: document.getElementById('reference-btn'),

  p1Input: document.getElementById('p1-input'),
  p2Input: document.getElementById('p2-input'),
  matchModeTitle: document.getElementById('match-mode-title'),
  startBtn: document.getElementById('start-btn'),
  cancelMatchBtn: document.getElementById('cancel-match-btn'),
  mpStatusText: document.getElementById('mp-status-text'),
  createCodeBtn: document.getElementById('create-code-btn'),
  joinCodeInput: document.getElementById('join-code-input'),
  joinCodeBtn: document.getElementById('join-code-btn'),
  challengeStatusText: document.getElementById('challenge-status-text'),
  challengeBox: document.querySelector('.challenge-box'),
  playoffConditionPicker: document.getElementById('playoff-condition-picker'),
  playoffConditionSelect: document.getElementById('playoff-condition-select'),
  playoffRandomBtn: document.getElementById('playoff-random-btn'),

  turnCard: document.getElementById('turn-card'),
  turnLabel: document.getElementById('turn-label'),
  timer: document.getElementById('timer'),
  currentPlayerName: document.getElementById('current-player-name'),
  winPanel: document.getElementById('win-panel'),
  playoffsMobileInfoSlot: document.getElementById('playoffs-mobile-info-slot'),
  bbPlayoffsPowerupSlot: document.getElementById('bb-playoffs-powerup-slot'),
  bbPlayoffsWinBoard: document.getElementById('bb-playoffs-win-board'),
  playoffsSideInfo: document.getElementById('playoffs-side-info'),
  yourWinBox: document.getElementById('your-win-box'),
  yourWinName: document.getElementById('your-win-name'),
  yourWinDesc: document.getElementById('your-win-desc'),
  yourWinPips: document.getElementById('your-win-pips'),
  oppWinBox: document.getElementById('opp-win-box'),
  oppWinName: document.getElementById('opp-win-name'),
  oppWinDesc: document.getElementById('opp-win-desc'),
  oppWinPips: document.getElementById('opp-win-pips'),
  powerupPanel: document.getElementById('powerup-panel'),
  yourPowerupName: document.getElementById('your-powerup-name'),
  yourPowerupDesc: document.getElementById('your-powerup-desc'),
  oppPowerupName: document.getElementById('opp-powerup-name'),
  oppPowerupDesc: document.getElementById('opp-powerup-desc'),
  guessForm: document.getElementById('guess-form'),
  guessInput: document.getElementById('guess-input'),
  guessBtn: document.getElementById('guess-btn'),
  autocompleteList: document.getElementById('autocomplete-list'),
  feedback: document.getElementById('last-move-feedback'),
  cardStack: document.getElementById('card-stack'),

  sidePanel: document.getElementById('side-panel'),
  lineupSection: document.getElementById('lineup-section'),
  outSection: document.getElementById('out-section'),
  lineup: document.getElementById('lineup'),
  outList: document.getElementById('out-list'),
  outEmpty: document.getElementById('out-empty'),

  gameOverBanner: document.getElementById('game-over-banner'),
  winnerText: document.getElementById('winner-text'),
  gameOverSummary: document.getElementById('game-over-summary'),
  friendChallengeAgainBtn: document.getElementById('friend-challenge-again-btn'),
  friendGameoverChallenge: document.getElementById('friend-gameover-challenge'),
  friendMatchupRecord: document.getElementById('friend-matchup-record'),
  playoffOpeningLock: document.getElementById('playoff-opening-lock'),
  mpRematchStatus: document.getElementById('mp-rematch-status'),
  playAgainBtn: document.getElementById('play-again-btn'),
  requeueBtn: document.getElementById('requeue-btn'),
  homeFromBannerBtn: document.getElementById('home-from-banner-btn'),

  frTurnCard: document.getElementById('fr-turn-card'),
  frTitle: document.getElementById('fr-title'),
  frArchive: document.getElementById('fr-archive'),
  frArchiveList: document.getElementById('fr-archive-list'),
  frStats: document.getElementById('fr-stats'),
  frPairNames: document.getElementById('fr-pair-names'),
  frTeamInput: document.getElementById('fr-team-input'),
  frTeamAutocompleteList: document.getElementById('fr-team-autocomplete-list'),
  frYearInput: document.getElementById('fr-year-input'),
  frSeasonInputs: document.getElementById('fr-season-inputs'),
  frSeasonStartInput: document.getElementById('fr-season-start-input'),
  frSeasonEndDisplay: document.getElementById('fr-season-end-display'),
  frGuessForm: document.getElementById('fr-guess-form'),
  frFeedback: document.getElementById('fr-feedback'),
  frCardStack: document.getElementById('fr-card-stack'),
  frLineupBoard: document.getElementById('fr-lineup-board'),
  bbFilmReplay: document.getElementById('bb-film-replay'),
  bbFilmReplayLink: document.getElementById('bb-film-replay-link'),
  frOffenseBtn: document.getElementById('fr-offense-btn'),
  frDefenseBtn: document.getElementById('fr-defense-btn'),
  frSummaryBanner: document.getElementById('fr-summary-banner'),
  frSummaryText: document.getElementById('fr-summary-text'),
  frSummaryDetail: document.getElementById('fr-summary-detail'),
  frAnswerReveal: document.getElementById('fr-answer-reveal'),
  frHomeBtn: document.getElementById('fr-home'),

  rulesBtn: document.getElementById('rules-btn'),
  rulesModal: document.getElementById('rules-modal'),
  rulesBackdrop: document.getElementById('rules-backdrop'),
  rulesClose: document.getElementById('rules-close'),
  rulesTitle: document.getElementById('rules-title'),
  rulesText: document.getElementById('rules-text'),
};

function on(el, eventName, handler, options) {
  if (el) el.addEventListener(eventName, handler, options);
}

function hasProfileUi() {
  return !!els.profileStatus;
}

let currentMode = 'home';
let game = null;
let frGame = null;
let frBoardCollapsed = null;
let profile = null;
let timerInterval = null;
let countdownInterval = null;
let mpPollInterval = null;
let mpQueuePollInterval = null;
let mpRematchPollInterval = null;
let friendsPollInterval = null;
let friendChallengeCountdownInterval = null;
let friendChallengeExpiryRefreshPending = false;
let mpRequeueRelaxTimeout = null;
let mpPollInFlight = false;
let moveSubmissionInFlight = false;
let mpOpponentTimeoutPollInFlight = false;
let bpTimeoutInFlight = false;
let turnLocalStart = 0;
let lastChainLength = 0;
let activeCountdownKey = '';
let activeTimerKey = '';
let animateNewestCard = false;
let referenceSport = 'baseball';
let launchReturnPath = '';
let feedbackExpandedKey = '';
let feedbackRenderedKey = '';
const expandedWinBoxes = new Set();
let renderedWinGameId = '';
let mobileChainExpanded = false;
let mobileChainGameId = '';

let acItems = [];
let acHighlight = -1;
let acFetchSeq = 0;
let userTypedQuery = '';
let activeGuessContextKey = '';

let teamAcItems = [];
let teamAcHighlight = -1;
let teamAcFetchSeq = 0;
let userTypedTeamQuery = '';
let friendsData = null;
let friendChallengeSelection = { friendUserId: '', friendName: '', sport: 'baseball', mode: 'dr', preference: 'random' };
let friendChallengeSubmitting = false;
let friendGameoverChallengeSelection = null;
let friendChallengeView = 'compose';
let friendGameoverComposerOpen = false;
let friendGameoverRequestKind = 'challenge';
let friendGameoverLobbyLeft = false;
const preloadedHeadshots = new Set();

const GUEST_ID_KEY = 'tt_guest_id';
const CURRENT_SPORT = document.body.dataset.sport || '';
const LOCAL_SOLO_SPORTS = new Set(['football', 'basketball', 'hockey']);
const CROSS_SPORTS_ONLINE = document.body.dataset.crossSportsOnline === 'true';
const OFFLINE_PREVIEW = document.body.dataset.offlinePreview === 'true';
const USE_LOCAL_CROSS_SPORTS = OFFLINE_PREVIEW && !!CURRENT_SPORT;
const SPORT_START_LABELS = {
  baseball: 'Leadoff',
  basketball: 'Tipoff',
  football: 'Snapper',
  hockey: 'Faceoff',
};

function preloadHeadshotUrl(url) {
  url = gameHeadshotUrl(url);
  if (!url || preloadedHeadshots.has(url)) return;
  preloadedHeadshots.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.src = url;
}

function preloadFilmReviewHeadshots(state) {
  const cards = Array.isArray(state?.revealed_cards) ? state.revealed_cards : [];
  cards.forEach((card) => preloadHeadshotUrl(card?.headshot_url));
}

function preloadGameHeadshots(state) {
  const cards = Array.isArray(state?.chain) ? state.chain : [];
  cards.forEach((card) => preloadHeadshotUrl(card?.headshot_url));
  preloadHeadshotUrl(state?.current_player?.headshot_url);
}
const CROSS_YEAR_CAREER_SPORTS = new Set(['basketball', 'football', 'hockey']);

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function localSoloPath(suffix) {
  return (USE_LOCAL_CROSS_SPORTS ? '/api/local/' : '/api/sports/') + CURRENT_SPORT + '/bp/' + suffix;
}

function usesLocalFilmReview() {
  return USE_LOCAL_CROSS_SPORTS;
}

function usesLocalPlayoffs() {
  return USE_LOCAL_CROSS_SPORTS;
}

function localFilmReviewPath(suffix) {
  return (USE_LOCAL_CROSS_SPORTS ? '/api/local/' : '/api/sports/') + CURRENT_SPORT + '/fr/' + suffix;
}

function filmReviewPath(suffix) {
  return CURRENT_SPORT === 'baseball' && !OFFLINE_PREVIEW ? '/api/fr/' + suffix : localFilmReviewPath(suffix);
}

function isCrossSport() {
  return LOCAL_SOLO_SPORTS.has(CURRENT_SPORT);
}

const POWERUP_UI = {
  bubblegum: { icon: 'BG', className: 'bubblegum' },
  pine_tar: { icon: 'PT', className: 'pine-tar' },
  bat_donut: { icon: 'BD', className: 'bat-donut' },
  sunglasses: { icon: 'SG', className: 'sunglasses' },
  backup_mitt: { icon: 'BM', className: 'backup-mitt' },
  abs: { icon: 'ABS', className: 'abs' },
  quick_pitch: { icon: 'QP', className: 'quick-pitch' },
  heat_check: { icon: 'HC', className: 'bubblegum' },
  sixth_man: { icon: '6M', className: 'pine-tar' },
  switch: { icon: 'SW', className: 'bat-donut' },
  mvp_badge: { icon: 'MV', className: 'sunglasses' },
  all_star_callup: { icon: 'AS', className: 'backup-mitt' },
  timeout: { icon: 'TO', className: 'abs' },
  full_court_press: { icon: 'FP', className: 'quick-pitch' },
  trick_play: { icon: 'TP', className: 'bubblegum' },
  iron_man: { icon: 'IM', className: 'pine-tar' },
  package_change: { icon: 'PC', className: 'bat-donut' },
  pro_bowl_callup: { icon: 'PB', className: 'backup-mitt' },
  blitz: { icon: 'BZ', className: 'quick-pitch' },
  breakaway: { icon: 'BA', className: 'bubblegum' },
  veteran_presence: { icon: 'VP', className: 'pine-tar' },
  line_change: { icon: 'LC', className: 'bat-donut' },
  hart_honor: { icon: 'HT', className: 'sunglasses' },
  forecheck: { icon: 'FC', className: 'quick-pitch' },
};

const POWERUP_SVG = {
  bubblegum: '<path d="M8.2 8h7.6v8H8.2z"/><path d="m8.2 9.2-4-1.7 1.1 4.5-1.1 4.5 4-1.7"/><path d="m15.8 9.2 4-1.7-1.1 4.5 1.1 4.5-4-1.7"/><path d="M10.2 10.5h3.6M10.2 13.5h3.6"/>',
  pine_tar: '<path d="M12 3v18"/><path d="m12 4-5 6h10z"/><path d="m12 8-6 7h12z"/><path d="m12 12-7 7h14z"/><path d="M9 21h6"/>',
  bat_donut: '<path d="M6.2 19.2 17 8.4"/><path d="m16.2 5.8 2 2c.5.5.5 1.2 0 1.7l-.7.7-3.7-3.7.7-.7c.5-.5 1.2-.5 1.7 0z"/><path d="M5.1 18.1 7.3 20.3"/><circle cx="11.6" cy="13.8" r="2.6"/><circle cx="11.6" cy="13.8" r="1.1"/>',
  sunglasses: '<path d="M3.5 10.5h17"/><path d="M5 10.5h5l-1 4H6zM14 10.5h5l-1 4h-3z"/><path d="M10 11.3c1.2-.8 2.8-.8 4 0"/>',
  backup_mitt: '<path d="M6.5 19.5c-1.2-2.6-1.6-5.8-.9-9.7.3-1.7 1.5-2.1 2.5-.8l.5.8V5.9c0-1 .7-1.7 1.6-1.7.9 0 1.6.7 1.6 1.7v3.4l.7-2.4c.3-.9 1-1.4 1.8-1.1.8.2 1.2 1 1 1.9l-.6 2.4 1.3-1.8c.6-.8 1.5-.9 2.2-.4.7.5.8 1.4.2 2.2l-4.3 6.2c-1.3 1.9-3.7 2.9-7.6 3.2z"/><path d="M7.6 13.1c2.2 1.5 4.8 1.7 7.7.7"/><path d="M9.3 16.6c1.6.5 3.1.4 4.6-.3"/>',
  abs: '<rect x="5" y="4" width="14" height="16" rx="1.4"/><path d="M5 9.3h14M5 14.7h14"/><path d="M9.7 4v16M14.3 4v16"/>',
  quick_pitch: '<path d="M12 4 19 9v8l-7 3-7-3V9z"/><path d="M8.2 10h7.6M8.2 14h7.6"/>',
  heat_check: '<path d="M12 21c4-2.2 6-5 6-8.4 0-2.1-1-4-2.8-5.4.1 2-.7 3.2-2 4.1.4-3.2-.8-5.7-3.6-7.7.2 2.8-.6 4.4-2 5.9C6.5 10.7 6 12 6 13.6 6 16.7 8 19.2 12 21z"/><path d="M11 18c1.9-1.2 2.8-2.7 2.6-4.5-.7.8-1.4 1.1-2.2 1 .2-1.4-.2-2.7-1.3-3.9-.1 1.3-.5 2.2-1.2 2.9-.5.6-.8 1.3-.8 2.1 0 1.1 1 2 2.9 2.4z"/>',
  sixth_man: '<path d="M6 20V6h12v14"/><path d="M8.5 20v-8h7v8"/><path d="M9 9h2M13 9h2"/><path d="M11 16h2"/><path d="M6 6l2-2h8l2 2"/>',
  switch: '<path d="M7.2 8.4A6 6 0 0 1 17 7.2"/><path d="m17.2 4.8-.2 2.5-2.5-.2"/><path d="M16.8 15.6A6 6 0 0 1 7 16.8"/><path d="m6.8 19.2.2-2.5 2.5.2"/><path d="M9.5 12h5"/>',
  mvp_badge: '<circle cx="12" cy="9" r="4"/><path d="M9.5 12.4 8 20l4-2 4 2-1.5-7.6"/><path d="m12 6.6.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z"/>',
  all_star_callup: '<path d="m12 3 2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8z"/>',
  timeout: '<circle cx="12" cy="12" r="7.5"/><path d="M12 7.5v5l3.2 2"/><path d="M8 3h8"/>',
  full_court_press: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.2"/><path d="M4 9h3.4v6H4M20 9h-3.4v6H20"/><path d="M6.8 7.5h2.2M15 16.5h2.2"/>',
  trick_play: '<path d="M5 17c4-7 8-7 13-7"/><path d="m15.8 7.4 2.7 2.6-2.7 2.6"/><path d="m7 6.2.5 1 .9.4-.9.4-.5 1-.5-1-.9-.4.9-.4z"/><path d="m11 14 .5 1 .9.4-.9.4-.5 1-.5-1-.9-.4.9-.4z"/><path d="m14 5 .4.8.8.3-.8.3-.4.8-.4-.8-.8-.3.8-.3z"/>',
  iron_man: '<path d="M12 3 19 6v5.5c0 4-2.7 7.2-7 9.5-4.3-2.3-7-5.5-7-9.5V6z"/><path d="M9 12h6M12 9v6"/>',
  package_change: '<circle cx="7.5" cy="8" r="2.2"/><path d="M14.5 6.2h4v3.6h-4z"/><path d="M6 15.8h4v3.6H6z"/><circle cx="16.5" cy="17.6" r="2.2"/><path d="M10 8h3.2M13.2 8l-1.4-1.4M13.2 8l-1.4 1.4"/><path d="M14 17.6h-3.2M10.8 17.6l1.4-1.4M10.8 17.6l1.4 1.4"/>',
  pro_bowl_callup: '<path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/><path d="M8 20h8"/>',
  blitz: '<path d="M13 2 5.5 13H12l-1 9 7.5-11H12z"/>',
  breakaway: '<ellipse cx="14" cy="13.5" rx="4.6" ry="2.4"/><path d="M4 8.2h7M3 12.2h8M5 16.2h6"/><path d="M10.4 13.5c1.3-1.5 3-2.1 5.1-1.8"/><path d="M17.8 11.8l2.3-1.3M18.4 14.4l2.6.7"/>',
  veteran_presence: '<path d="M12 3 19 6v5.5c0 4-2.7 7.2-7 9.5-4.3-2.3-7-5.5-7-9.5V6z"/><path d="m8.8 12 2.1 2.1 4.5-5"/>',
  line_change: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="1.8"/><path d="M4.5 12h15"/><path d="M12 4.5v15"/>',
  hart_honor: '<path d="M12 20s-7-4.2-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.8-7 10-7 10z"/><path d="m12 8.2.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3z"/>',
  forecheck: '<path d="M5 18 18 5"/><path d="M15.4 4.8h3.4v3.4"/><path d="M6.6 15.6l2.2 2.2"/><circle cx="8" cy="16" r="1.8"/><path d="M14.5 14.5c-2.2-1.5-4.5-1.4-6.9.3"/><path d="M4 10h4M3 13h3.2"/>',
};

function isOnlineMode(mode = currentMode) {
  return mode === 'mp' || mode === 'po';
}

function onlineApiBase(mode = currentMode) {
  if (USE_LOCAL_CROSS_SPORTS) return '/api/local/' + CURRENT_SPORT + '/' + (mode === 'po' ? 'po' : 'dr');
  if (CURRENT_SPORT === 'baseball') {
    return '/api/sports/baseball/' + (mode === 'po' ? 'po' : 'dr');
  }
  if (isCrossSport() && CROSS_SPORTS_ONLINE) {
    return '/api/sports/' + CURRENT_SPORT + '/' + (mode === 'po' ? 'po' : 'dr');
  }
  if (mode === 'po' && usesLocalPlayoffs()) {
    return '/api/local/' + CURRENT_SPORT + '/po';
  }
  if (mode === 'mp' && LOCAL_SOLO_SPORTS.has(CURRENT_SPORT)) {
    return '/api/local/' + CURRENT_SPORT + '/dr';
  }
  return mode === 'po' ? '/api/po' : '/api/dr';
}

const LOCAL_PLAYOFF_OPTIONS = {
  baseball: [
    ['random', 'Random'], ['sunset_kingdom', 'Sunset Kingdom: 4 Japanese Players'],
    ['havana_heat', 'Havana Heat: 4 Cuban Players'],
    ['maple_corridor', 'Maple Corridor: 5 Canadian Players'],
    ['mvp_circle', 'MVP Circle: 3 MVP Winners'],
    ['young_buck', 'Young Buck: 3 Rookie of the Year Winners'],
    ['gonna_be_golden', 'Gonna Be Golden: 3 Gold Glove Winners'],
    ['secretariat', 'Secretariat: 1 Triple Crown Winner'],
    ['hound_dog', 'Hound-dog: 3 One-Franchise Players'],
    ['great_bambinos', 'Great Bambinos: 2 500-Home-Run Players'],
    ['ring_chaser', 'Ring Chaser: 20 Combined World Series Rings'],
    ['journeyman', 'Journeyman: 3 Seven-Team Players'],
  ],
  basketball: [
    ['random', 'Random'], ['bucket_getter', 'Bucket Getter: 4 Players with 25,000 Career Points'],
    ['season_scorer', 'Scoring Run: 4 Players with a 2,000-Point Season'],
    ['playmaker', 'Table Setter: 4 Players with 7,000 Career Assists'],
    ['three_point_club', 'Deep Range: 4 Players with 2,000 Career Three-Pointers'],
    ['ironhorse', 'Ironhorse: 4 Players with 1,000 Career Games'],
    ['one_team', 'Home Court: 4 Players with 8 Seasons for One Franchise'],
    ['journeyman', 'Frequent Flyer: 4 Players Who Played for 5 Teams'], ['mvp_circle', 'MVP Circle: 3 MVP Winners'],
    ['all_star_marathon', 'All-Star Marathon: 24 Combined All-Star Selections'], ['ring_chaser', 'Ring Chaser: 12 Combined Championships'],
    ['young_guns', 'Young Guns: 3 Rookie of the Year Winners'],
  ],
  football: [
    ['random', 'Random'], ['touchdown_club', 'End Zone: 4 Players with 100 Career Touchdowns'],
    ['season_scorer', 'Season Scorer: 4 Players with a 15-Touchdown Season'],
    ['air_raid', 'Air Raid: 4 Players with 300 Career Passing Touchdowns'],
    ['single_season_passer', 'Sunday Slingers: 4 Players with a 35-Passing-Touchdown Season'],
    ['sack_master', 'Sack Master: 4 Players with 100 Career Sacks'], ['ballhawk', 'Ballhawk: 4 Players with 30 Career Interceptions'],
    ['one_team', 'One Club: 4 Players with 10 Seasons for One Franchise'],
    ['journeyman', 'Journeyman: 4 Players Who Played for 5 Teams'], ['mvp_circle', 'MVP Circle: 3 MVP Winners'],
    ['pro_bowl_marathon', 'Pro Bowl Marathon: 24 Combined Pro Bowl Selections'], ['ring_chaser', 'Ring Chaser: 12 Combined Championships'],
    ['young_guns', 'Fresh Faces: 3 Rookie of the Year Winners'],
  ],
  hockey: [
    ['random', 'Random'], ['sniper', 'Sniper: 4 Players with 500 Career Goals'],
    ['single_season_sniper', 'Rocket Season: 3 Players with a 60-Goal Season'],
    ['playmaker', 'Playmaker: 4 Players with 1,000 Career Assists'],
    ['point_streak', 'Point Machine: 3 Players with a 120-Point Season'],
    ['one_team', 'Lifer: 4 Players with 10 Seasons for One Franchise'],
    ['journeyman', 'Journeyman: 4 Players Who Played for 5 Teams'], ['mvp_circle', 'Hart Club: 3 Hart Trophy Winners'],
    ['all_star_marathon', 'All-Star Marathon: 24 Combined All-Star Selections'], ['ironhorse', 'Ironhorse: 4 Players with 1,200 Career Games'],
    ['ring_chaser', 'Cup Chasers: 14 Combined Stanley Cup Credits'], ['young_guns', 'Fresh Ice: 3 Calder Trophy Winners'],
  ],
};

function configureLocalPlayoffPicker() {
  const options = LOCAL_PLAYOFF_OPTIONS[CURRENT_SPORT];
  if (!options) return;
  const storageKey = 'tt_local_playoff_condition_' + CURRENT_SPORT;
  const saved = window.localStorage.getItem(storageKey) || 'random';
  els.playoffConditionSelect.innerHTML = options.map(([value, label]) =>
    `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
  els.playoffConditionSelect.value = options.some(([value]) => value === saved) ? saved : 'random';
}

function enforceDetailedPlayoffPicker() {
  const options = LOCAL_PLAYOFF_OPTIONS[CURRENT_SPORT];
  if (!options || !els.playoffConditionSelect) return;
  const selected = els.playoffConditionSelect.value || window.localStorage.getItem('tt_local_playoff_condition_' + CURRENT_SPORT) || 'random';
  els.playoffConditionSelect.innerHTML = options.map(([value, label]) =>
    `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
  els.playoffConditionSelect.value = options.some(([value]) => value === selected) ? selected : 'random';
}

function onlineModeName(mode = currentMode) {
  return mode === 'po' ? 'Playoffs' : 'Division Rivalry';
}

function usesSplitSeasonInput() {
  return ['basketball', 'football', 'hockey'].includes(CURRENT_SPORT);
}

function usesConsolidatedFrAnswerInput() {
  return true;
}

function configureFrSeasonInputs() {
  if (usesConsolidatedFrAnswerInput()) {
    if (els.frYearInput) {
      els.frYearInput.hidden = true;
      els.frYearInput.disabled = true;
    }
    if (els.frSeasonInputs) els.frSeasonInputs.hidden = true;
    if (els.frSeasonStartInput) els.frSeasonStartInput.disabled = true;
    return;
  }
  const split = usesSplitSeasonInput();
  if (els.frYearInput) {
    els.frYearInput.hidden = split;
    els.frYearInput.disabled = split || frGame?.finished;
  }
  if (els.frSeasonInputs) els.frSeasonInputs.hidden = !split;
  if (els.frSeasonStartInput) els.frSeasonStartInput.disabled = !split || frGame?.finished;
  updateFrSeasonSuffix();
}

function setFrSeasonInputsDisabled(disabled) {
  if (usesConsolidatedFrAnswerInput()) {
    if (els.frYearInput) els.frYearInput.disabled = true;
    if (els.frSeasonStartInput) els.frSeasonStartInput.disabled = true;
    return;
  }
  if (els.frYearInput) els.frYearInput.disabled = disabled || usesSplitSeasonInput();
  if (els.frSeasonStartInput) els.frSeasonStartInput.disabled = disabled || !usesSplitSeasonInput();
}

function clearFrSeasonInputs() {
  if (els.frYearInput) els.frYearInput.value = '';
  if (els.frSeasonStartInput) els.frSeasonStartInput.value = '';
  updateFrSeasonSuffix();
}

function focusFrSeasonInput() {
  if (usesConsolidatedFrAnswerInput()) {
    els.frGuessForm?.requestSubmit();
    return;
  }
  if (usesSplitSeasonInput()) els.frSeasonStartInput?.focus();
  else els.frYearInput?.focus();
}

function frSeasonGuessValue() {
  if (usesConsolidatedFrAnswerInput()) return parseFrTeamSeasonInput(els.frTeamInput?.value || '').year;
  if (!usesSplitSeasonInput()) return els.frYearInput.value.trim();
  const start = (els.frSeasonStartInput.value || '').trim();
  if (!/^\d{4}$/.test(start)) return '';
  return `${start}-${String((Number(start) + 1) % 100).padStart(2, '0')}`;
}

function frSplitSeasonIsValid() {
  if (usesConsolidatedFrAnswerInput()) return !!parseFrTeamSeasonInput(els.frTeamInput?.value || '').year;
  if (!usesSplitSeasonInput()) return true;
  const startText = (els.frSeasonStartInput.value || '').trim();
  return /^\d{4}$/.test(startText);
}

function updateFrSeasonSuffix() {
  if (!els.frSeasonEndDisplay) return;
  const startText = (els.frSeasonStartInput?.value || '').trim();
  if (!/^\d{4}$/.test(startText)) {
    els.frSeasonEndDisplay.textContent = '- --';
    return;
  }
  els.frSeasonEndDisplay.textContent = `- ${String((Number(startText) + 1) % 100).padStart(2, '0')}`;
}

function digitsOnly(value, maxLen = 4) {
  return String(value || '').replace(/\D/g, '').slice(0, maxLen);
}

function currentFrAnswerOptions() {
  const rows = Array.isArray(frGame?.current_answers) ? frGame.current_answers : [];
  const seen = new Set();
  return rows.map((row) => {
    const seasonLabel = seasonText(row);
    const label = `${row.team_name} ${seasonLabel}`.trim();
    return { ...row, label };
  }).filter((row) => {
    const key = normalize(row.label);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function parseFrTeamSeasonInput(value) {
  const raw = String(value || '').trim();
  const options = currentFrAnswerOptions();
  const exact = options.find((item) => normalize(item.label) === normalize(raw));
  if (exact) return { team: exact.team_name, year: seasonText(exact), matchedOption: exact };

  const seasonMatch = raw.match(/(?:^|\s)(\d{4})(?:\s*-\s*(\d{2}|\d{4}))?\s*$/);
  if (!seasonMatch) return { team: raw, year: '' };
  const year = usesSplitSeasonInput()
    ? `${seasonMatch[1]}-${String((Number(seasonMatch[1]) + 1) % 100).padStart(2, '0')}`
    : seasonMatch[1];
  const team = raw.slice(0, seasonMatch.index).trim();
  return { team, year };
}

async function api(path, body) {
  const r = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  const text = await r.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : {};
  } catch (err) {
    return {
      error: `Server returned ${r.status} ${r.statusText || 'non-JSON response'}.`,
      detail: text.slice(0, 240),
    };
  }
  if (!r.ok && !payload.error) payload.error = `Server returned ${r.status}.`;
  return payload;
}

function storedGuestId() {
  return window.localStorage.getItem(GUEST_ID_KEY) || '';
}

function saveGuestId(guestId) {
  if (!guestId) return;
  window.localStorage.setItem(GUEST_ID_KEY, guestId);
}

function renderProfile() {
  if (!hasProfileUi()) return;
  if (!profile) {
    els.profileStatus.textContent = 'Loading guest profile...';
    els.profileScreenName.textContent = '';
    els.profileBpBest.textContent = '--';
    els.profileBpPlays.textContent = '--';
    els.profileFrRecord.textContent = '--';
    els.profileFrStreak.textContent = '--';
    els.profileDrElo.textContent = '--';
    els.profileDrRecord.textContent = '--';
    els.profileTopStruck.textContent = '--';
    els.deleteAccountCard.hidden = true;
    els.deleteAccountStatus.textContent = '';
    els.accountLoggedOut.hidden = false;
    els.accountLoggedIn.hidden = true;
    els.accountStatus.textContent = '';
    return;
  }
  els.profileNameInput.value = profile.display_name || '';
  const activeProfileName = profile.account?.username || profile.display_name || 'Guest';
  els.profileStatus.textContent = profile.authenticated
    ? activeProfileName
    : profile.account
      ? `${activeProfileName} - Account Found`
      : activeProfileName;
  const selectedSport = els.profileSportSelect?.value || 'baseball';
  const sportTerms = {
    baseball: { reps: 'Manager Mode', out: 'Struck Out' },
    basketball: { reps: 'Manager Mode', out: 'Fouled Out' },
    football: { reps: 'Manager Mode', out: 'Punted' },
    hockey: { reps: 'Manager Mode', out: 'Game Misconduct' },
  }[selectedSport];
  const stats = profile.stats?.sports?.[selectedSport] || profile.stats || {};
  const wins = stats.fr_wins ?? 0;
  const plays = stats.fr_plays ?? 0;
  const drWins = stats.dr_wins ?? 0;
  const drLosses = stats.dr_losses ?? 0;
  els.profileScreenName.textContent = profile.account?.username || profile.display_name || '';
  els.profileBpBest.textContent = String(stats.bp_best ?? 0);
  els.profileBpPlays.textContent = String(stats.bp_plays ?? 0);
  if (selectedSport === 'football') {
    const offenseWins = stats.fr_offense_wins ?? 0;
    const offensePlays = stats.fr_offense_plays ?? 0;
    const defenseWins = stats.fr_defense_wins ?? 0;
    const defensePlays = stats.fr_defense_plays ?? 0;
    els.profileFrRecord.textContent = `O ${offenseWins}-${Math.max(0, offensePlays - offenseWins)} | D ${defenseWins}-${Math.max(0, defensePlays - defenseWins)}`;
  } else {
    els.profileFrRecord.textContent = `${wins}-${Math.max(0, plays - wins)}`;
  }
  els.profileFrStreak.textContent = `${stats.fr_daily_streak ?? 0} ${(stats.fr_daily_streak ?? 0) === 1 ? 'Day' : 'Days'}`;
  els.profileDrElo.textContent = String(stats.dr_elo ?? 1200);
  els.profileDrRecord.textContent = `${drWins}-${drLosses}`;
  const topStruck = stats.top_struck_teams || [];
  els.profileTopStruck.textContent = topStruck.length
    ? topStruck.map((t) => `${t.team_name} ${seasonText(t)} (${t.count})`).join(', ')
    : 'None Yet';
  els.profileBpBestLabel.textContent = `${sportTerms.reps} Longest Lineup`;
  els.profileBpPlaysLabel.textContent = `${sportTerms.reps} Plays`;
  els.profileFrLabel.textContent = 'Film Review Win-Loss';
  els.profileDrEloLabel.textContent = 'Division Rivalry ELO';
  els.profileDrRecordLabel.textContent = 'Division Rivalry Record';
  els.profileTopStruckLabel.textContent = `Teams Most ${sportTerms.out}`;
  if (profile.authenticated) {
    els.accountLoggedOut.hidden = true;
    els.accountLoggedIn.hidden = false;
    els.accountSummary.textContent = profile.account?.email
      ? `${profile.account.username} | ${profile.account.email}`
      : `${profile.account?.username || ""}`;
    els.accountStatus.textContent = '';
    els.accountTrayAction.textContent = 'Log Out';
    els.accountTrayAction.classList.add('is-logout');
  } else {
    els.accountLoggedOut.hidden = false;
    els.accountLoggedIn.hidden = true;
    els.accountSummary.textContent = '';
    els.accountStatus.textContent = 'Sign In to Keep Your Profile and Stats Across Devices.';
    els.accountTrayAction.textContent = 'Login';
    els.accountTrayAction.classList.remove('is-logout');
  }
  els.deleteAccountCard.hidden = !profile.authenticated;
  if (!profile.authenticated) {
    els.deleteAccountStatus.textContent = '';
    els.deleteAccountPasswordInput.value = '';
  }
}

async function bootstrapProfile() {
  if (OFFLINE_PREVIEW) {
    profile = {guest_id: storedGuestId() || crypto.randomUUID(), display_name: 'Guest'};
    saveGuestId(profile.guest_id);
    renderProfile();
    const account = document.getElementById('profile-card');
    if (account) account.hidden = true;
    return;
  }
  profile = await api('/api/profile/bootstrap', { guest_id: storedGuestId() });
  if (profile?.guest_id) saveGuestId(profile.guest_id);
  renderProfile();
  startFriendsPolling();
  refreshFriends();
  if (currentMode === 'fr' && frGame) loadFrArchive();
}

async function saveProfileName() {
  if (!profile?.guest_id) return;
  const display_name = els.profileNameInput.value.trim();
  if (!display_name) return;
  els.profileSaveBtn.disabled = true;
  const next = await api('/api/profile/name', {
    guest_id: profile.guest_id,
    display_name,
  });
  els.profileSaveBtn.disabled = false;
  if (next?.error) {
    els.profileStatus.textContent = next.error;
    return;
  }
  profile = next;
  renderProfile();
}

async function registerAccount() {
  if (!profile?.guest_id) return;
  const username = els.accountUsernameInput.value.trim();
  const email = els.accountEmailInput.value.trim();
  const password = els.accountPasswordInput.value;
  const display_name = username;
  els.accountRegisterBtn.disabled = true;
  const next = await api('/api/account/register', {
    guest_id: profile.guest_id,
    username,
    email,
    password,
    display_name,
  });
  els.accountRegisterBtn.disabled = false;
  if (next?.error) {
    els.accountStatus.textContent = next.error;
    return;
  }
  profile = next;
  saveGuestId(profile.guest_id);
  els.accountEmailInput.value = '';
  els.accountPasswordInput.value = '';
  els.accountStatus.textContent = 'Account created and signed in.';
  renderProfile();
  startFriendsPolling();
  refreshFriends();
}

async function loginAccount() {
  const identifier = els.accountUsernameInput.value.trim();
  const password = els.accountPasswordInput.value;
  els.accountLoginBtn.disabled = true;
  const next = await api('/api/account/login', { identifier, password });
  els.accountLoginBtn.disabled = false;
  if (next?.error) {
    els.accountStatus.textContent = next.error;
    return;
  }
  profile = next;
  saveGuestId(profile.guest_id);
  els.accountPasswordInput.value = '';
  renderProfile();
  startFriendsPolling();
  refreshFriends();
}

async function logoutAccount() {
  await api('/api/account/logout');
  clearInterval(friendsPollInterval);
  window.localStorage.removeItem(GUEST_ID_KEY);
  profile = null;
  friendsData = null;
  renderProfile();
  await bootstrapProfile();
}

async function resetPassword() {
  const identifier = els.accountUsernameInput.value.trim();
  if (!identifier) {
    els.accountStatus.textContent = 'Enter your username or email first.';
    return;
  }
  els.accountResetBtn.disabled = true;
  const res = await api('/api/account/reset_password', { identifier });
  els.accountResetBtn.disabled = false;
  els.accountStatus.textContent = res?.error || 'Password reset email sent if the account exists.';
}

async function deleteAccount() {
  if (!profile?.authenticated || !profile?.guest_id) return;
  const password = els.deleteAccountPasswordInput.value;
  if (!password) {
    els.deleteAccountStatus.textContent = 'Enter your password to delete the account.';
    return;
  }
  const confirmed = window.confirm('Delete this account and all linked profile data? This cannot be undone.');
  if (!confirmed) return;
  els.deleteAccountBtn.disabled = true;
  const res = await api('/api/account/delete', {
    password,
  });
  els.deleteAccountBtn.disabled = false;
  if (res?.error) {
    els.deleteAccountStatus.textContent = res.error;
    return;
  }
  els.deleteAccountStatus.textContent = '';
  els.deleteAccountPasswordInput.value = '';
  await logoutAccount();
}

function currentHandle() {
  return profile?.account?.username || profile?.display_name || 'Your Profile';
}

function renderSimpleList(el, rows, emptyText, actionBuilder) {
  if (!rows || rows.length === 0) {
    el.innerHTML = `<div class="friend-empty">${escapeHtml(emptyText)}</div>`;
    return;
  }
  el.innerHTML = rows.map((row) => {
    const actions = actionBuilder ? actionBuilder(row) : '';
    const isGuestLabel = /^Guest [0-9a-f]{8}$/i.test(row.display_name || '');
    const sub = row.display_name && row.display_name !== row.username && !isGuestLabel
      ? `<div class="friend-sub">${escapeHtml(row.display_name)}</div>`
      : '';
    const label = row.username || row.name || row.display_name || '';
    return `<div class="friend-row">
      <div class="friend-meta">
        <div class="friend-name">${escapeHtml(label)}</div>
        ${sub}
      </div>
      <div class="friend-actions">${actions}</div>
    </div>`;
  }).join('');
}

function wireFriendsActions() {
  document.querySelectorAll('[data-friend-accept]').forEach((btn) => {
    btn.addEventListener('click', () => respondFriendRequest(btn.dataset.friendAccept, true));
  });
  document.querySelectorAll('[data-friend-decline]').forEach((btn) => {
    btn.addEventListener('click', () => respondFriendRequest(btn.dataset.friendDecline, false));
  });
  document.querySelectorAll('[data-friend-cancel]').forEach((btn) => {
    btn.addEventListener('click', () => cancelFriendRequest(btn.dataset.friendCancel));
  });
  document.querySelectorAll('[data-friend-challenge]').forEach((btn) => {
    btn.addEventListener('click', () => openFriendChallenge(btn.dataset.friendChallenge));
  });
  document.querySelectorAll('[data-friend-profile]').forEach((btn) => {
    btn.addEventListener('click', () => openFriendProfile(btn.dataset.friendProfile));
  });
  document.querySelectorAll('[data-challenge-accept]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', () => acceptFriendChallenge(btn.dataset.challengeAccept));
  });
  document.querySelectorAll('[data-challenge-decline]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', () => respondFriendChallenge(btn.dataset.challengeDecline, false));
  });
  document.querySelectorAll('[data-challenge-cancel]').forEach((btn) => {
    btn.addEventListener('click', () => cancelFriendChallenge(btn.dataset.challengeCancel));
  });
  document.querySelectorAll('[data-challenge-clear]').forEach((btn) => {
    btn.addEventListener('click', () => cancelFriendChallenge(btn.dataset.challengeClear, false, true));
  });
  document.querySelectorAll('[data-challenge-resend]').forEach((btn) => {
    btn.addEventListener('click', () => resendFriendChallenge(btn.dataset.challengeResend));
  });
  document.querySelectorAll('[data-friend-request-preference]').forEach((select) => {
    select.addEventListener('change', () => {
      updateFriendChallengePreference(select.dataset.friendRequestPreference, select.value);
    });
  });
  document.querySelectorAll('[data-challenge-dismiss]').forEach((row) => {
    const dismiss = () => cancelFriendChallenge(row.dataset.challengeDismiss);
    row.addEventListener('click', dismiss);
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        dismiss();
      }
    });
  });
  document.querySelectorAll('[data-friend-challenge-sport]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', () => {
      friendChallengeSelection.sport = btn.dataset.friendChallengeSport;
      friendChallengeSelection.preference = savedFriendPlayoffPreference(friendChallengeSelection.sport);
      renderFriendChallengePanel();
    });
  });
  document.querySelectorAll('[data-friend-challenge-mode]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', () => {
      friendChallengeSelection.mode = btn.dataset.friendChallengeMode;
      friendChallengeSelection.preference = savedFriendPlayoffPreference(friendChallengeSelection.sport);
      renderFriendChallengePanel();
    });
  });
  document.querySelectorAll('[data-friend-challenge-send]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      await sendFriendChallenge(
        friendChallengeSelection.friendUserId,
        friendChallengeSelection.sport,
        friendChallengeSelection.mode,
        friendChallengeSelection.preference,
      );
      btn.disabled = false;
    });
  });
  document.querySelectorAll('[data-friend-challenge-view]').forEach((btn) => {
    if (btn.closest('#friend-challenge-panel')) return;
    btn.addEventListener('click', () => {
      friendChallengeView = btn.dataset.friendChallengeView;
      renderFriendChallengePanel();
    });
  });
  if (els.friendProfileClose) {
    els.friendProfileClose.onclick = () => { els.friendProfilePanel.hidden = true; };
  }
}

function wireFriendChallengePanelActions() {
  if (!els.friendChallengePanel) return;
  els.friendChallengePanel.querySelectorAll('[data-friend-challenge-sport]').forEach((btn) => {
    btn.addEventListener('click', () => {
      friendChallengeSelection.sport = btn.dataset.friendChallengeSport;
      friendChallengeSelection.preference = savedFriendPlayoffPreference(friendChallengeSelection.sport);
      renderFriendChallengePanel();
    });
  });
  els.friendChallengePanel.querySelectorAll('[data-friend-challenge-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      friendChallengeSelection.mode = btn.dataset.friendChallengeMode;
      friendChallengeSelection.preference = savedFriendPlayoffPreference(friendChallengeSelection.sport);
      renderFriendChallengePanel();
    });
  });
  els.friendChallengePanel.querySelector('[data-friend-challenge-send]')?.addEventListener('click', async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    await sendFriendChallenge(
      friendChallengeSelection.friendUserId,
      friendChallengeSelection.sport,
      friendChallengeSelection.mode,
      friendChallengeSelection.preference,
    );
    button.disabled = false;
  });
  els.friendChallengePanel.querySelectorAll('[data-friend-challenge-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      friendChallengeView = btn.dataset.friendChallengeView;
      renderFriendChallengePanel();
    });
  });
  els.friendChallengePanel.querySelector('[data-friend-challenge-preference]')?.addEventListener('change', (event) => {
    friendChallengeSelection.preference = rememberFriendPlayoffPreference(
      friendChallengeSelection.sport,
      event.currentTarget.value,
    );
  });
  els.friendChallengePanel.querySelector('[data-challenge-accept]')?.addEventListener('click', (event) => {
    const incoming = friendsData?.incoming_challenges?.find((row) => row.challenge_id === event.currentTarget.dataset.challengeAccept);
    respondFriendChallenge(
      event.currentTarget.dataset.challengeAccept,
      true,
      incoming?.mode === 'po'
        ? (els.friendChallengePanel.querySelector('[data-friend-challenge-preference]')?.value || savedFriendPlayoffPreference(incoming.sport))
        : 'random',
    );
  });
  els.friendChallengePanel.querySelector('[data-challenge-decline]')?.addEventListener('click', (event) => {
    respondFriendChallenge(event.currentTarget.dataset.challengeDecline, false);
  });
  els.friendChallengePanel.querySelector('[data-challenge-clear]')?.addEventListener('click', (event) => {
    cancelFriendChallenge(event.currentTarget.dataset.challengeClear, false, true);
  });
}

function friendChallengeLabel(row) {
  const sport = row.sport ? row.sport[0].toUpperCase() + row.sport.slice(1) : 'Baseball';
  return `${sport} - ${row.mode === 'po' ? 'Playoffs' : 'Division Rivalry'}`;
}

function friendRequestLabel(row) {
  return row.kind === 'rematch' ? 'Rematch' : 'Challenge';
}

function friendRequestClass(row) {
  return `request-sport-${row.sport || 'baseball'} request-mode-${row.mode === 'po' ? 'playoffs' : 'division'}`;
}

function setFriendsSectionState(list, state = '') {
  const section = list?.closest('.profile-detail');
  if (!section) return;
  section.classList.remove('is-friend-section-live', 'is-friend-section-expired', 'is-friend-section-declined');
  if (state) section.classList.add(`is-friend-section-${state}`);
}

function challengeSectionState(rows = [], outgoing = false) {
  if (outgoing && rows.some((row) => row.status === 'declined')) return 'declined';
  if (rows.some((row) => row.status === 'pending' || row.status === 'lobby')) return 'live';
  if (rows.some((row) => row.status === 'expired')) return 'expired';
  return '';
}

function friendChallengeExpiry(row) {
  if (row?.status === 'lobby') return '';
  if (row?.status === 'expired') {
    return '<span class="friend-challenge-expiry is-expired">Expired</span>';
  }
  const expiresAt = Number(row?.expires_at_ms || 0);
  return expiresAt
    ? `<span class="friend-challenge-expiry" data-friend-challenge-expires="${expiresAt}"></span>`
    : '';
}

function syncFriendChallengeCountdowns() {
  const countdowns = [...document.querySelectorAll('[data-friend-challenge-expires]')];
  if (!countdowns.length) {
    clearInterval(friendChallengeCountdownInterval);
    friendChallengeCountdownInterval = null;
    return;
  }
  const now = Date.now();
  let expired = false;
  countdowns.forEach((node) => {
    const seconds = Math.max(0, Math.ceil((Number(node.dataset.friendChallengeExpires) - now) / 1000));
    node.textContent = seconds ? `Expires in ${seconds}s` : 'Expired';
    node.classList.toggle('is-urgent', seconds > 0 && seconds <= 5);
    expired ||= seconds === 0;
  });
  if (expired && !friendChallengeExpiryRefreshPending) {
    friendChallengeExpiryRefreshPending = true;
    window.setTimeout(async () => {
      friendChallengeExpiryRefreshPending = false;
      await refreshFriends();
    }, 150);
  }
  if (!friendChallengeCountdownInterval) {
    friendChallengeCountdownInterval = setInterval(syncFriendChallengeCountdowns, 1000);
  }
}

function friendRequestBadges(row) {
  const sport = (row.sport || 'baseball').replace(/^./, (c) => c.toUpperCase());
  const mode = row.mode === 'po' ? 'Playoffs' : 'Division Rivalry';
  return `<div class="friend-match-request-badges">
    <span class="friend-request-sport">${escapeHtml(sport)}</span>
    <span class="friend-request-mode">${escapeHtml(mode)}</span>
  </div>`;
}

function friendRequestCard(row, direction) {
  const incoming = direction === 'incoming';
  const declined = row.status === 'declined';
  const expired = row.status === 'expired';
  const action = expired
    ? (incoming
      ? `<button class="secondary" type="button" data-gameover-request-clear="${row.challenge_id}">Clear</button>`
      : `<button class="primary" type="button" data-gameover-request-resend="${row.challenge_id}">Resend</button>
         <button class="secondary" type="button" data-gameover-request-clear="${row.challenge_id}">Clear</button>`)
    : incoming
    ? `<button class="primary" type="button" data-gameover-request-accept="${row.challenge_id}">Accept</button>
       <button class="secondary" type="button" data-gameover-request-decline="${row.challenge_id}">Decline</button>`
    : `<button class="secondary" type="button" data-gameover-request-cancel="${row.challenge_id}">${declined ? 'Clear' : 'Cancel'}</button>`;
  return `
    <section class="friend-match-request ${friendRequestClass(row)}${declined ? ' is-declined' : ''}${expired ? ' is-expired' : ''}">
      <div class="friend-match-request-heading">
        <span>${incoming ? 'Incoming' : 'Outgoing'}</span>
        <strong>${escapeHtml(declined ? 'Declined' : friendRequestLabel(row))}</strong>
      </div>
      ${friendRequestBadges(row)}
      ${row.mode === 'po' && !expired && !declined ? friendPlayoffPreferencePicker({
        sport: row.sport,
        preference: incoming ? savedFriendPlayoffPreference(row.sport) : row.win_condition_preference,
      }, 'data-gameover-request', row.challenge_id) : ''}
      ${friendChallengeExpiry(row)}
      <div class="friend-gameover-actions">${action}</div>
    </section>`;
}

function friendFilmStatus(statuses = []) {
  const labels = { unseen: 'Unseen', in_progress: 'In progress', lost: 'Benched', won: 'Fully Scouted' };
  const distinct = [...new Set(statuses.map((status) => labels[status] || 'Unseen'))];
  return distinct.length ? distinct.join(' / ') : 'Unseen';
}

function friendRecord(row = {}) {
  return `${row.won || 0}-${Math.max(0, (row.played || 0) - (row.won || 0))}`;
}

function friendMatchupText(record = {}, mode = currentMode) {
  const label = mode === 'po' ? 'Playoffs' : 'Division Rivalry';
  return `All-Time ${label} Head-to-Head: ${record.won || 0}-${record.lost || 0}`;
}

function savedFriendPlayoffPreference(sport) {
  const options = LOCAL_PLAYOFF_OPTIONS[sport] || [];
  const saved = window.localStorage.getItem(`tt_friend_playoff_condition_${sport}`)
    || profile?.playoff_win_condition_preference
    || 'random';
  return options.some(([value]) => value === saved) ? saved : 'random';
}

function rememberFriendPlayoffPreference(sport, value) {
  const preference = (LOCAL_PLAYOFF_OPTIONS[sport] || []).some(([key]) => key === value) ? value : 'random';
  window.localStorage.setItem(`tt_friend_playoff_condition_${sport}`, preference);
  return preference;
}

function friendPlayoffPreferencePicker(selection, attribute, challengeId = '') {
  const options = LOCAL_PLAYOFF_OPTIONS[selection.sport] || [];
  const selected = rememberFriendPlayoffPreference(
    selection.sport,
    selection.preference || savedFriendPlayoffPreference(selection.sport),
  );
  const control = `${attribute}-preference${challengeId ? `="${escapeHtml(challengeId)}"` : ''}`;
  return `<label class="friend-playoff-picker">Win Condition
    <select ${control}>
      ${options.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('')}
    </select>
  </label>`;
}

function inlineFriendPlayoffPreferencePicker(row, direction) {
  if (row.mode !== 'po' || ['expired', 'declined'].includes(row.status)) return '';
  const preference = direction === 'outgoing'
    ? row.win_condition_preference
    : savedFriendPlayoffPreference(row.sport);
  return friendPlayoffPreferencePicker(
    { sport: row.sport, preference },
    'data-friend-request',
    row.challenge_id,
  );
}

function friendMatchupScore(record = {}) {
  return `${record.won || 0}-${record.lost || 0}`;
}

function friendGameoverRecord(record = {}) {
  return `<div class="friend-gameover-record ${friendRequestClass({ sport: CURRENT_SPORT, mode: currentMode })}">
    ${friendRequestBadges({ sport: CURRENT_SPORT, mode: currentMode })}
    <span class="friend-gameover-record-score">H2H Record: ${escapeHtml(friendMatchupScore(record))}</span>
  </div>`;
}

function gameOverStatsLine(teamsOut, outSummary, friendRecord, friendForfeit) {
  const winner = friendForfeit ? 'You Win' : (game.winner || 'Game Over');
  const time = game.last_move?.outcome === 'timeout' && game.winner ? ' Won on Time' : '';
  return `<span class="game-over-stats">
    <span class="game-over-stat game-over-winner">${escapeHtml(winner + time)}</span>
    <span class="game-over-stat game-over-lineup">Lineup ${escapeHtml(String(game.chain.length))}</span>
    <span class="game-over-stat game-over-strikes">${escapeHtml(String(teamsOut))} Team${teamsOut === 1 ? '' : 's'} ${escapeHtml(outSummary)}</span>
  </span>${friendRecord}`;
}

function friendChallengeChoices(selection, compact = false) {
  const sports = [
    ['baseball', 'Baseball'], ['basketball', 'Basketball'],
    ['football', 'Football'], ['hockey', 'Hockey'],
  ];
  const prefix = compact ? 'data-gameover-challenge' : 'data-friend-challenge';
  return `
    <div class="friend-challenge-group">
      ${compact ? '' : '<span class="profile-detail-label">Sport</span>'}
      <div class="friend-choice-grid friend-sport-choice-grid">
        ${sports.map(([key, label]) => `<button class="friend-choice sport-${key}${selection.sport === key ? ' is-selected' : ''}" type="button" ${prefix}-sport="${key}">${label}</button>`).join('')}
      </div>
    </div>
    <div class="friend-challenge-group">
      ${compact ? '' : '<span class="profile-detail-label">Mode</span>'}
      <div class="friend-choice-grid friend-mode-choice-grid">
        <button class="friend-choice mode-division${selection.mode === 'dr' ? ' is-selected' : ''}" type="button" ${prefix}-mode="dr">Division Rivalry</button>
        <button class="friend-choice mode-playoffs${selection.mode === 'po' ? ' is-selected' : ''}" type="button" ${prefix}-mode="po">Playoffs</button>
      </div>
    </div>
    ${selection.mode === 'po' ? friendPlayoffPreferencePicker(selection, prefix) : ''}`;
}

function renderFriendChallengePanel() {
  if (!els.friendProfilePanel || !friendChallengeSelection.friendUserId) return;
  const { friendName, sport, mode } = friendChallengeSelection;
  const incoming = friendsData?.incoming_challenges?.find(
    (row) => row.user_id === friendChallengeSelection.friendUserId,
  );
  els.friendDetailLabel.textContent = 'Challenge Friend';
  els.friendDetailLabel.hidden = true;
  els.friendProfileName.textContent = `Challenge ${friendName || 'Friend'}`;
  els.friendProfileStats.hidden = true;
  els.friendChallengePanel.hidden = false;
  if (incoming && friendChallengeView === 'incoming') {
    const expired = incoming.status === 'expired';
    const preference = savedFriendPlayoffPreference(incoming.sport);
    els.friendChallengePanel.innerHTML = `
      <div class="friend-challenge-notice${expired ? ' is-expired' : ''}">Incoming ${escapeHtml(friendRequestLabel(incoming))} ${friendChallengeExpiry(incoming)} ${friendRequestBadges(incoming)}</div>
      ${incoming.mode === 'po' && !expired ? friendPlayoffPreferencePicker({ sport: incoming.sport, preference }, 'data-friend-challenge') : ''}
      <div class="friend-gameover-actions">
        ${expired
          ? `<button class="secondary" type="button" data-challenge-clear="${incoming.challenge_id}">Clear</button>`
          : `<button class="primary" type="button" data-challenge-accept="${incoming.challenge_id}">Accept</button>
             <button class="secondary" type="button" data-challenge-decline="${incoming.challenge_id}">Decline</button>`}
        <button class="secondary" type="button" data-friend-challenge-view="compose">Challenge</button>
      </div>`;
    els.friendProfilePanel.hidden = false;
    wireFriendChallengePanelActions();
    return;
  }
  els.friendChallengePanel.innerHTML = `
    ${incoming ? `<button class="secondary friend-challenge-toggle" type="button" data-friend-challenge-view="incoming">Incoming: ${escapeHtml(friendChallengeLabel(incoming))}</button>` : ''}
    ${friendChallengeChoices({ sport, mode })}
    <button class="primary friend-challenge-send" type="button" data-friend-challenge-send>Send ${escapeHtml(sport[0].toUpperCase() + sport.slice(1))} ${escapeHtml(mode === 'po' ? 'Playoffs' : 'Division Rivalry')} Challenge</button>`;
  els.friendProfilePanel.hidden = false;
  wireFriendChallengePanelActions();
}

function openFriendChallenge(friendUserId) {
  const friend = friendsData?.friends?.find((row) => row.user_id === friendUserId);
  friendChallengeSelection = {
    friendUserId,
    friendName: friend?.username || friend?.display_name || 'Friend',
    sport: 'baseball',
    mode: 'dr',
    preference: savedFriendPlayoffPreference('baseball'),
  };
  friendChallengeView = 'compose';
  renderFriendChallengePanel();
}

function renderFriends() {
  if (!els.friendsStatus) return;
  if (!profile?.authenticated) {
    if (els.friendsOpenBtn) els.friendsOpenBtn.textContent = 'Friends';
    els.friendsStatus.textContent = 'Create an Account or Log In to Use Friends.';
    renderSimpleList(els.incomingRequestsList, [], 'Account Required.', null);
    renderSimpleList(els.outgoingRequestsList, [], 'Account Required.', null);
    renderSimpleList(els.incomingChallengesList, [], 'Account Required.', null);
    renderSimpleList(els.outgoingChallengesList, [], 'Account Required.', null);
    renderSimpleList(els.challengeHistoryList, [], 'Account Required.', null);
    renderSimpleList(els.friendsList, [], 'Account Required.', null);
    return;
  }
  if (!friendsData) {
    if (els.friendsOpenBtn) els.friendsOpenBtn.textContent = 'Friends';
    els.friendsStatus.textContent = 'Loading Friends...';
    return;
  }
  const pendingCount = (friendsData.incoming_requests?.length || 0) + (friendsData.incoming_challenges?.length || 0);
  if (els.friendsOpenBtn) els.friendsOpenBtn.textContent = pendingCount > 0 ? `Friends (${pendingCount})` : 'Friends';
  els.friendsStatus.textContent = 'Add Friends by Username or Email.';
  renderSimpleList(
    els.incomingRequestsList,
    friendsData.incoming_requests,
    'No Incoming Requests.',
    (row) => `
      <button class="secondary" type="button" data-friend-accept="${row.request_id}">Accept</button>
      <button class="secondary" type="button" data-friend-decline="${row.request_id}">Decline</button>
    `,
  );
  renderSimpleList(
    els.outgoingRequestsList,
    friendsData.outgoing_requests,
    'No Outgoing Requests.',
    (row) => `<button class="secondary" type="button" data-friend-cancel="${row.request_id}">Cancel</button>`,
  );
  renderSimpleList(
    els.incomingChallengesList,
    friendsData.incoming_challenges,
    'No Incoming Challenges.',
    (row) => row.status === 'expired'
      ? `<button class="secondary friend-request-action friend-request-action--clear" type="button" data-challenge-clear="${row.challenge_id}">Clear</button>`
      : `
      <button class="secondary friend-request-action friend-request-action--accept" type="button" data-challenge-accept="${row.challenge_id}">Accept</button>
      <button class="secondary friend-request-action friend-request-action--challenge" type="button" data-friend-challenge="${row.user_id}">Challenge</button>
      <button class="secondary friend-request-action friend-request-action--decline" type="button" data-challenge-decline="${row.challenge_id}">Decline</button>`,
  );
  els.incomingChallengesList.querySelectorAll('.friend-row').forEach((rowEl, idx) => {
    const row = friendsData.incoming_challenges[idx];
    if (!row) return;
    rowEl.classList.add(...friendRequestClass(row).split(' '));
    if (row.status === 'expired') rowEl.classList.add('is-expired');
    rowEl.querySelector('.friend-meta').insertAdjacentHTML('beforeend', `<div class="friend-sub">${escapeHtml(friendRequestLabel(row))} ${friendRequestBadges(row)} ${friendChallengeExpiry(row)}</div>${inlineFriendPlayoffPreferencePicker(row, 'incoming')}`);
  });
  renderSimpleList(
    els.outgoingChallengesList,
    friendsData.outgoing_challenges,
    'No Outgoing Challenges.',
    (row) => row.status === 'declined'
      ? '<span class="friend-declined-note">Declined - Click to Clear</span>'
      : row.status === 'expired'
        ? `<button class="secondary friend-request-action friend-request-action--resend" type="button" data-challenge-resend="${row.challenge_id}">Resend</button>
           <button class="secondary friend-request-action friend-request-action--clear" type="button" data-challenge-clear="${row.challenge_id}">Clear</button>`
        : `<button class="secondary friend-request-action friend-request-action--cancel" type="button" data-challenge-cancel="${row.challenge_id}">Cancel</button>`,
  );
  els.outgoingChallengesList.querySelectorAll('.friend-row').forEach((rowEl, idx) => {
    const row = friendsData.outgoing_challenges[idx];
    if (!row) return;
    rowEl.classList.add(...friendRequestClass(row).split(' '));
    rowEl.querySelector('.friend-meta').insertAdjacentHTML('beforeend', `<div class="friend-sub">${escapeHtml(friendRequestLabel(row))} ${friendRequestBadges(row)} ${friendChallengeExpiry(row)}</div>${inlineFriendPlayoffPreferencePicker(row, 'outgoing')}`);
    if (row.status === 'declined') {
      rowEl.classList.add('is-declined', 'is-clickable');
      rowEl.dataset.challengeDismiss = row.challenge_id;
      rowEl.tabIndex = 0;
      rowEl.setAttribute('role', 'button');
    }
    if (row.status === 'expired') rowEl.classList.add('is-expired');
  });
  renderSimpleList(
    els.friendsList,
    friendsData.friends,
    'No Friends Yet.',
    (row) => `
      <button class="secondary" type="button" data-friend-profile="${row.user_id}">View</button>
      <button class="secondary" type="button" data-friend-challenge="${row.user_id}">Challenge</button>
    `,
  );
  renderSimpleList(
    els.challengeHistoryList,
    friendsData.challenge_history,
    'No Challenge History Yet.',
    (row) => '',
  );
  setFriendsSectionState(els.incomingRequestsList, friendsData.incoming_requests.length ? 'live' : '');
  setFriendsSectionState(els.outgoingRequestsList, friendsData.outgoing_requests.length ? 'live' : '');
  setFriendsSectionState(els.incomingChallengesList, challengeSectionState(friendsData.incoming_challenges));
  setFriendsSectionState(els.outgoingChallengesList, challengeSectionState(friendsData.outgoing_challenges, true));
  setFriendsSectionState(els.friendsList);
  setFriendsSectionState(els.challengeHistoryList);
  syncFriendChallengeCountdowns();
  els.challengeHistoryList.querySelectorAll('.friend-row').forEach((rowEl, idx) => {
    const row = friendsData.challenge_history[idx];
    if (!row) return;
    rowEl.classList.add(...friendRequestClass(row).split(' '));
    rowEl.innerHTML = `
      <div class="friend-history-summary">
        <div class="friend-meta">
          <div class="friend-name">${escapeHtml(row.won ? 'Win' : 'Loss')} vs ${escapeHtml(row.opponent_label || 'Friend')}</div>
          <div class="friend-sub">Lineup ${escapeHtml(String(row.chain_length || 0))}</div>
        </div>
        ${friendRequestBadges(row)}
      </div>
    `;
  });
  wireFriendsActions();
}

async function refreshFriends() {
  if (!els.friendsStatus) return;
  if (!profile?.authenticated) {
    friendsData = null;
    renderFriends();
    return;
  }
  const next = await api('/api/friends/list');
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  friendsData = next;
  renderFriends();
  renderIncomingFriendGameoverChallenge();
  if (friendsData.matched_redirect && (!isOnlineMode() || game?.finished)) {
    window.location.assign(friendsData.matched_redirect);
  }
}

function startFriendsPolling() {
  clearInterval(friendsPollInterval);
  if (!profile?.authenticated) return;
  friendsPollInterval = setInterval(refreshFriends, 3000);
}

async function openFriends() {
  if (window.location.pathname !== '/friends') {
    window.location.assign('/friends');
    return;
  }
  showScreen('friends');
  await refreshFriends();
  startFriendsPolling();
}

async function sendFriendRequest() {
  if (!profile?.authenticated) {
    els.friendsStatus.textContent = 'You need an account to add friends.';
    return;
  }
  const target = els.friendTargetInput.value.trim();
  if (!target) return;
  const next = await api('/api/friends/request', { target });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  els.friendTargetInput.value = '';
  friendsData = next;
  renderFriends();
}

async function respondFriendRequest(requestId, accept) {
  const next = await api('/api/friends/respond', {
    request_id: requestId,
    accept,
  });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  friendsData = next;
  renderFriends();
}

async function cancelFriendRequest(requestId) {
  const next = await api('/api/friends/request_cancel', {
    request_id: requestId,
  });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  friendsData = next;
  renderFriends();
}

async function sendFriendChallenge(friendUserId, sport, mode, preference = 'random') {
  if (friendChallengeSubmitting) return;
  friendChallengeSubmitting = true;
  const next = await api('/api/friends/challenge', {
    friend_user_id: friendUserId,
    sport,
    mode,
    win_condition_preference: mode === 'po' ? rememberFriendPlayoffPreference(sport, preference) : 'random',
  });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    friendChallengeSubmitting = false;
    return;
  }
  friendsData = next;
  els.friendsStatus.textContent = 'Challenge sent.';
  els.friendProfilePanel.hidden = true;
  renderFriends();
  friendChallengeSubmitting = false;
}

async function resendFriendChallenge(challengeId, fromGameover = false) {
  const row = friendsData?.outgoing_challenges?.find((item) => item.challenge_id === challengeId);
  if (!row) return;
  await sendFriendChallenge(row.user_id, row.sport, row.mode, row.win_condition_preference || 'random');
  if (fromGameover && friendGameoverChallengeSelection) renderFriendGameoverChallenge();
}

function renderFriendGameoverChallenge() {
  const selection = friendGameoverChallengeSelection;
  if (!selection || !els.friendGameoverChallenge) return;
  const incoming = friendsData?.incoming_challenges?.find((row) => row.user_id === selection.friendUserId);
  const outgoing = friendsData?.outgoing_challenges?.find((row) => row.user_id === selection.friendUserId);
  const hasRequests = Boolean(incoming || outgoing);
  if (els.friendChallengeAgainBtn) {
    els.friendChallengeAgainBtn.textContent = incoming ? 'Challenge Friend (1)' : 'Challenge Friend';
  }
  if (!friendGameoverComposerOpen && !hasRequests) {
    els.friendGameoverChallenge.hidden = true;
    return;
  }
  const modeLabel = selection.mode === 'po' ? 'Playoffs' : 'Division Rivalry';
  const sportLabel = selection.sport[0].toUpperCase() + selection.sport.slice(1);
  els.friendGameoverChallenge.hidden = false;
  els.friendGameoverChallenge.classList.toggle('is-lobby-left', friendGameoverLobbyLeft);
  const isRematch = friendGameoverRequestKind === 'rematch';
  els.friendGameoverChallenge.innerHTML = `
    ${friendGameoverLobbyLeft ? `<div class="friend-lobby-left-notice">${escapeHtml(selection.friendName)} Left the Lobby</div>` : ''}
    ${incoming ? friendRequestCard(incoming, 'incoming') : ''}
    ${outgoing ? friendRequestCard(outgoing, 'outgoing') : ''}
    ${friendGameoverComposerOpen ? `
      <div class="friend-gameover-composer">
        <div class="friend-gameover-title">${isRematch ? 'Rematch' : 'Challenge'} ${escapeHtml(selection.friendName)}</div>
        ${isRematch ? (selection.mode === 'po' ? friendPlayoffPreferencePicker(selection, 'data-gameover-challenge') : '') : friendChallengeChoices(selection, true)}
        <div class="friend-gameover-actions">
          <button class="primary" type="button" data-gameover-challenge-send>Send ${escapeHtml(sportLabel)} ${escapeHtml(modeLabel)} ${isRematch ? 'Rematch' : 'Challenge'}</button>
          <button class="secondary" type="button" data-gameover-challenge-close>Close</button>
        </div>
        <p class="muted small" data-gameover-challenge-status></p>
      </div>` : ''}`;
  wireFriendGameoverChallengeActions();
  syncFriendChallengeCountdowns();
}

function wireFriendGameoverChallengeActions() {
  if (!els.friendGameoverChallenge) return;
  els.friendGameoverChallenge.querySelectorAll('[data-gameover-challenge-sport]').forEach((btn) => {
    btn.addEventListener('click', () => {
      friendGameoverChallengeSelection.sport = btn.dataset.gameoverChallengeSport;
      friendGameoverChallengeSelection.preference = savedFriendPlayoffPreference(friendGameoverChallengeSelection.sport);
      renderFriendGameoverChallenge();
    });
  });
  els.friendGameoverChallenge.querySelectorAll('[data-gameover-challenge-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      friendGameoverChallengeSelection.mode = btn.dataset.gameoverChallengeMode;
      friendGameoverChallengeSelection.preference = savedFriendPlayoffPreference(friendGameoverChallengeSelection.sport);
      renderFriendGameoverChallenge();
    });
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-challenge-preference]')?.addEventListener('change', (event) => {
    friendGameoverChallengeSelection.preference = rememberFriendPlayoffPreference(
      friendGameoverChallengeSelection.sport,
      event.currentTarget.value,
    );
  });
  els.friendGameoverChallenge.querySelectorAll('[data-gameover-request-preference]').forEach((select) => {
    select.addEventListener('change', () => {
      updateFriendChallengePreference(select.dataset.gameoverRequestPreference, select.value, true);
    });
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-challenge-close]')?.addEventListener('click', () => {
    els.friendGameoverChallenge.hidden = true;
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-request-accept]')?.addEventListener('click', (event) => {
    const incoming = friendsData?.incoming_challenges?.find((row) => row.challenge_id === event.currentTarget.dataset.gameoverRequestAccept);
    const preference = incoming?.mode === 'po'
      ? (els.friendGameoverChallenge.querySelector('[data-gameover-request-preference]')?.value || savedFriendPlayoffPreference(incoming.sport))
      : 'random';
    respondFriendChallenge(event.currentTarget.dataset.gameoverRequestAccept, true, preference);
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-request-decline]')?.addEventListener('click', (event) => {
    respondFriendChallenge(event.currentTarget.dataset.gameoverRequestDecline, false);
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-request-cancel]')?.addEventListener('click', (event) => {
    cancelFriendChallenge(event.currentTarget.dataset.gameoverRequestCancel, true);
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-request-clear]')?.addEventListener('click', (event) => {
    cancelFriendChallenge(event.currentTarget.dataset.gameoverRequestClear, true, true);
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-request-resend]')?.addEventListener('click', (event) => {
    resendFriendChallenge(event.currentTarget.dataset.gameoverRequestResend, true);
  });
  els.friendGameoverChallenge.querySelector('[data-gameover-challenge-send]')?.addEventListener('click', async (event) => {
    if (friendChallengeSubmitting) return;
    const selection = friendGameoverChallengeSelection;
    if (!selection) return;
    const modeLabel = selection.mode === 'po' ? 'Playoffs' : 'Division Rivalry';
    const sportLabel = selection.sport[0].toUpperCase() + selection.sport.slice(1);
    const button = event.currentTarget;
    const status = els.friendGameoverChallenge.querySelector('[data-gameover-challenge-status]');
    friendChallengeSubmitting = true;
    button.disabled = true;
    const preference = selection.mode === 'po'
      ? rememberFriendPlayoffPreference(selection.sport, selection.preference)
      : 'random';
    const next = friendGameoverRequestKind === 'rematch'
      ? await api('/api/friends/rematch', { game_id: game?.game_id, win_condition_preference: preference })
      : await api('/api/friends/challenge', {
        friend_user_id: selection.friendUserId,
        sport: selection.sport,
        mode: selection.mode,
        win_condition_preference: preference,
        source_game_id: game?.finished && game?.friend_matchup ? game.game_id : '',
      });
    friendChallengeSubmitting = false;
    button.disabled = false;
    if (next?.error) {
      status.textContent = next.error;
      return;
    }
    friendsData = next;
    friendGameoverComposerOpen = false;
    renderFriendGameoverChallenge();
  });
}

function openFriendGameoverChallenge() {
  if (!game?.opponent_guest_id) return;
  if (!friendGameoverChallengeSelection) {
    friendGameoverChallengeSelection = {
      friendUserId: game.opponent_guest_id,
      friendName: game.opponent_name || 'Friend',
      sport: CURRENT_SPORT,
      mode: currentMode === 'po' ? 'po' : 'dr',
      preference: savedFriendPlayoffPreference(CURRENT_SPORT),
    };
  }
  friendGameoverRequestKind = 'challenge';
  friendGameoverComposerOpen = !friendGameoverComposerOpen;
  renderFriendGameoverChallenge();
}

function renderIncomingFriendGameoverChallenge() {
  if (!game?.finished || !game?.friend_matchup ||
      !els.friendGameoverChallenge || !friendsData?.incoming_challenges) return;
  if (!friendGameoverChallengeSelection) {
    friendGameoverChallengeSelection = {
      friendUserId: game.opponent_guest_id,
      friendName: game.opponent_name || 'Friend',
      sport: CURRENT_SPORT,
      mode: currentMode === 'po' ? 'po' : 'dr',
      preference: savedFriendPlayoffPreference(CURRENT_SPORT),
    };
  }
  renderFriendGameoverChallenge();
}

async function openFriendProfile(friendUserId) {
  const next = await api('/api/friends/profile', { friend_user_id: friendUserId });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  els.friendDetailLabel.textContent = 'Friend Snapshot';
  els.friendDetailLabel.hidden = false;
  els.friendProfileName.textContent = next.username || next.display_name || 'Friend';
  const sportOrder = ['baseball', 'basketball', 'football', 'hockey'];
  els.friendProfileStats.innerHTML = sportOrder.map((sport) => {
    const row = next.sports?.[sport] || {};
    const film = row.film_today || {};
    const division = row.division || {};
    const playoffs = row.playoffs || {};
    const title = sport[0].toUpperCase() + sport.slice(1);
    return `<div class="friend-sport-stat sport-${sport}">
      <strong>${escapeHtml(title)}</strong>
      <span><b>MM</b> ${escapeHtml(String(row.manager_best || 0))}</span>
      <span><b>FR</b> ${escapeHtml(friendFilmStatus(film.statuses))}</span>
      <span><b>DR</b> ${escapeHtml(friendRecord(division))}</span>
      <span><b>P</b> ${escapeHtml(friendRecord(playoffs))}</span>
    </div>`;
  }).join('');
  els.friendProfileStats.hidden = false;
  els.friendChallengePanel.hidden = true;
  els.friendProfilePanel.hidden = false;
}

async function respondFriendChallenge(challengeId, accept, preference = 'random') {
  const next = await api('/api/friends/challenge_respond', {
    challenge_id: challengeId,
    accept,
    win_condition_preference: preference,
  });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    if (next.error.toLowerCase().includes('expired')) await refreshFriends();
    return;
  }
  if (next.status === 'matched' && next.game) {
    window.location.assign(next.redirect || `/${next.game.sport}`);
    return;
  }
  friendsData = next;
  renderFriends();
  if (friendChallengeSelection.friendUserId) renderFriendChallengePanel();
  if (friendGameoverChallengeSelection) renderFriendGameoverChallenge();
}

function acceptFriendChallenge(challengeId) {
  const incoming = friendsData?.incoming_challenges?.find((row) => row.challenge_id === challengeId);
  const preference = incoming?.mode === 'po'
    ? (document.querySelector(`[data-friend-request-preference="${challengeId}"]`)?.value || savedFriendPlayoffPreference(incoming.sport))
    : 'random';
  respondFriendChallenge(challengeId, true, preference);
}

async function updateFriendChallengePreference(challengeId, preference, fromGameover = false) {
  const row = [...(friendsData?.incoming_challenges || []), ...(friendsData?.outgoing_challenges || [])]
    .find((item) => item.challenge_id === challengeId);
  if (!row || row.mode !== 'po') return;
  const selected = rememberFriendPlayoffPreference(row.sport, preference);
  const next = await api('/api/friends/challenge_preference', {
    challenge_id: challengeId,
    win_condition_preference: selected,
  });
  if (next?.error) {
    if (fromGameover) {
      const status = els.friendGameoverChallenge?.querySelector('[data-gameover-challenge-status]');
      if (status) status.textContent = next.error;
    } else {
      els.friendsStatus.textContent = next.error;
    }
    return;
  }
  friendsData = next;
  renderFriends();
  if (fromGameover && friendGameoverChallengeSelection) renderFriendGameoverChallenge();
}

async function cancelFriendChallenge(challengeId, fromGameover = false, dismissOnly = false) {
  const next = await api('/api/friends/challenge_cancel', {
    challenge_id: challengeId,
    dismiss_only: dismissOnly,
  });
  if (next?.error) {
    els.friendsStatus.textContent = next.error;
    return;
  }
  friendsData = next;
  renderFriends();
  if (fromGameover && friendGameoverChallengeSelection) {
    renderFriendGameoverChallenge();
  }
}

async function getAutocomplete(q) {
  const endpoint = USE_LOCAL_CROSS_SPORTS ? '/api/local/' + CURRENT_SPORT + '/autocomplete'
    : CURRENT_SPORT === 'baseball'
    ? '/api/autocomplete'
    : LOCAL_SOLO_SPORTS.has(CURRENT_SPORT)
    ? (USE_LOCAL_CROSS_SPORTS ? '/api/local/' : '/api/sports/') + CURRENT_SPORT + '/autocomplete'
    : '/api/autocomplete';
  const r = await fetch(endpoint + '?q=' + encodeURIComponent(q));
  return r.json();
}

async function getTeamAutocomplete(q) {
  if (!q.trim()) return [];
  const endpoint = filmReviewPath('team_autocomplete');
  const params = new URLSearchParams({ q });
  if (frGame?.game_id) params.set('game_id', frGame.game_id);
  const r = await fetch(endpoint + '?' + params.toString());
  return r.json();
}

function showScreen(name) {
  els.homeScreen.hidden = name !== 'home';
  els.profileScreen.hidden = name !== 'profile';
  els.friendsScreen.hidden = name !== 'friends';
  els.frSetupScreen.hidden = name !== 'fr-setup';
  els.startScreen.hidden = name !== 'mp-setup';
  els.gameScreen.hidden = !(name === 'mp-game' || name === 'bp-game' || name === 'po-game');
  els.frScreen.hidden = name !== 'fr-game';

  els.brandSubtitle.textContent = '';

  els.exitBtn.hidden = name === 'home' && !CURRENT_SPORT;
  els.referenceBtn.hidden = !(name === 'home' || (currentMode === 'po' && (name === 'mp-setup' || name === 'po-game')));
  const togglesRelevant = name === 'mp-game' || name === 'bp-game' || name === 'po-game';
  els.headerToggles.hidden = !togglesRelevant;
  els.lineupSection.hidden = !togglesRelevant || !els.toggleLineup.checked;
  els.outSection.hidden = !togglesRelevant || !els.toggleOut.checked;
  if (els.siteFooter) {
    els.siteFooter.hidden = ['mp-game', 'bp-game', 'po-game', 'fr-game'].includes(name);
  }
}

function clearModePanels() {
  if (els.bbPlayoffsPowerupSlot) els.bbPlayoffsPowerupSlot.hidden = true;
  if (els.bbPlayoffsWinBoard) els.bbPlayoffsWinBoard.hidden = true;
  if (els.playoffOpeningLock) els.playoffOpeningLock.hidden = true;
  els.winPanel.hidden = true;
  els.powerupPanel.hidden = true;
  els.winPanel.style.display = 'none';
  els.powerupPanel.style.display = 'none';
}

function exitToHome() {
  if (currentMode === 'home' && CURRENT_SPORT) {
    window.location.assign('/');
    return;
  }
  goHome();
}

function clearRequeueRelaxTimeout() {
  if (mpRequeueRelaxTimeout) {
    clearTimeout(mpRequeueRelaxTimeout);
    mpRequeueRelaxTimeout = null;
  }
}

async function goHome() {
  if (window.location.pathname === '/friends') {
    window.location.assign('/');
    return;
  }
  const wasWaiting = !els.startScreen.hidden && !els.cancelMatchBtn.hidden;
  const activeMpGameId = isOnlineMode() && game?.game_id ? game.game_id : '';
  const finishedMpGameId = isOnlineMode() && game?.finished ? game.game_id : '';
  clearRequeueRelaxTimeout();
  if (wasWaiting) {
    await api(onlineApiBase() + '/cancel_queue', { guest_id: profile?.guest_id || storedGuestId() });
    await api(onlineApiBase() + '/cancel_challenge', { guest_id: profile?.guest_id || storedGuestId() });
  } else if (activeMpGameId) {
    if (finishedMpGameId) {
      await api(onlineApiBase() + '/postgame_leave', {
        guest_id: profile?.guest_id || storedGuestId(),
        game_id: finishedMpGameId,
      });
    } else {
      await api(onlineApiBase() + '/leave_game', {
        guest_id: profile?.guest_id || storedGuestId(),
        game_id: activeMpGameId,
      });
    }
  }
  currentMode = 'home';
  game = null;
  frGame = null;
  lastChainLength = 0;
  clearInterval(timerInterval);
  clearInterval(countdownInterval);
  clearInterval(mpPollInterval);
  clearInterval(mpQueuePollInterval);
  clearInterval(mpRematchPollInterval);
  clearInterval(friendsPollInterval);
  activeCountdownKey = '';
  activeTimerKey = '';
  hideGameOverBanner();
  hideFrSummaryBanner();
  closeAutocomplete();
  closeTeamAutocomplete();
  els.guessInput.value = '';
  els.frTeamInput.value = '';
  els.frYearInput.value = '';
  if (launchReturnPath) {
    const target = launchReturnPath;
    launchReturnPath = '';
    window.location.assign(target);
    return;
  }
  els.startBtn.hidden = false;
  els.cancelMatchBtn.hidden = true;
  els.challengeStatusText.textContent = '';
  showScreen('home');
}

function openProfile() {
  clearInterval(friendsPollInterval);
  renderProfile();
  showScreen('profile');
}

function pickMode(mode) {
  clearInterval(friendsPollInterval);
  if (mode === 'mp' || mode === 'po') {
    currentMode = mode;
    showScreen('mp-setup');
    els.matchModeTitle.textContent = onlineModeName(mode);
    els.mpStatusText.textContent = `Queue as ${currentHandle()}.`;
    els.startBtn.hidden = false;
    els.cancelMatchBtn.hidden = true;
    els.challengeStatusText.textContent = '';
    // Cross-sport random matchmaking is persistent. Friend/code challenges
    // remain on the established baseball contract until their sport field is
    // added to the invitations and history tables.
    els.challengeBox.hidden = OFFLINE_PREVIEW || ((mode === 'mp' || mode === 'po') && isCrossSport());
    els.playoffConditionPicker.hidden = mode !== 'po';
    if (mode === 'po') {
      if (isCrossSport()) configureLocalPlayoffPicker();
      else {
        enforceDetailedPlayoffPicker();
        els.playoffConditionSelect.value = profile?.playoff_win_condition_preference || 'random';
        enforceDetailedPlayoffPicker();
      }
    }
    return;
  }
  if (mode === 'bp') {
    startBp();
    return;
  }
  if (mode === 'fr') {
    if (CURRENT_SPORT === 'football') {
      currentMode = 'fr';
      showScreen('fr-setup');
      return;
    }
    startFr();
  }
}

function startMpPolling() {
  clearInterval(mpPollInterval);
  if (!isOnlineMode() || !game || game.finished) return;
  mpPollInterval = setInterval(async () => {
    if (!game?.game_id || mpPollInFlight || moveSubmissionInFlight) return;
    mpPollInFlight = true;
    const next = await api(onlineApiBase() + '/game', {
      guest_id: profile?.guest_id || storedGuestId(),
      game_id: game.game_id,
    });
    mpPollInFlight = false;
    if (!next.error && game?.game_id === next.game_id) {
      // A move response can arrive while this request is in flight. Never let
      // the older poll remove a just-played card or rewind a turn.
      const previousGame = game;
      const prevChain = previousGame?.chain?.length || 0;
      const nextChain = next.chain?.length || 0;
      if (nextChain < prevChain) return;
      const needsRender = nextChain !== prevChain ||
        next.turn_index !== previousGame.turn_index ||
        next.your_turn !== previousGame.your_turn ||
        (Number(previousGame.countdown_seconds_remaining) > 0 && !(Number(next.countdown_seconds_remaining) > 0)) ||
        next.finished !== previousGame.finished ||
        next.last_move?.player_id !== previousGame.last_move?.player_id ||
        next.last_move?.outcome !== previousGame.last_move?.outcome ||
        next.last_move?.powerup_key !== previousGame.last_move?.powerup_key ||
        next.last_move?.activated_powerup_key !== previousGame.last_move?.activated_powerup_key;
      game = next;
      preloadGameHeadshots(game);
      lastChainLength = prevChain;
      animateNewestCard = nextChain > prevChain;
      if (needsRender) renderMpGame();
      syncMpClock(previousGame, next);
      if (game.finished) {
        clearInterval(mpPollInterval);
        showGameOverBanner();
        bootstrapProfile();
      }
    }
  }, 1000);
}

async function enterMatchedGame(nextGame) {
  clearRequeueRelaxTimeout();
  currentMode = nextGame.mode || currentMode || 'mp';
  lastChainLength = 0;
  expandedWinBoxes.clear();
  mobileChainExpanded = false;
  mobileChainGameId = nextGame.game_id || '';
  clearInterval(mpRematchPollInterval);
  hideGameOverBanner();
  showScreen(currentMode === 'po' ? 'po-game' : 'mp-game');
  clearInterval(mpQueuePollInterval);
  els.startBtn.hidden = false;
  els.cancelMatchBtn.hidden = true;
  els.challengeStatusText.textContent = '';
  clearGuessEntry();
  game = nextGame;
  preloadGameHeadshots(game);
  animateNewestCard = false;
  renderMpGame();
  syncMpClock(null, game, { force: true });
  startMpPolling();
}

async function pollMatchmaking() {
  const status = await api(onlineApiBase() + '/status', { guest_id: profile?.guest_id || storedGuestId() });
  if (status.status === 'matched' && status.game) {
    await enterMatchedGame(status.game);
    return;
  }
  if (status.status === 'waiting') {
    els.mpStatusText.textContent = 'Searching for an Opponent...';
    return;
  }
  if (status.status === 'idle' && els.challengeStatusText.textContent) return;
  els.mpStatusText.textContent = `Queue as ${currentHandle()}.`;
}

async function startMpGame(opts = {}) {
  clearRequeueRelaxTimeout();
  showScreen('mp-setup');
  els.mpStatusText.textContent = 'Searching for an Opponent...';
  els.startBtn.hidden = true;
  els.cancelMatchBtn.hidden = false;
  clearInterval(mpQueuePollInterval);
  const queued = await api(onlineApiBase() + '/queue', {
    guest_id: profile?.guest_id || storedGuestId(),
    display_name: currentHandle(),
    avoid_guest_id: opts.avoidGuestId || '',
    win_condition_preference: currentMode === 'po' ? els.playoffConditionSelect.value : '',
  });
  if (queued.error) {
    alert('error: ' + queued.error);
    els.startBtn.hidden = false;
    els.cancelMatchBtn.hidden = true;
    return;
  }
  if (queued.status === 'matched' && queued.game) {
    await enterMatchedGame(queued.game);
    return;
  }
  mpQueuePollInterval = setInterval(pollMatchmaking, 1000);
  if (opts.allowSameOpponentAfterMs && opts.avoidGuestId) {
    mpRequeueRelaxTimeout = setTimeout(async () => {
      if (!isOnlineMode() || game) return;
      const status = await api(onlineApiBase() + '/status', { guest_id: profile?.guest_id || storedGuestId() });
      if (status.status !== 'waiting') return;
      clearInterval(mpQueuePollInterval);
      await api(onlineApiBase() + '/cancel_queue', { guest_id: profile?.guest_id || storedGuestId() });
      await startMpGame();
    }, opts.allowSameOpponentAfterMs);
  }
}

async function cancelMatchmaking() {
  clearRequeueRelaxTimeout();
  clearInterval(mpQueuePollInterval);
  await api(onlineApiBase() + '/cancel_queue', { guest_id: profile?.guest_id || storedGuestId() });
  await api(onlineApiBase() + '/cancel_challenge', { guest_id: profile?.guest_id || storedGuestId() });
  els.startBtn.hidden = false;
  els.cancelMatchBtn.hidden = true;
  els.mpStatusText.textContent = `Queue as ${currentHandle()}.`;
  els.challengeStatusText.textContent = '';
}

async function createChallengeCode() {
  const res = await api(onlineApiBase() + '/create_challenge', {
    guest_id: profile?.guest_id || storedGuestId(),
    win_condition_preference: currentMode === 'po' ? els.playoffConditionSelect.value : '',
  });
  if (res.error) {
    els.challengeStatusText.textContent = res.error;
    return;
  }
  els.challengeStatusText.textContent = `Challenge code: ${res.code}`;
  els.startBtn.hidden = true;
  els.cancelMatchBtn.hidden = false;
  els.mpStatusText.textContent = 'Waiting for someone to join your challenge...';
  clearInterval(mpQueuePollInterval);
  mpQueuePollInterval = setInterval(pollMatchmaking, 1000);
}

async function joinChallengeCode() {
  const code = els.joinCodeInput.value.trim().toUpperCase();
  if (!code) return;
  els.challengeStatusText.textContent = 'Joining challenge...';
  const res = await api(onlineApiBase() + '/join_challenge', {
    guest_id: profile?.guest_id || storedGuestId(),
    code,
  });
  if (res.error) {
    els.challengeStatusText.textContent = res.error;
    return;
  }
  els.joinCodeInput.value = '';
  els.challengeStatusText.textContent = '';
  if (res.status === 'matched' && res.game) {
    await enterMatchedGame(res.game);
  }
}

async function startBp() {
  currentMode = 'bp';
  clearModePanels();
  lastChainLength = 0;
  hideGameOverBanner();
  showScreen('bp-game');
  const localModeName = 'Manager Mode';
  renderLoadingGame(localModeName, 'Loading ' + (SPORT_START_LABELS[CURRENT_SPORT] || 'Leadoff') + '...');
  game = await api(OFFLINE_PREVIEW || isCrossSport() ? localSoloPath('new') : '/api/bp/new',
    { guest_id: profile?.guest_id || storedGuestId() });
  if (game.error) {
    alert('error: ' + game.error);
    return;
  }
  preloadGameHeadshots(game);
  els.guessInput.value = '';
  animateNewestCard = false;
  renderBpGame();
  runOpeningCountdown();
}

async function startFr(unit = null, options = {}) {
  currentMode = 'fr';
  hideFrSummaryBanner();
  closeTeamAutocomplete();
  els.frTeamInput.value = '';
  clearFrSeasonInputs();
  frBoardCollapsed = true;
  configureFrSeasonInputs();
  showScreen('fr-game');
  renderLoadingFilmReview();
  frGame = await api(filmReviewPath('new'),
    { guest_id: profile?.guest_id || storedGuestId(), unit, ...options });
  if (frGame.error) {
    alert('error: ' + frGame.error);
    return;
  }
  preloadFilmReviewHeadshots(frGame);
  renderFrGame(true);
  if (frGame.finished) {
    showFrSummaryBanner();
  }
  loadFrArchive();
  if (!frGame.finished) els.frTeamInput.focus();
}

function renderLoadingGame(label, prompt) {
  clearModePanels();
  els.turnCard.hidden = false;
  els.turnLabel.textContent = label;
  if (usesBaseballCards()) paintTurnClock(null);
  else els.timer.textContent = '...';
  els.currentPlayerName.textContent = prompt;
  els.feedback.innerHTML = '';
  els.cardStack.innerHTML = '';
  els.lineup.innerHTML = '';
  els.outList.innerHTML = '';
  els.outEmpty.hidden = false;
  setGuessDisabled(true);
}

function renderLoadingFilmReview() {
  els.frTurnCard.hidden = false;
  els.frStats.textContent = '--';
  els.frPairNames.textContent = 'Loading review...';
  els.frFeedback.innerHTML = '';
  els.frCardStack.innerHTML = '';
  els.frLineupBoard.innerHTML = '';
  renderBaseballFilmReplay([], [], -1);
  els.frTeamInput.disabled = true;
  setFrSeasonInputsDisabled(true);
}

async function rematch() {
  if (isOnlineMode()) {
    if (!game) return;
    if (game.last_move?.outcome === 'forfeit') {
      goHome();
      pickMode(currentMode);
      await startMpGame();
      return;
    }
    if (game.friend_matchup) {
      if (currentMode === 'po') {
        const preference = game.win_conditions?.your_condition?.key || savedFriendPlayoffPreference(CURRENT_SPORT);
        const next = await api('/api/friends/rematch', {
          game_id: game.game_id,
          win_condition_preference: preference,
        });
        if (next?.error) {
          els.mpRematchStatus.hidden = false;
          els.mpRematchStatus.textContent = next.error;
          return;
        }
        friendsData = next;
        if (!friendGameoverChallengeSelection) {
          friendGameoverChallengeSelection = {
            friendUserId: game.opponent_guest_id,
            friendName: game.opponent_name || 'Friend',
            sport: CURRENT_SPORT,
            mode: 'po',
            preference,
          };
        }
        friendGameoverComposerOpen = false;
        renderFriendGameoverChallenge();
        return;
      }
      const next = await api('/api/friends/rematch', { game_id: game.game_id });
      if (next?.error) {
        els.mpRematchStatus.hidden = false;
        els.mpRematchStatus.textContent = next.error;
        return;
      }
      friendsData = next;
      if (!friendGameoverChallengeSelection) openFriendGameoverChallenge();
      friendGameoverComposerOpen = true;
      renderFriendGameoverChallenge();
      return;
    }
    const res = await api(onlineApiBase() + '/rematch_request', {
      guest_id: profile?.guest_id || storedGuestId(),
      game_id: game.game_id,
    });
    if (res.error) {
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = res.error;
      if (/rematch unavailable/i.test(res.error)) {
        els.playAgainBtn.hidden = true;
        els.requeueBtn.hidden = !!game.friend_matchup;
      }
      return;
    }
    if (res.status === 'matched' && res.game) {
      els.mpRematchStatus.hidden = true;
      await enterMatchedGame(res.game);
      return;
    }
    if (res.status === 'superseded') {
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = res.message || 'A newer friend challenge is already active.';
      els.playAgainBtn.hidden = true;
      els.requeueBtn.hidden = true;
      return;
    }
    els.mpRematchStatus.hidden = false;
    els.mpRematchStatus.textContent = CURRENT_SPORT === 'baseball'
      ? "Let's Play Two? Waiting on Your Opponent."
      : 'Rematch sent. Waiting on your opponent.';
    els.requeueBtn.hidden = !!game.friend_matchup;
    startRematchPolling();
    return;
  }
  if (currentMode === 'bp') {
    await startBp();
  }
}

function showGameOverBanner() {
  clearInterval(countdownInterval);
  activeGuessContextKey = '';
  clearGuessEntry();
  setGuessDisabled(true);
  els.timer.classList.remove('countdown');
  els.turnCard.hidden = true;
  els.gameOverBanner.hidden = false;
  if (usesBaseballCards()) placePlayoffsInfoPanels();
  clearInterval(mpRematchPollInterval);
  els.mpRematchStatus.hidden = true;
  els.mpRematchStatus.textContent = '';
  els.requeueBtn.hidden = true;
  els.friendChallengeAgainBtn.hidden = !game?.friend_matchup || !game?.opponent_guest_id;
  els.friendChallengeAgainBtn.textContent = 'Challenge Friend';
  els.friendGameoverChallenge.hidden = true;
  friendGameoverChallengeSelection = null;
  friendGameoverComposerOpen = false;
  friendGameoverRequestKind = 'challenge';
  friendGameoverLobbyLeft = false;

  if (isOnlineMode()) {
    const isFriendGame = !!game.friend_matchup;
    const teamsOut = game.strikes.filter((s) => s.count >= 3).length;
    const outSummary = ({ baseball: 'Struck Out', basketball: 'Fouled Out', football: 'Punted', hockey: 'with Game Misconducts' })[CURRENT_SPORT] || 'Out';
    const friendRecord = isFriendGame
      ? friendGameoverRecord(game.friend_matchup)
      : '';
    const friendForfeit = isFriendGame && game.last_move?.outcome === 'forfeit';
    els.winnerText.textContent = friendForfeit
      ? 'Your Friend Left the Game.'
      : game.winner ? `${game.winner} Wins!` : 'Game Over.';
    if (currentMode === 'po' && game.last_move?.win_condition_completed) {
      els.gameOverSummary.innerHTML =
        `${gameOverWinConditionHtml()}${gameOverStatsLine(teamsOut, outSummary, friendRecord, friendForfeit)}`;
    } else {
      els.gameOverSummary.innerHTML =
        `${gameOverStatsLine(teamsOut, outSummary, friendRecord, friendForfeit)}`;
    }
    if (game.last_move?.outcome === 'forfeit') {
      els.playAgainBtn.hidden = true;
      els.requeueBtn.hidden = isFriendGame;
    } else {
      els.playAgainBtn.hidden = false;
      els.playAgainBtn.textContent = isFriendGame ? 'Rematch Friend' : ({
        football: 'Kick off again.',
        basketball: 'Run it back.',
        hockey: 'Drop the puck again.',
      })[CURRENT_SPORT] || "Let's play two.";
      els.requeueBtn.hidden = isFriendGame;
      if (isFriendGame) {
        renderIncomingFriendGameoverChallenge();
        startRematchPolling();
      } else {
        startRematchPolling();
      }
    }
  } else if (currentMode === 'bp') {
    els.playAgainBtn.hidden = false;
    els.requeueBtn.hidden = true;
    els.winnerText.textContent = `Lineup of ${game.longest_chain}.`;
    els.gameOverSummary.textContent = usesBaseballCards() ? 'Pitch Clock Expired.' : 'Time Expired. Try to Beat Your Longest Lineup.';
    els.playAgainBtn.textContent = ({ football: 'Run it back', basketball: 'Shoot again', hockey: 'Skate again' })[CURRENT_SPORT] || 'Take More Cuts';
  }
}

function hideGameOverBanner() {
  els.turnCard.hidden = false;
  activeGuessContextKey = '';
  clearGuessEntry();
  els.gameOverBanner.hidden = true;
  clearInterval(mpRematchPollInterval);
  els.mpRematchStatus.hidden = true;
  els.mpRematchStatus.textContent = '';
  els.playAgainBtn.hidden = false;
  els.requeueBtn.hidden = true;
  els.friendChallengeAgainBtn.hidden = true;
  els.friendChallengeAgainBtn.textContent = 'Challenge Friend';
  els.friendGameoverChallenge.hidden = true;
  friendGameoverChallengeSelection = null;
  friendGameoverComposerOpen = false;
  friendGameoverRequestKind = 'challenge';
  friendGameoverLobbyLeft = false;
}

async function requeueForNewMatch(message, options = {}) {
  clearInterval(mpRematchPollInterval);
  clearRequeueRelaxTimeout();
  const onlineMode = currentMode;
  const finishedGameId = game?.finished ? game.game_id : '';
  const shouldAvoidLastOpponent = !!options.avoidLastOpponent;
  const avoidGuestId = shouldAvoidLastOpponent
    ? (game?.p1_guest_id === (profile?.guest_id || storedGuestId())
      ? game?.p2_guest_id
      : game?.p1_guest_id)
    : '';
  if (finishedGameId) {
    await api(onlineApiBase(onlineMode) + '/postgame_leave', {
      guest_id: profile?.guest_id || storedGuestId(),
      game_id: finishedGameId,
    });
  }
  if (launchReturnPath === '/division' || launchReturnPath === '/playoffs') {
    const target = launchReturnPath;
    launchReturnPath = '';
    window.location.assign(target);
    return;
  }
  hideGameOverBanner();
  game = null;
  currentMode = onlineMode;
  showScreen('mp-setup');
  els.matchModeTitle.textContent = onlineModeName(onlineMode);
  els.challengeStatusText.textContent = '';
  els.mpStatusText.textContent = message || 'Searching for a New Opponent...';
  await startMpGame({
    avoidGuestId,
    allowSameOpponentAfterMs: shouldAvoidLastOpponent ? 5000 : 0,
  });
}

function paintTurnClock(seconds, countdown = false) {
  if (!usesBaseballCards()) {
    els.timer.textContent = seconds == null ? '--' : countdown ? String(Math.ceil(seconds)) : `${seconds.toFixed(1)}s`;
    return;
  }
  const ticks = seconds == null ? null : Math.ceil(Math.max(0, seconds) * 100);
  const face = ticks == null ? '--.--' : `${String(Math.floor(ticks / 100)).padStart(2, '0')}.${String(ticks % 100).padStart(2, '0')}`;
  els.timer.classList.toggle('bb-clock-low', seconds != null && !countdown && seconds <= 5);
  const label = seconds == null ? 'Pitch clock idle' : `${Math.ceil(seconds)} seconds left`;
  if (els.timer.getAttribute('aria-label') !== label) els.timer.setAttribute('aria-label', label);
  const previous = els.timer.dataset.face || '';
  if (previous === face) return;
  const segments = ['012345', '12', '01346', '01236', '1256', '02356', '023456', '012', '0123456', '012356'];
  if (previous.length !== face.length) {
    const paths = [
      'M6 1H18L22 5L18 9H6L2 5Z', 'M22 6L26 10V20L22 24L18 20V10Z',
      'M22 25L26 29V39L22 43L18 39V29Z', 'M6 40H18L22 44L18 48H6L2 44Z',
      'M4 25L8 29V39L4 43L0 39V29Z', 'M4 6L8 10V20L4 24L0 20V10Z', 'M8 20H17L22 24L17 28H8L3 24Z',
    ];
    const digit = `<svg viewBox="0 0 26 49" aria-hidden="true">${paths.map(path => `<path d="${path}"/>`).join('')}</svg>`;
    els.timer.innerHTML = `${digit.repeat(face.length - 3)}<span class="bb-clock-fraction" aria-hidden="true"><i></i>${digit.repeat(2)}</span>`;
  }
  const digits = els.timer.querySelectorAll('svg');
  [...face.replace('.', '')].forEach((digit, index) => {
    if (previous.length === face.length && previous.replace('.', '')[index] === digit) return;
    const lit = digit === '-' ? '6' : segments[Number(digit)];
    [...digits[index].children].forEach((segment, i) => segment.classList.toggle('lit', lit.includes(String(i))));
  });
  els.timer.dataset.face = face;
}

function resetTurnTimer() {
  clearInterval(timerInterval);
  if (!(isOnlineMode() || currentMode === 'bp')) {
    paintTurnClock(null);
    activeTimerKey = '';
    return;
  }
  if (!game || game.finished) {
    paintTurnClock(null);
    activeTimerKey = '';
    return;
  }
  activeTimerKey = timerKey(game);
  turnLocalStart = performance.now() / 1000;
  const startRemaining = game.remaining_seconds;
  const digitalClock = usesBaseballCards();
  els.timer.title = 'Seconds Left';
  paintTurnClock(startRemaining);
  timerInterval = setInterval(() => {
    const elapsed = performance.now() / 1000 - turnLocalStart;
    const remaining = Math.max(0, startRemaining - elapsed);
    paintTurnClock(remaining);
    if (!digitalClock) els.timer.style.color = remaining < 5 ? '#ff5b3a' : '';
    if (remaining <= 0) {
      clearInterval(timerInterval);
      if (currentMode === 'bp') onBpTimeout();
      else onMpTimeout();
    }
  }, digitalClock ? 16 : 100);
}

function setGuessDisabled(disabled) {
  els.guessInput.disabled = disabled;
  els.guessBtn.disabled = disabled;
}

function clearGuessEntry() {
  els.guessInput.value = '';
  userTypedQuery = '';
  acItems = [];
  acHighlight = -1;
  closeAutocomplete();
}

function syncGuessEntryContext(nextGame) {
  const key = nextGame && !nextGame.finished
    ? [nextGame.game_id || 'solo', nextGame.turn_index, nextGame.current_player?.id, nextGame.your_turn].join(':')
    : '';
  if (key !== activeGuessContextKey) {
    activeGuessContextKey = key;
    clearGuessEntry();
  }
}

function shouldAutoFocusGuessInput() {
  if (!els.guessInput || els.guessInput.disabled || game?.finished) return false;
  if (!(currentMode === 'bp' || (isOnlineMode() && game?.your_turn))) return false;
  if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return false;
  if (!els.gameScreen || els.gameScreen.hidden) return false;
  if (els.rulesModal && !els.rulesModal.hidden) return false;
  const active = document.activeElement;
  if (!active || active === document.body || active === els.guessInput) return true;
  if (els.guessForm?.contains(active) || els.autocompleteList?.contains(active)) return true;
  return !active.matches?.('input, textarea, select, button, [contenteditable="true"]');
}

function autoFocusGuessInput(opts = {}) {
  if (!shouldAutoFocusGuessInput()) return;
  window.setTimeout(() => {
    if (!shouldAutoFocusGuessInput()) return;
    els.guessInput.focus({ preventScroll: true });
    if (opts.select !== false) els.guessInput.select();
  }, 0);
}

function clientRemainingSeconds() {
  if (!game || !activeTimerKey || typeof game.remaining_seconds !== 'number') return null;
  const elapsed = performance.now() / 1000 - turnLocalStart;
  return Number(game.remaining_seconds) - elapsed;
}

function runOpeningCountdown() {
  clearInterval(countdownInterval);
  const remaining = Number(game?.countdown_seconds_remaining || 0);
  if (!(isOnlineMode() || currentMode === 'bp') || remaining <= 0) {
    els.timer.classList.remove('countdown');
    activeCountdownKey = '';
    setGuessDisabled(isOnlineMode() && !game?.your_turn);
    resetTurnTimer();
    autoFocusGuessInput();
    return;
  }

  setGuessDisabled(true);
  els.timer.classList.add('countdown');
  activeCountdownKey = countdownKey(game);

  const countdownStart = performance.now() / 1000;
  const update = () => {
    const elapsed = performance.now() / 1000 - countdownStart;
    const left = remaining - elapsed;
    if (left <= 0) {
      clearInterval(countdownInterval);
      els.timer.classList.remove('countdown');
      els.timer.style.color = '';
      activeCountdownKey = '';
      setGuessDisabled(isOnlineMode() && !game?.your_turn);
      resetTurnTimer();
      autoFocusGuessInput();
      return;
    }
    paintTurnClock(left, true);
  };

  update();
  countdownInterval = setInterval(update, 100);
}

async function onMpTimeout() {
  const guestId = profile?.guest_id || storedGuestId();
  if (!game?.your_turn) {
    if (mpOpponentTimeoutPollInFlight) return;
    mpOpponentTimeoutPollInFlight = true;
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const next = await api(onlineApiBase() + '/game', {
        game_id: game.game_id,
        guest_id: guestId,
      });
      if (next?.error) {
        els.feedback.innerHTML = `<span class="bad">${escapeHtml(next.error)}</span>`;
        return;
      }
      game = next;
      preloadGameHeadshots(game);
      renderMpGame();
      if (game.finished) {
        showGameOverBanner();
        bootstrapProfile();
      } else {
        syncMpClock(null, game, { force: true });
      }
    } finally {
      mpOpponentTimeoutPollInFlight = false;
    }
    return;
  }
  const timeoutPath = currentMode === 'po'
    ? (usesLocalPlayoffs() ? onlineApiBase() + '/game' : onlineApiBase() + '/timeout')
    : (USE_LOCAL_CROSS_SPORTS ? onlineApiBase() + '/game' : onlineApiBase() + '/timeout');
  const timedOutGame = game;
  const next = await api(timeoutPath, {
    game_id: game.game_id,
    guest_id: guestId,
  });
  if (next?.error) {
    // Pre-cutover browser tabs can still hold a game id from the retired
    // runtime. Preserve a coherent timeout finish instead of replacing game
    // state with the error object and rendering an "undefined" turn.
    if (/unknown game_id/i.test(next.error)) {
      game = {
        ...timedOutGame,
        finished: true,
        winner: timedOutGame.your_turn ? timedOutGame.opponent_name : timedOutGame.your_name,
        last_move: { outcome: 'timeout' },
      };
      renderMpGame();
      showGameOverBanner();
      return;
    }
    els.feedback.innerHTML = `<span class="bad">Could not finalize timeout. ${escapeHtml(next.error)}</span>`;
    syncMpClock(null, game, { force: true });
    return;
  }
  game = next;
  preloadGameHeadshots(game);
  if (game.finished) {
    renderMpGame();
    showGameOverBanner();
    bootstrapProfile();
  } else {
    renderMpGame();
    syncMpClock(null, game, { force: true });
  }
}

async function onBpTimeout() {
  if (bpTimeoutInFlight || !game?.game_id) return;
  bpTimeoutInFlight = true;
  const path = OFFLINE_PREVIEW || isCrossSport() ? localSoloPath('timeout') : '/api/bp/timeout';
  try {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const next = await api(path, { game_id: game.game_id });
      if (next?.error) throw new Error(next.error);
      game = next;
      preloadGameHeadshots(game);
      renderBpGame();
      if (game.finished) {
        showGameOverBanner();
        bootstrapProfile();
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    resetTurnTimer();
  } catch (err) {
    els.feedback.innerHTML = `<span class="bad">Could not finalize timeout. ${escapeHtml(err.message || '')}</span>`;
  } finally {
    bpTimeoutInFlight = false;
  }
}

async function submitMove({ raw, player_id }) {
  if (!game || game.finished || moveSubmissionInFlight) return;
  moveSubmissionInFlight = true;
  closeAutocomplete();
  els.guessInput.value = '';
  const path = currentMode === 'bp'
    ? (OFFLINE_PREVIEW || isCrossSport() ? localSoloPath('move') : '/api/bp/move')
    : onlineApiBase() + '/move';
  const previousChainLength = game.chain?.length || 0;
  const nextGame = await api(path, {
    game_id: game.game_id,
    raw,
    player_id,
    guest_id: isOnlineMode() ? (profile?.guest_id || storedGuestId()) : undefined,
    client_remaining_seconds: clientRemainingSeconds(),
  });
  moveSubmissionInFlight = false;
  if (nextGame?.error) {
    els.feedback.innerHTML = `<span class="bad">${escapeHtml(nextGame.error)}</span>`;
    return;
  }
  game = nextGame;
  preloadGameHeadshots(game);
  if (isOnlineMode()) {
    animateNewestCard = (game.chain?.length || 0) > previousChainLength;
    renderMpGame();
    syncMpClock(null, game, { force: true });
    if (game.finished) {
      showGameOverBanner();
      bootstrapProfile();
    }
  } else {
    if (game.last_move?.outcome === 'valid') resetTurnTimer();
    animateNewestCard = (game.chain?.length || 0) > previousChainLength;
    renderBpGame();
    if (game.finished) {
      showGameOverBanner();
      bootstrapProfile();
    }
  }
  if (!game.finished) autoFocusGuessInput();
}

function onGuessSubmit(e) {
  e.preventDefault();
  if (acHighlight >= 0 && acHighlight < acItems.length) {
    submitMove({ player_id: acItems[acHighlight].player_id });
    return;
  }
  const raw = els.guessInput.value.trim();
  if (!raw) return;
  submitMove({ raw });
}

async function onGuessInput() {
  userTypedQuery = els.guessInput.value;
  const q = userTypedQuery.trim();
  if (!q) {
    closeAutocomplete();
    return;
  }
  const seq = ++acFetchSeq;
  const items = await getAutocomplete(q);
  if (seq !== acFetchSeq) return;
  if (!items || items.length === 0) {
    closeAutocomplete();
    return;
  }
  acItems = items;
  acHighlight = -1;
  renderAutocomplete();
}

function applyHighlightToInput() {
  if (acHighlight >= 0 && acHighlight < acItems.length) {
    els.guessInput.value = acItems[acHighlight].display_name;
  } else {
    els.guessInput.value = userTypedQuery;
  }
  const end = els.guessInput.value.length;
  els.guessInput.setSelectionRange(end, end);
}

function onGuessKeydown(e) {
  if (els.autocompleteList.hidden) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    acHighlight += 1;
    if (acHighlight >= acItems.length) acHighlight = -1;
    applyHighlightToInput();
    renderAutocomplete();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    acHighlight -= 1;
    if (acHighlight < -1) acHighlight = acItems.length - 1;
    applyHighlightToInput();
    renderAutocomplete();
  } else if (e.key === 'Escape') {
    closeAutocomplete();
    els.guessInput.value = userTypedQuery;
  }
}

function renderAutocomplete() {
  els.autocompleteList.innerHTML = acItems.map((it, i) => {
    const yrs = formatYears(it.debut_year, it.final_year);
    return `<li data-i="${i}" class="${i === acHighlight ? 'active' : ''}">
              <span class="ac-name">${escapeHtml(it.display_name)}</span>
              <span class="ac-years">${escapeHtml(yrs)}</span>
            </li>`;
  }).join('');
  els.autocompleteList.hidden = false;
  els.autocompleteList.querySelectorAll('li').forEach((li) => {
    li.addEventListener('click', () => {
      const i = parseInt(li.dataset.i, 10);
      submitMove({ player_id: acItems[i].player_id });
    });
  });
}

function closeAutocomplete() {
  els.autocompleteList.hidden = true;
  els.autocompleteList.innerHTML = '';
  acItems = [];
  acHighlight = -1;
  userTypedQuery = '';
}

async function onTeamInput() {
  userTypedTeamQuery = els.frTeamInput.value;
  const q = userTypedTeamQuery.trim();
  if (!q) {
    closeTeamAutocomplete();
    return;
  }
  const seq = ++teamAcFetchSeq;
  const items = await getTeamAutocomplete(q);
  if (seq !== teamAcFetchSeq) return;
  if (!items || items.length === 0) {
    closeTeamAutocomplete();
    return;
  }
  teamAcItems = items;
  teamAcHighlight = -1;
  renderTeamAutocomplete();
}

function applyTeamHighlightToInput() {
  if (teamAcHighlight >= 0 && teamAcHighlight < teamAcItems.length) {
    els.frTeamInput.value = teamAcItems[teamAcHighlight].label || teamAcItems[teamAcHighlight];
  } else {
    els.frTeamInput.value = userTypedTeamQuery;
  }
  const end = els.frTeamInput.value.length;
  els.frTeamInput.setSelectionRange(end, end);
}

function onTeamKeydown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (teamAcHighlight >= 0 && teamAcHighlight < teamAcItems.length) {
      els.frTeamInput.value = teamAcItems[teamAcHighlight].label || teamAcItems[teamAcHighlight];
      closeTeamAutocomplete({ keepValue: true });
    }
    focusFrSeasonInput();
    return;
  }

  if (els.frTeamAutocompleteList.hidden) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    teamAcHighlight += 1;
    if (teamAcHighlight >= teamAcItems.length) teamAcHighlight = -1;
    applyTeamHighlightToInput();
    renderTeamAutocomplete();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    teamAcHighlight -= 1;
    if (teamAcHighlight < -1) teamAcHighlight = teamAcItems.length - 1;
    applyTeamHighlightToInput();
    renderTeamAutocomplete();
  } else if (e.key === 'Escape') {
    closeTeamAutocomplete();
    els.frTeamInput.value = userTypedTeamQuery;
  }
}

function renderTeamAutocomplete() {
  els.frTeamAutocompleteList.innerHTML = teamAcItems.map((item, i) => {
    const label = item.label || item;
    return `<li data-i="${i}" class="${i === teamAcHighlight ? 'active' : ''}">
              <span class="ac-name">${escapeHtml(label)}</span>
            </li>`;
  }).join('');
  els.frTeamAutocompleteList.hidden = false;
  els.frTeamAutocompleteList.querySelectorAll('li').forEach((li) => {
    li.addEventListener('click', () => {
      const i = parseInt(li.dataset.i, 10);
      els.frTeamInput.value = teamAcItems[i].label || teamAcItems[i];
      closeTeamAutocomplete({ keepValue: true });
      focusFrSeasonInput();
    });
  });
}

function closeTeamAutocomplete(opts = {}) {
  els.frTeamAutocompleteList.hidden = true;
  els.frTeamAutocompleteList.innerHTML = '';
  teamAcItems = [];
  teamAcHighlight = -1;
  if (!opts.keepValue) userTypedTeamQuery = '';
}

function onSeasonStartInput(e) {
  const value = digitsOnly(e.target.value, 4);
  e.target.value = value;
  updateFrSeasonSuffix();
}

function onSeasonKeydown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    els.frGuessForm.requestSubmit();
  }
}

function powerupClass(key) {
  return POWERUP_UI[key]?.className || 'generic';
}

function powerupIcon(key) {
  return POWERUP_UI[key]?.icon || 'P';
}

function powerupIconHtml(key) {
  const paths = POWERUP_SVG[key];
  if (!paths) return `<span class="powerup-icon">${escapeHtml(powerupIcon(key))}</span>`;
  return `<span class="powerup-icon powerup-svg" aria-hidden="true"><svg viewBox="0 0 24 24">${paths}</svg></span>`;
}

function compactPowerupHint(powerup) {
  const key = powerup?.key || powerup?.powerup_key || '';
  const sport = CURRENT_SPORT || 'baseball';
  const map = {
    bubblegum: '40+ HR/season. +5s',
    pine_tar: '200+ K season. +5s',
    bat_donut: 'Silver Slugger. +5s',
    sunglasses: 'All-Star. +5s',
    backup_mitt: 'Gold Glove. +5s',
    abs: '+15s now',
    quick_pitch: 'Opponent gets 10s',
    heat_check: '2,000-point season. +5s',
    sixth_man: '7,000 assists. +5s',
    switch: 'Same position. +5s',
    mvp_badge: sport === 'hockey' ? 'Hart winner. +5s' : 'MVP winner. +5s',
    all_star_callup: 'All-Star. +5s',
    timeout: '+15s now',
    full_court_press: 'Opponent gets 10s',
    trick_play: '20+ TD season. +5s',
    iron_man: '100+ games. +5s',
    package_change: 'Same position. +5s',
    pro_bowl_callup: 'Pro Bowl. +5s',
    blitz: 'Opponent gets 10s',
    breakaway: '400+ goals. +5s',
    veteran_presence: '800+ points. +5s',
    line_change: 'Same position. +5s',
    hart_honor: 'Hart winner. +5s',
    forecheck: 'Opponent gets 10s',
  };
  return map[key] || gameCopyStyle(powerup?.description || '');
}

function powerupLockedLabel() {
  if (game?.finished) return 'Game Over';
  if (playoffOpeningLocked()) return 'Move 5 Unlocks';
  if ((game?.countdown_seconds_remaining || 0) > 0) {
    return ({
      baseball: 'After Leadoff',
      basketball: 'After Tipoff',
      football: 'After Snap',
      hockey: 'After Faceoff',
    })[CURRENT_SPORT] || 'After Start';
  }
  if (!game?.your_turn) return 'Your Turn';
  if (game?.powerups?.turn_powerup_used) return 'Used This Turn';
  return 'Ready';
}

function powerupActivationText(move) {
  const powerups = game?.powerups?.your_powerups || [];
  const powerup = powerups.find((item) => item.key === move?.powerup_key);
  const label = move?.powerup_label || powerup?.label || 'Powerup';
  const description = compactPowerupHint(powerup || move);
  if (description) return `${label} Powerup: ${description}`;
  return gameCopyStyle(move?.message || `${label} Activated.`);
}

function powerupButtonHtml(powerup, disabled, stateLabel = 'Ready') {
  const classes = ['powerup-chip', 'powerup-' + powerupClass(powerup.key)];
  if (powerup.used) classes.push('used');
  const description = compactPowerupHint(powerup);
  return `<button
    type="button"
    class="${classes.join(' ')}"
    data-powerup-key="${escapeHtml(powerup.key)}"
    ${disabled ? 'disabled' : ''}>
      ${powerupIconHtml(powerup.key)}
      <span class="powerup-label">${escapeHtml(powerup.label || powerup.key)}</span>
      <span class="powerup-desc">${escapeHtml(description)}</span>
      <span class="powerup-state">${powerup.used ? 'Used' : escapeHtml(stateLabel)}</span>
    </button>`;
}

function powerupPillHtml(powerup) {
  const classes = ['powerup-chip', 'powerup-chip-static', 'powerup-' + powerupClass(powerup.key)];
  if (powerup.used) classes.push('used');
  return `<div class="${classes.join(' ')}">
    ${powerupIconHtml(powerup.key)}
    <span class="powerup-label">${escapeHtml(powerup.label || powerup.key)}</span>
    <span class="powerup-state">${powerup.used ? 'Used' : 'Ready'}</span>
  </div>`;
}

function opponentPowerupScoutHtml(powerups) {
  return powerups.map((powerup) => {
    const classes = ['opponent-powerup-name', 'powerup-' + powerupClass(powerup.key)];
    if (powerup.used) classes.push('used');
    return `<span class="${classes.join(' ')}">${escapeHtml(powerup.label || powerup.key)}</span>`;
  }).join('');
}

function gameCopyStyle(text) {
  return String(text || '')
    .replace(/\bplayers\b/g, 'Players')
    .replace(/\bplayer\b/g, 'Player')
    .replace(/\bopponents\b/g, 'Opponents')
    .replace(/\bopponent\b/g, 'Opponent')
    .replace(/\bpowerups\b/g, 'Powerups')
    .replace(/\bpowerup\b/g, 'Powerup')
    .replace(/\bteammates\b/g, 'TeamMates')
    .replace(/\bteammate\b/g, 'TeamMate')
    .replace(/\bteam-seasons\b/g, 'Team-Seasons')
    .replace(/\bteam-season\b/g, 'Team-Season')
    .replace(/\blineup\b/g, 'Lineup')
    .replace(/\bconditions\b/g, 'Conditions')
    .replace(/\bcondition\b/g, 'Condition')
    .replace(/\bcareer\b/g, 'Career')
    .replace(/\bseason\b/g, 'Season')
    .replace(/\bfranchise\b/g, 'Franchise')
    .replace(/\bsame\b/g, 'Same')
    .replace(/\bposition\b/g, 'Position')
    .replace(/\bcombined\b/g, 'Combined')
    .replace(/\bchampionships\b/g, 'Championships')
    .replace(/\bselections\b/g, 'Selections')
    .replace(/\bavailable\b/g, 'Available')
    .replace(/\brandomly\b/g, 'Randomly');
}

function renderWinPips(progress, target) {
  const pips = [];
  for (let i = 0; i < target; i += 1) {
    pips.push(`<span class="win-pip ${i < progress ? 'filled' : ''}"></span>`);
  }
  return pips.join('');
}

function playoffMoveCount() {
  return Math.max(0, (game?.chain?.length || 1) - 1);
}

function playoffOpeningLockMoves() {
  return Number(game?.powerups?.opening_lock_moves || 4);
}

function playoffOpeningLocked() {
  return currentMode === 'po' && playoffMoveCount() < playoffOpeningLockMoves();
}

function playoffWinConditionsLocked() {
  return currentMode === 'po' && playoffMoveCount() <= playoffOpeningLockMoves();
}

function chainSideForIndex(index) {
  if (index <= 0) return null;
  return index % 2 === 1 ? 'p1' : 'p2';
}

function fulfilledWinPlayers(side) {
  if (!side || !Array.isArray(game?.chain)) return [];
  return game.chain.filter((player, index) => (
    player?.win_condition_hit && chainSideForIndex(index) === side
  ));
}

function fulfilledWinPlayersHtml(players) {
  if (!players.length) return '<div class="win-hit-empty">No hits yet.</div>';
  return `<div class="win-hit-list">${players.map((player) => {
    const name = player?.name || 'Player';
    const value = Number(player?.win_condition_value || 0);
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    const image = player?.headshot_url
      ? `<img ${gameHeadshotAttributes(player.headshot_url, escapeHtml)} alt="" loading="lazy" decoding="async">`
      : `<span>${escapeHtml(initials || 'P')}</span>`;
    const valueBadge = value > 0 ? `<small>${value}x</small>` : '';
    return `<span class="win-hit-player">${image}<strong>${escapeHtml(name)}</strong>${valueBadge}</span>`;
  }).join('')}</div>`;
}

function gameOverConditionSide() {
  if (!game?.last_move?.win_condition_completed) return null;
  if (game.winner === game.p1) return 'p1';
  if (game.winner === game.p2) return 'p2';
  return chainSideForIndex((game.chain || []).length - 1);
}

function conditionForSide(side) {
  if (!side || !game?.win_conditions) return null;
  if (side === game.your_side) return game.win_conditions.your_condition;
  return game.win_conditions.opponent_condition;
}

function gameOverWinConditionHtml() {
  const side = gameOverConditionSide();
  const condition = conditionForSide(side);
  if (!condition) return '';
  const players = fulfilledWinPlayers(side);
  const finalPlayer = game.last_move?.display_name || game.chain?.[game.chain.length - 1]?.name || 'Final Player';
  const progress = Number(condition.progress || game.last_move?.win_condition_progress || 0);
  const target = Number(condition.target || game.last_move?.win_condition_target || 0);
  return `<span class="game-over-detail"><strong>${escapeHtml(finalPlayer)}</strong> finished <strong>${escapeHtml(condition.label || game.last_move?.win_condition_label || 'Win Condition')}</strong>.</span>
    <span class="game-over-detail">${escapeHtml(gameCopyStyle(condition.description || ''))}</span>
    <span class="game-over-detail">${progress}/${target} complete.</span>
    ${fulfilledWinPlayersHtml(players)}`;
}

function renderWinBox(box, nameEl, descEl, pipsEl, condition, boxKey, side) {
  if (!box) return;
  const expanded = expandedWinBoxes.has(boxKey);
  box.classList.toggle('expanded', expanded);
  box.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  const label = condition?.label || '--';
  const progress = Number(condition?.progress || 0);
  const target = Number(condition?.target || 0);
  nameEl.textContent = label;
  pipsEl.innerHTML = condition ? renderWinPips(Math.min(progress, target), target) : '';
  descEl.innerHTML = condition
    ? (expanded ? `<span class="win-progress-count">${progress}/${target}</span><em>${escapeHtml(gameCopyStyle(condition.description || ''))}</em>${fulfilledWinPlayersHtml(fulfilledWinPlayers(side))}` : '')
    : '';
}

function renderWinConditions() {
  const isPo = currentMode === 'po' && game?.win_conditions;
  els.winPanel.hidden = !isPo;
  els.winPanel.style.display = isPo ? '' : 'none';
  if (!isPo) return;
  if (renderedWinGameId !== game.game_id) {
    expandedWinBoxes.clear();
    if (els.bbPlayoffsWinBoard) els.bbPlayoffsWinBoard.open = false;
    renderedWinGameId = game.game_id || '';
  }
  const your = game.win_conditions.your_condition;
  const opp = game.win_conditions.opponent_condition;
  const yourSide = game.your_side;
  const oppSide = yourSide === 'p1' ? 'p2' : yourSide === 'p2' ? 'p1' : null;
  renderWinBox(els.yourWinBox, els.yourWinName, els.yourWinDesc, els.yourWinPips, your, 'your', yourSide);
  renderWinBox(els.oppWinBox, els.oppWinName, els.oppWinDesc, els.oppWinPips, opp, 'opp', oppSide);
}

function playoffsInfoBelongsInSideRail() {
  return currentMode === 'po' && !usesBaseballCards() && window.matchMedia?.('(min-width: 901px)').matches;
}

function placePlayoffsInfoPanels() {
  const sideRail = playoffsInfoBelongsInSideRail();
  const baseballRail = els.bbPlayoffsPowerupSlot;
  const baseballWins = els.bbPlayoffsWinBoard;
  const target = sideRail ? els.playoffsSideInfo : els.playoffsMobileInfoSlot;
  const powerupTarget = currentMode === 'po' && baseballRail ? baseballRail : target;
  const winTarget = currentMode === 'po' && baseballWins ? baseballWins : target;
  els.sidePanel?.parentElement?.classList.toggle('playoffs-wide-side-rail', !!sideRail);
  if (!target || !els.winPanel || !els.powerupPanel) return;
  if (baseballRail) {
    baseballRail.hidden = powerupTarget !== baseballRail || els.powerupPanel.hidden || els.turnCard.hidden;
  }
  if (baseballWins) {
    baseballWins.hidden = winTarget !== baseballWins || els.winPanel.hidden || els.turnCard.hidden;
  }
  if (els.winPanel.parentElement !== winTarget) winTarget.appendChild(els.winPanel);
  if (els.powerupPanel.parentElement !== powerupTarget) powerupTarget.appendChild(els.powerupPanel);
  if (sideRail) {
    els.powerupPanel.open = true;
    els.powerupPanel.dataset.sideRailOpen = 'true';
  } else if (els.powerupPanel.dataset.sideRailOpen) {
    els.powerupPanel.open = false;
    delete els.powerupPanel.dataset.sideRailOpen;
  }
  if (els.playoffsSideInfo) {
    els.playoffsSideInfo.hidden = !(currentMode === 'po' && sideRail);
  }
}

function renderMpGame() {
  syncGuessEntryContext(game);
  els.turnLabel.textContent = game.your_turn ? 'Your Turn' : `${game.current_label}'s Turn`;
  els.currentPlayerName.textContent = game.current_player.name;
  if (els.friendMatchupRecord) {
    const isFriendGame = !!game.friend_matchup;
    els.friendMatchupRecord.hidden = !isFriendGame;
    els.friendMatchupRecord.textContent = isFriendGame ? friendMatchupScore(game.friend_matchup) : '';
  }
  if (els.playoffOpeningLock) {
    const openingLocked = playoffOpeningLocked();
    els.playoffOpeningLock.hidden = !openingLocked;
    els.playoffOpeningLock.textContent = openingLocked
      ? `Powerups + Win Conditions Unlock on Move ${playoffOpeningLockMoves() + 1}`
      : '';
  }
  els.turnCard.classList.toggle('your-turn', !!game.your_turn);
  els.turnCard.classList.toggle('opponent-turn', !game.your_turn);
  els.turnCard.classList.toggle('playoffs-opening-locked', playoffOpeningLocked());
  els.turnCard.classList.toggle('playoffs-powerup-active', currentMode === 'po' && !!(game.powerups?.active_turn_powerup || game.last_move?.powerup_key));
  Object.values(POWERUP_UI).forEach((ui) => {
    if (ui?.className) els.turnCard.classList.remove('powerup-' + ui.className);
  });
  const activePowerupKey = currentMode === 'po'
    ? (game.powerups?.active_turn_powerup?.key || game.last_move?.powerup_key || game.last_move?.activated_powerup_key || '')
    : '';
  if (activePowerupKey) els.turnCard.classList.add('powerup-' + powerupClass(activePowerupKey));
  els.timer.classList.toggle('your-turn', !!game.your_turn);
  els.timer.classList.toggle('opponent-turn', !game.your_turn);
  els.guessInput.placeholder = game.your_turn ? (usesBaseballCards() ? 'Player Name' : 'Type a Name (First or Last)...') : '';
  const prompt = currentMode === 'po' && game.powerups?.active_turn_powerup
    ? 'Name a Player Linked to'
    : 'Name a TeamMate of';
  const promptLabel = document.querySelector('#turn-card .turn-prompt .muted');
  if (promptLabel) promptLabel.textContent = prompt;
  renderWinConditions();
  renderPowerups();
  placePlayoffsInfoPanels();

  renderMoveFeedbackInto(els.feedback, game.last_move, game);
  renderCardStack(game.chain, game.strikes, true, animateNewestCard);
  renderLineup(game.chain);
  renderOut(game.strikes);

  els.lineupSection.hidden = !els.toggleLineup.checked;
  els.outSection.hidden = !els.toggleOut.checked;
  lastChainLength = game.chain.length;
  animateNewestCard = false;
}

function countdownKey(state) {
  if (!state) return '';
  return [
    state.game_id,
    state.turn_index,
    state.current_player?.id || '',
    Math.ceil(Number(state.countdown_seconds_remaining || 0)),
  ].join('|');
}

function timerKey(state) {
  if (!state) return '';
  return [
    state.game_id,
    state.turn_index,
    state.current_player?.id || '',
  ].join('|');
}

function syncMpClock(previousState, nextState, opts = {}) {
  if (!isOnlineMode() || !nextState) return;
  if (nextState.finished) {
    setGuessDisabled(true);
    clearInterval(countdownInterval);
    clearInterval(timerInterval);
    activeCountdownKey = '';
    activeTimerKey = '';
    paintTurnClock(0);
    return;
  }
  const nextCountdown = Number(nextState.countdown_seconds_remaining || 0);
  if (nextCountdown > 0) {
    const key = countdownKey(nextState);
    if (opts.force || key !== activeCountdownKey) {
      runOpeningCountdown();
    }
    return;
  }

  clearInterval(countdownInterval);
  els.timer.classList.remove('countdown');
  activeCountdownKey = '';
  // The first zero-countdown poll can cancel the local interval before its final tick.
  const wasDisabled = els.guessInput.disabled;
  setGuessDisabled(!nextState.your_turn);

  const nextTimer = Number(nextState.remaining_seconds || 0);
  const prevTimer = Number(previousState?.remaining_seconds || 0);
  const changedTurn =
    !previousState ||
    previousState.turn_index !== nextState.turn_index ||
    previousState.current_player?.id !== nextState.current_player?.id;
  // A normal poll arrives about one second after the previous response. Do
  // not restart the visual clock for that expected network drift.
  const drifted = Math.abs(nextTimer - prevTimer) > 2.0;
  if (opts.force || changedTurn || drifted || timerKey(nextState) !== activeTimerKey) {
    resetTurnTimer();
  }
  if (wasDisabled || changedTurn) autoFocusGuessInput();
}

function startRematchPolling() {
  clearInterval(mpRematchPollInterval);
  mpRematchPollInterval = setInterval(async () => {
    if (!isOnlineMode() || !game?.game_id) return;
    const res = await api(onlineApiBase() + '/rematch_status', {
      guest_id: profile?.guest_id || storedGuestId(),
      game_id: game.game_id,
    });
    if (res.error) {
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = res.error;
      return;
    }
    if (res.status === 'matched' && res.game) {
      clearInterval(mpRematchPollInterval);
      els.mpRematchStatus.hidden = true;
      await enterMatchedGame(res.game);
      return;
    }
    if (res.status === 'superseded') {
      clearInterval(mpRematchPollInterval);
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = res.message || 'A newer friend challenge is already active.';
      els.playAgainBtn.hidden = true;
      els.requeueBtn.hidden = true;
      return;
    }
    if (res.status === 'requeued') {
      if (res.you_requested) {
        els.mpRematchStatus.hidden = false;
        els.mpRematchStatus.textContent = 'Opponent Left. Finding a New Match...';
        await requeueForNewMatch('Opponent Left. Searching for a New Opponent...', {
          avoidLastOpponent: true,
        });
      } else {
        els.mpRematchStatus.hidden = false;
        els.mpRematchStatus.textContent = 'Opponent Left the Game.';
      }
      return;
    }
    if (res.status === 'abandoned') {
      if (game.friend_matchup) {
        clearInterval(mpRematchPollInterval);
        els.mpRematchStatus.hidden = true;
        els.mpRematchStatus.textContent = '';
        els.playAgainBtn.hidden = true;
        els.requeueBtn.hidden = true;
        els.friendChallengeAgainBtn.hidden = false;
        friendGameoverLobbyLeft = true;
        friendGameoverComposerOpen = true;
        renderFriendGameoverChallenge();
        return;
      }
      if (res.you_requested) {
        els.mpRematchStatus.hidden = false;
        els.mpRematchStatus.textContent = 'Opponent Left. Finding a New Match...';
        els.playAgainBtn.hidden = true;
        els.requeueBtn.hidden = false;
        await requeueForNewMatch('Opponent Left. Searching for a New Opponent...', {
          avoidLastOpponent: true,
        });
      } else {
        els.mpRematchStatus.hidden = false;
        els.mpRematchStatus.textContent = 'Opponent Left the Game.';
        els.playAgainBtn.hidden = true;
        els.requeueBtn.hidden = false;
      }
      return;
    }
    if (!res.rematch_available) {
      clearInterval(mpRematchPollInterval);
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = 'Rematch Is Unavailable After a Player Leaves.';
      els.playAgainBtn.hidden = true;
      els.requeueBtn.hidden = !!game.friend_matchup;
      return;
    }
    if (res.opponent_requested && !res.you_requested) {
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = 'Your Opponent Wants a Rematch.';
    } else if (res.you_requested) {
      els.mpRematchStatus.hidden = false;
      els.mpRematchStatus.textContent = res.opponent_present
        ? "Let's Play Two? Waiting on Your Opponent."
        : 'Opponent Left. Finding a New Match...';
      if (!res.opponent_present) {
        await requeueForNewMatch('Opponent Left. Searching for a New Opponent...', {
          avoidLastOpponent: true,
        });
      }
    }
  }, 1000);
}

function renderBpGame() {
  clearModePanels();
  els.turnCard.classList.remove('your-turn', 'opponent-turn', 'playoffs-opening-locked', 'playoffs-powerup-active');
  els.turnCard.querySelector('.turn-prompt .muted').textContent = 'Name a TeamMate of';
  syncGuessEntryContext(game);
  els.turnLabel.textContent = usesBaseballCards() ? '' : (game.mode_name || 'Manager Mode');
  els.currentPlayerName.textContent = game.current_player.name;
  els.timer.title = 'Seconds Left';
  setGuessDisabled(game.finished || (game.countdown_seconds_remaining || 0) > 0);
  els.guessInput.placeholder = usesBaseballCards() ? 'Player Name' : 'Type a Name (First or Last)...';

  renderMoveFeedbackInto(els.feedback, game.last_move, game);
  renderCardStack(game.chain, game.strikes, true, animateNewestCard);
  renderLineup(game.chain);
  renderOut(game.strikes);

  els.lineupSection.hidden = !els.toggleLineup.checked;
  els.outSection.hidden = !els.toggleOut.checked;
  lastChainLength = game.chain.length;
  animateNewestCard = false;
  autoFocusGuessInput();
}

function renderPowerups() {
  const isPo = currentMode === 'po' && game?.powerups;
  els.powerupPanel.hidden = !isPo;
  els.powerupPanel.style.display = isPo ? '' : 'none';
  if (isPo && !els.powerupPanel.dataset.initialized) {
    els.powerupPanel.open = false;
    els.powerupPanel.dataset.initialized = 'true';
  }
  if (isPo && els.bbPlayoffsPowerupSlot && els.powerupPanel.dataset.gameId !== game.game_id) {
    els.powerupPanel.open = window.matchMedia('(min-width: 901px)').matches;
    els.powerupPanel.dataset.gameId = game.game_id;
  }
  if (!isPo) return;
  const your = game.powerups.your_powerups || [];
  const opp = game.powerups.opponent_powerups || [];
  const unused = your.filter((powerup) => !powerup.used).length;
  const oppUnused = opp.filter((powerup) => !powerup.used).length;
  const openingLocked = playoffOpeningLocked();
  const summary = els.powerupPanel.querySelector('summary');
  if (summary) {
    summary.innerHTML = `<span class="powerup-summary-main">Powerups</span><span>${unused} Unused</span><small>${oppUnused} Opponent</small>`;
  }
  els.powerupPanel.classList.toggle('powerups-opening-locked', openingLocked);
  const buttonsDisabled = openingLocked || !game.your_turn || game.finished || !!game.powerups.turn_powerup_used || (game.countdown_seconds_remaining || 0) > 0;
  const buttonState = powerupLockedLabel();
  const availability = openingLocked
    ? `Locked Until Move ${playoffOpeningLockMoves() + 1}`
    : game.your_turn
    ? (game.powerups.turn_powerup_used ? 'Powerup Used This Turn' : 'One Use Each Game')
    : ((game.countdown_seconds_remaining || 0) > 0 ? 'Powerups Open After the First Play' : 'Available On Your Turn');
  els.yourPowerupName.textContent = els.bbPlayoffsPowerupSlot ? availability : `Your Powerups - ${availability}`;
  els.oppPowerupName.textContent = 'Opponent Powerups';
  els.yourPowerupDesc.innerHTML = your.length
    ? your.map((powerup) => powerupButtonHtml(powerup, buttonsDisabled || powerup.used, buttonState)).join('')
    : '<div class="muted small">No Powerups Assigned.</div>';
  els.oppPowerupDesc.innerHTML = opp.length
    ? opponentPowerupScoutHtml(opp)
    : '<div class="muted small">No Powerups Assigned.</div>';
  els.yourPowerupDesc.querySelectorAll('[data-powerup-key]').forEach((btn) => {
    btn.addEventListener('click', () => usePowerup(btn.dataset.powerupKey));
  });
}

async function usePowerup(powerupKey) {
  if (currentMode !== 'po' || !game?.game_id || !powerupKey) return;
  const next = await api(onlineApiBase('po') + '/powerup', {
    guest_id: profile?.guest_id || storedGuestId(),
    game_id: game.game_id,
    powerup_key: powerupKey,
  });
  if (next?.error) {
    els.feedback.innerHTML = `<span class="bad">${escapeHtml(next.error)}</span>`;
    return;
  }
  game = next;
  preloadGameHeadshots(game);
  renderMpGame();
  syncMpClock(null, game, { force: true });
}

function renderCardStack(chain, allStrikes, showStrikes, animateNewest = false) {
  // Do not erase the visible lineup for a transient polling response.
  const reversed = Array.isArray(chain) ? chain.slice().reverse() : [];
  const currentGameId = game?.game_id || '';
  if (usesBaseballCards()) {
    renderBaseballDeck(chain, currentGameId, showStrikes);
    return;
  }
  if (currentGameId && currentGameId !== mobileChainGameId) {
    mobileChainExpanded = false;
    mobileChainGameId = currentGameId;
  }
  const useMobileCurtain = usesMobileChainCurtain(reversed.length);
  const visibleCount = useMobileCurtain && !mobileChainExpanded ? 3 : reversed.length;
  els.cardStack.innerHTML = '';
  els.cardStack.classList.toggle('mobile-chain-collapsible', useMobileCurtain);
  els.cardStack.classList.toggle('mobile-chain-collapsed', useMobileCurtain && !mobileChainExpanded);
  els.cardStack.classList.toggle('mobile-chain-expanded', useMobileCurtain && mobileChainExpanded);
  reversed.slice(0, visibleCount).forEach((player, i) => {
    const isSeed = i === reversed.length - 1;
    const originalIndex = chain.length - i - 1;
    const playerCard = makePlayerCard(player, isSeed, {
      winConditionSide: chainSideForIndex(originalIndex),
    });
    if (animateNewest && i === 0) playerCard.classList.add('slide-in');
    els.cardStack.appendChild(playerCard);

    if (useMobileCurtain && i === 2) {
      els.cardStack.appendChild(makeMobileChainCurtain(reversed.length - 3));
      if (!mobileChainExpanded && reversed[3]) {
        els.cardStack.appendChild(makeMobileChainFadePreview(reversed[3]));
      }
    }

    const nextCardVisible = i < visibleCount - 1;
    const nextCardExists = i < reversed.length - 1;
    const showBoundaryConnection = !useMobileCurtain || nextCardVisible || mobileChainExpanded;
    if (nextCardExists && showBoundaryConnection) {
      const bar = makeConnectionBar(player.shared_with_prev, allStrikes, showStrikes, player.link_meta_with_prev);
      if (animateNewest && i === 0) bar.classList.add('slide-in');
      els.cardStack.appendChild(bar);
    }
  });
}

function usesMobileChainCurtain(chainLength) {
  return (currentMode === 'mp' || currentMode === 'po')
    && chainLength > 4
    && window.matchMedia?.('(max-width: 760px)').matches;
}

function makeMobileChainCurtain(hiddenCount) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mobile-chain-curtain';
  button.setAttribute('aria-expanded', mobileChainExpanded ? 'true' : 'false');
  button.setAttribute('aria-label', mobileChainExpanded ? 'Collapse full chain' : `Show ${hiddenCount} older player${hiddenCount === 1 ? '' : 's'}`);
  button.innerHTML = `<span class="mobile-chain-arrow" aria-hidden="true">${mobileChainExpanded ? '&#9652;' : '&#9662;'}</span>`;
  button.addEventListener('click', () => {
    mobileChainExpanded = !mobileChainExpanded;
    renderMpGame();
  });
  return button;
}

function makeMobileChainFadePreview(player) {
  const preview = document.createElement('div');
  preview.className = 'mobile-chain-fade-preview';
  preview.setAttribute('aria-hidden', 'true');
  const playerCard = makePlayerCard(player, false);
  playerCard.classList.add('mobile-chain-fade-card');
  preview.appendChild(playerCard);
  return preview;
}

const TEAM_PRIMARY_COLORS = {
  baseball: { ARI:'#A71930', ATH:'#003831', ATL:'#CE1141', BAL:'#DF4601', BOS:'#BD3039', CHA:'#27251F', CHN:'#0E3386', CIN:'#C6011F', CLE:'#E31937', COL:'#33006F', DET:'#0C2C56', HOU:'#EB6E1F', KCA:'#004687', LAA:'#BA0021', LAN:'#005A9C', MIA:'#00A3E0', MIL:'#12284B', MIN:'#002B5C', NYA:'#003087', NYN:'#002D72', OAK:'#003831', PHI:'#E81828', PIT:'#27251F', SDN:'#2F241D', SEA:'#0C2C56', SFN:'#FD5A1E', SLN:'#C41E3A', TBA:'#092C5C', TEX:'#003278', TOR:'#134A8E', WAS:'#AB0003' },
  basketball: { '1610612737':'#E03A3E', '1610612738':'#007A33', '1610612739':'#860038', '1610612740':'#0C2340', '1610612741':'#CE1141', '1610612742':'#00538C', '1610612743':'#0E2240', '1610612744':'#1D428A', '1610612745':'#CE1141', '1610612746':'#C8102E', '1610612747':'#552583', '1610612748':'#98002E', '1610612749':'#00471B', '1610612750':'#0C2340', '1610612751':'#000000', '1610612752':'#006BB6', '1610612753':'#0077C0', '1610612754':'#002D62', '1610612755':'#006BB6', '1610612756':'#1D1160', '1610612757':'#E03A3E', '1610612758':'#5A2D81', '1610612759':'#C4CED4', '1610612760':'#007AC1', '1610612761':'#CE1141', '1610612762':'#002B5C', '1610612763':'#5D76A9', '1610612764':'#002B5C', '1610612765':'#C8102E', '1610612766':'#1D1160' },
  hockey: { ANA:'#F47A38', BOS:'#FFB81C', BUF:'#003087', CAR:'#CC0000', CBJ:'#002654', CGY:'#C8102E', CHI:'#CF0A2C', COL:'#6F263D', DAL:'#006847', DET:'#CE1126', EDM:'#041E42', FLA:'#C8102E', LAK:'#A2AAAD', MIN:'#A6192E', MTL:'#AF1E2D', NJD:'#CE1126', NSH:'#FFB81C', NYI:'#00539B', NYR:'#0038A8', OTT:'#C52032', PHI:'#F74902', PIT:'#FCB514', SEA:'#001628', SJS:'#006D75', STL:'#002F87', TBL:'#002868', TOR:'#003E7E', UTA:'#6CACE4', VAN:'#00205B', VGK:'#B4975A', WPG:'#041E42', WSH:'#C8102E' },
  football: { ARI:'#97233F', ATL:'#A71930', BAL:'#241773', BUF:'#00338D', CAR:'#0085CA', CHI:'#0B162A', CIN:'#FB4F14', CLE:'#311D00', DAL:'#003594', DEN:'#FB4F14', DET:'#0076B6', GB:'#203731', HOU:'#03202F', IND:'#002C5F', JAX:'#006778', KC:'#E31837', LA:'#003594', LAR:'#003594', LAC:'#0080C6', SD:'#0080C6', LV:'#A5ACAF', OAK:'#A5ACAF', MIA:'#008E97', MIN:'#4F2683', NE:'#002244', NO:'#D3BC8D', NYG:'#0B2265', NYJ:'#125740', PHI:'#004C54', PIT:'#FFB612', SEA:'#002244', SF:'#AA0000', TB:'#D50A0A', TEN:'#0C2340', HOUOIL:'#0C2340', WAS:'#5A1414' },
};

function playerTeamColors(stints) {
  return sortedPlayerStints(stints)
    .map((stint) => TEAM_PRIMARY_COLORS[CURRENT_SPORT]?.[stint.colorId])
    .filter(Boolean)
    .slice(0, 3);
}

const MLB_MARKS = {
  ANA: [108, 'Angels'], ARI: [109, 'Diamondbacks'], AZ: [109, 'Diamondbacks'],
  ATL: [144, 'Braves'], ATH: [133, 'Athletics'], OAK: [133, 'Athletics'], BAL: [110, 'Orioles'],
  BOS: [111, 'Red Sox'], CHA: [145, 'White Sox'], CHN: [112, 'Cubs'], CIN: [113, 'Reds'],
  CLE: [114, 'Guardians'], COL: [115, 'Rockies'], DET: [116, 'Tigers'], FLO: [146, 'Marlins'],
  HOU: [117, 'Astros'], KCA: [118, 'Royals'], LAA: [108, 'Angels'], LAN: [119, 'Dodgers'],
  MIA: [146, 'Marlins'], MIL: [158, 'Brewers'], MIN: [142, 'Twins'], MON: [120, 'Expos'],
  NYA: [147, 'Yankees'], NYN: [121, 'Mets'], PHI: [143, 'Phillies'], PIT: [134, 'Pirates'],
  SDN: [135, 'Padres'], SEA: [136, 'Mariners'], SFN: [137, 'Giants'], SLN: [138, 'Cardinals'],
  TBA: [139, 'Rays'], TEX: [140, 'Rangers'], TOR: [141, 'Blue Jays'], WAS: [120, 'Nationals'],
};

const MLB_SECONDARY_COLORS = {
  ARI:'#30CED8', ATH:'#EFB21E', ATL:'#13274F', BAL:'#27251F', BOS:'#0C2340', CHA:'#C4CED4',
  CHN:'#CC3433', CIN:'#27251F', CLE:'#00385D', COL:'#C4CED4', DET:'#FA4616', HOU:'#002D62',
  KCA:'#BD9B60', LAA:'#003263', LAN:'#EF3E42', MIA:'#EF3340', MIL:'#FFC52F', MIN:'#D31145',
  MON:'#E4002B', NYA:'#C4CED4', NYN:'#FF5910', PHI:'#002D72', PIT:'#FDB827', SDN:'#FFC425',
  SEA:'#005C5C', SFN:'#27251F', SLN:'#0C2340', TBA:'#8FBCE6', TEX:'#C0111F', TOR:'#E8291C', WAS:'#14225A',
};

function baseballCardTeamColors(stints) {
  const aliases = { AZ: 'ARI', ANA: 'LAA', FLO: 'MIA', OAK: 'ATH' };
  const teams = sortedPlayerStints(stints.map(stint => ({...stint,
    color_team_id: aliases[stint.team_id] || stint.team_id || stint.color_team_id,
  })));
  const primary = id => id === 'MON' ? '#153E7E' : TEAM_PRIMARY_COLORS.baseball[id];
  const colors = teams.map(team => primary(team.colorId)).filter(Boolean).slice(0, 3);
  if (teams.length === 1 && colors.length) colors.push(MLB_SECONDARY_COLORS[teams[0].colorId]);
  return colors.filter(Boolean);
}

function usesBaseballCards() {
  return OFFLINE_PREVIEW && CURRENT_SPORT === 'baseball';
}

function baseballDisplayTeam(teamName, teamId) {
  return teamId === 'CLE' || /^Cleveland(?:\s+(?:Indians|Guardians))?$/i.test(teamName || '')
    ? 'Cleveland Guardians' : teamName;
}

function mlbTeamMark(teamId, teamName) {
  const displayName = baseballDisplayTeam(teamName, teamId);
  const mark = MLB_MARKS[teamId] || Object.values(MLB_MARKS)
    .find(([, name]) => displayName?.endsWith(name));
  const historical = teamId === 'MON' || displayName?.endsWith('Expos');
  const label = historical ? 'Expos' : displayName?.endsWith('Devil Rays') ? 'Devil Rays' : mark?.[1] || displayName || teamId;
  const emblem = historical ? null : mark?.[0];
  const logo = emblem ? `<img src="/static/mlb-marks/${emblem}.svg" alt="" loading="lazy" width="26" height="26">`
    : `<span class="bb-team-monogram" aria-hidden="true">${escapeHtml(teamId || '')}</span>`;
  return {label, logo};
}

function baseballHeader(player, isSeed) {
  return `<div class="bb-card-header"><h3>${escapeHtml(player.name)}</h3>
    ${isSeed ? '<span class="bb-seed-label" aria-label="Leadoff"><span class="bb-seed-full" aria-hidden="true">LEADOFF</span><span class="bb-seed-split" aria-hidden="true">LEAD/<br>OFF</span></span>' : ''}</div>`;
}

function baseballStatPanel(title, stats, season = false) {
  if (!stats?.length) return '';
  return `<section class="bb-stat-panel${season ? ' bb-season-panel' : ''}"><h4>${title}</h4><dl class="bb-career-stats">${stats.map(({label, value, year}) =>
    `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(typeof value === 'number' ? value.toLocaleString('en-US') : value)}${season && year ? ` <small>${escapeHtml(String(year))}</small>` : ''}</dd></div>`).join('')}</dl></section>`;
}

function shortBaseballYears(years) {
  return years.replace(
    /\b(\d{2})(\d{2})-(\d{2})(\d{2})\b/g,
    (span, firstCentury, start, lastCentury, end) => firstCentury === lastCentury ? `${firstCentury}${start}-${end}` : span,
  );
}

function baseballTeamKey(teamId, teamName) {
  const aliases = { AZ: 'ARI', ANA: 'LAA', FLO: 'MIA' };
  const id = aliases[teamId] || teamId;
  return `${id}:${mlbTeamMark(id, teamName).label}`;
}

function baseballStintYears(stint) {
  const years = new Set();
  const addRange = (start, end) => {
    for (let year = start; year <= end; year += 1) years.add(year);
  };
  for (const part of (stint.years || '').split(',')) {
    const range = part.trim().match(/^(\d{4})(?:\s*[-\u2013]\s*(\d{4}|\d{2}))?$/);
    if (!range) continue;
    const start = Number(range[1]);
    let end = Number(range[2] || start);
    if (range[2]?.length === 2) {
      end += Math.floor(start / 100) * 100;
      if (end < start) end += 100;
    }
    addRange(start, end);
  }
  if (!years.size && Number.isInteger(stint.start)) addRange(stint.start, stint.end || stint.start);
  return years;
}

function baseballYearRuns(years, twoDigits = false) {
  const runs = [];
  for (const year of [...years].sort((a, b) => a - b)) {
    const last = runs.at(-1);
    if (last && last[1] === year - 1) last[1] = year;
    else runs.push([year, year]);
  }
  if (twoDigits) {
    const yy = year => String(year).slice(-2);
    return runs.map(([start, end]) => start === end ? yy(start) : `${yy(start)}-${yy(end)}`);
  }
  return runs.map(([start, end]) => shortBaseballYears(formatYears(start, end)));
}

function baseballPreviousName(player) {
  if (!player) return '';
  const [first = '', ...rest] = (player.name || '').split(/\s+/);
  const given = player.name_first || first;
  const last = player.name_last || rest.join(' ');
  return given && last ? `${given[0]}. ${last}` : player.name;
}

function baseballPlayTimeline(chain, trackStrikes) {
  const counts = new Map();
  return chain.map((player, index) => {
    const powerup = player.link_meta_with_prev?.type === 'powerup' ? player.link_meta_with_prev : null;
    const links = new Map();
    let highest = 0;
    for (const row of powerup || !index ? [] : player.shared_with_prev || []) {
      const key = `${row.team_id}:${row.season}`;
      if (links.has(key)) continue;
      const strike = trackStrikes ? Math.min(3, (counts.get(key) || 0) + 1) : 0;
      counts.set(key, strike);
      highest = Math.max(highest, strike);
      links.set(key, {...row, strike});
    }
    return {links: [...links.values()], highest, powerup, previous: chain[index - 1]};
  });
}

function baseballTeamTiles(stints, play) {
  const career = new Map();
  for (const stint of stints) {
    const key = baseballTeamKey(stint.team_id, stint.team_name);
    const team = career.get(key) || {...stint, years: new Set()};
    for (const year of baseballStintYears(stint)) team.years.add(year);
    career.set(key, team);
  }
  const linked = new Map();
  for (const row of play?.links || []) {
    const year = Number(row.season);
    if (!Number.isInteger(year)) continue;
    const rowKey = baseballTeamKey(row.team_id, row.team_name);
    const careerKey = baseballTeamKey(row.team_id, '').split(':')[0];
    const key = career.has(rowKey) ? rowKey : [...career].find(([id, team]) =>
      id.startsWith(`${careerKey}:`) && team.years.has(year))?.[0] || rowKey;
    const team = career.get(key);
    const tile = linked.get(key) || {...(team || row), years: new Set(), linked: true, strike: 0};
    tile.years.add(year);
    tile.strike = Math.max(tile.strike, row.strike || 0);
    linked.set(key, tile);
    team?.years.delete(year);
  }
  const escape = (play?.powerup?.shared_franchises || []).map(({franchise_id, name}) => ({
    team_id: franchise_id, team_name: name, years: new Set(), linked: true, escape: true,
  }));
  return [...linked.values(), ...escape, ...[...career.values()].filter(team => team.years.size)];
}

function fitBaseballCardName(name) {
  const width = name.clientWidth;
  if (!width) return;
  name.style.fontSize = '';
  name.classList.remove('bb-name-wrap');
  const maxSize = Number.parseFloat(getComputedStyle(name).fontSize);
  if (name.scrollWidth > width) {
    name.style.fontSize = `${Math.max(19, Math.floor(maxSize * width / name.scrollWidth))}px`;
    if (name.scrollWidth > width) name.classList.add('bb-name-wrap');
  }
}

if (usesBaseballCards()) {
  window.addEventListener('resize', () => {
    document.querySelectorAll('.bb-player-card .bb-card-header h3').forEach(fitBaseballCardName);
  });
}

function makeBaseballCard(player, isSeed, options) {
  const showTeams = options.showTeams !== false;
  const card = document.createElement('article');
  const hit = player.win_condition_hit ? (options.winConditionSide === game?.your_side ? ' bb-hit-you' : ' bb-hit-opponent') : '';
  card.className = 'bb-player-card' + hit;
  const play = isSeed ? null : options.play;
  if (play?.highest) card.dataset.strike = play.highest;
  const stints = player.team_stints || [];
  const colors = showTeams ? baseballCardTeamColors(stints) : [];
  if (colors.length === 2) card.dataset.cardColors = '2';
  for (let i = 0; i < 3; i += 1) card.style.setProperty(`--bb-team-${i + 1}`, colors[i] || colors[0] || '#343b46');
  const data = player.baseball_card || {};
  const awards = Object.entries(data.awards || {});
  const years = shortBaseballYears(formatYears(player.debut_year, player.final_year));
  const seasonUnit = data.seasons === 1 ? 'Season' : 'Seasons';
  const teamRows = showTeams ? baseballTeamTiles(stints, play).map(tile => {
    const {label, logo} = mlbTeamMark(tile.team_id, tile.team_name);
    const years = baseballYearRuns(tile.years);
    const previous = tile.linked ? baseballPreviousName(play?.previous) : '';
    const description = [label, years.join(', '), tile.escape ? 'shared franchise' : '',
      previous ? `with ${play.previous.name}` : '', tile.strike ? `strike ${tile.strike}` : ''].filter(Boolean).join(', ');
    return `<li${tile.linked ? ` class="bb-team-linked"${tile.strike ? ` data-strike="${tile.strike}"` : ''}` : ''} title="${escapeHtml(description)}">${logo}
      <span class="bb-team-caption"><b>${escapeHtml(label)}</b>
      ${years.length ? `<span class="bb-team-years">${years.map(escapeHtml).join(',<wbr> ')}</span>` : ''}
      ${previous ? `<span class="bb-team-predecessor">${escapeHtml(previous)}</span>` : ''}</span></li>`;
  }) : [];
  const teamRowsHtml = [];
  let rowCount = Math.ceil(teamRows.length / 4);
  for (let start = 0; rowCount > 0; rowCount -= 1) {
    const size = Math.ceil((teamRows.length - start) / rowCount);
    teamRowsHtml.push(`<ul style="--bb-team-columns: ${size}">${teamRows.slice(start, start + size).join('')}</ul>`);
    start += size;
  }
  card.innerHTML = baseballHeader(player, isSeed) + `
    <div class="bb-card-field">
    <div class="bb-card-photo-field"${awards.length > 6 ? ` style="--bb-extra-honors: ${awards.length - 6}"` : ''}>
      ${awards.length ? `<section class="bb-awards"><h4>Honors</h4><ul>${awards.map(([label, count]) =>
        `<li><span>${escapeHtml(label)}</span><b>${count > 1 ? `${count}x` : ''}</b></li>`).join('')}</ul></section>` : ''}
      <div class="bb-photo-frame">
        <div class="bb-portrait"><span>${escapeHtml((player.name || '?').split(/\s+/).slice(0, 2).map(x => x[0]).join(''))}</span></div>
        ${showTeams && data.seasons ? `<div class="bb-season-count"><b>${escapeHtml(String(data.seasons))}</b><br>${seasonUnit}</div>` : ''}
      </div>
      <div class="bb-card-bio">${player.primary_pos ? `<strong class="bb-position">${escapeHtml(player.primary_pos)}</strong>` : ''}
        <div class="bb-bio-career">
          ${years ? `<span class="bb-career-years">${escapeHtml(years)}</span>` : ''}
          ${data.flag ? `<img src="/static/flags/${escapeHtml(data.flag)}.svg" alt="${escapeHtml(data.country)}" title="Born in ${escapeHtml(data.country)}" width="27" height="18">` : ''}
        </div>
      </div>
    </div>
    ${teamRowsHtml.length ? `<section class="bb-card-teams" aria-label="Teams"${teamRowsHtml.length > 1 ? ' data-multi-row' : ''}>${teamRowsHtml.join('')}
      ${play?.powerup ? `<p class="bb-team-escape">${escapeHtml(play.powerup.powerup_label || 'Powerup')}${play.powerup.qualification ? `: ${escapeHtml(play.powerup.qualification)}` : ''}</p>` : ''}</section>` : ''}
    </div>
    ${baseballStatPanel('Career Record', data.stats)}
    ${baseballStatPanel('Season Record', data.season_records, true)}`;
  const name = card.querySelector('.bb-card-header h3');
  requestAnimationFrame(() => fitBaseballCardName(name));
  if (player.headshot_url) {
    const img = document.createElement('img');
    img.alt = player.name;
    img.src = gameHeadshotUrl(player.headshot_url);
    img.decoding = 'async';
    img.onload = () => card.querySelector('.bb-portrait span')?.remove();
    img.onerror = () => img.remove();
    card.querySelector('.bb-portrait').append(img);
  }
  return card;
}

const baseballDeckWidthObserver = new ResizeObserver(([{target}]) => {
  target.parentElement?.style.setProperty('--bb-deck-width', getComputedStyle(target).width);
});

let baseballDeckOverlapFrame = 0;
function updateBaseballDeckOverlap() {
  if (baseballDeckOverlapFrame) return;
  baseballDeckOverlapFrame = requestAnimationFrame(() => {
    baseballDeckOverlapFrame = 0;
    const deck = els.cardStack.querySelector('.bb-deck[open]');
    if (!deck) return;
    const button = deck.querySelector('summary').getBoundingClientRect();
    const overlaps = [...deck.querySelectorAll('.bb-deck-cards > .bb-player-card')].some(card => {
      const box = card.getBoundingClientRect();
      return box.top < button.bottom - 1 && box.bottom > button.top + 1;
    });
    deck.toggleAttribute('data-overlap', overlaps);
  });
}

function renderBaseballDeck(chain, gameId, showStrikes) {
  const stack = els.cardStack;
  const previous = stack.querySelector('.bb-deck');
  const wasOpen = previous?.open && stack.dataset.deckGame === gameId;
  stack.dataset.deckGame = gameId;
  stack.classList.add('bb-card-stack');
  baseballDeckWidthObserver.disconnect();
  stack.replaceChildren();
  if (!chain?.length) return;
  const timeline = baseballPlayTimeline(chain, showStrikes);
  const makeCard = index => makeBaseballCard(chain[index], index === 0, {
    winConditionSide: chainSideForIndex(index), play: timeline[index],
  });
  const topCard = makeCard(chain.length - 1);
  stack.append(topCard);
  if (chain.length < 2) return;
  const deck = document.createElement('details');
  deck.className = 'bb-deck';
  deck.open = !!wasOpen;
  const summary = document.createElement('summary');
  summary.innerHTML = '<span class="bb-deck-open">Expand Deck</span><span class="bb-deck-close">Collapse Deck</span>';
  deck.append(summary);
  const older = document.createElement('div');
  older.className = 'bb-deck-cards';
  const renderOlder = () => {
    if (!deck.open || older.childElementCount) return;
    for (let index = chain.length - 2; index >= 0; index -= 1) older.append(makeCard(index));
  };
  deck.addEventListener('toggle', () => {
    renderOlder();
    if (!deck.open) deck.removeAttribute('data-overlap');
    updateBaseballDeckOverlap();
  });
  deck.append(older);
  stack.append(deck);
  stack.style.setProperty('--bb-deck-width', getComputedStyle(topCard).width);
  baseballDeckWidthObserver.observe(topCard);
  if (!stack.dataset.deckScrollReady) {
    stack.dataset.deckScrollReady = 'true';
    window.addEventListener('scroll', updateBaseballDeckOverlap, {passive: true});
    window.addEventListener('resize', updateBaseballDeckOverlap);
  }
  renderOlder();
  updateBaseballDeckOverlap();
}

function sortedPlayerStints(stints) {
  const totals = new Map();
  (stints || []).forEach((stint) => {
    const id = String(stint.color_team_id || stint.franchise_id || stint.team_id || '');
    const seasons = Number(stint.seasons || 0);
    if (!id) return;
    const start = Number(stint.start || 9999);
    const end = Number(stint.end || start);
    const games = Number(stint.games || 0);
    const label = String(stint.label || '').trim();
    const current = totals.get(id) || { colorId: id, seasons: 0, games: 0, start, end, labels: [] };
    current.seasons += seasons;
    current.games += games;
    current.start = Math.min(current.start, start);
    current.end = Math.max(current.end, end);
    if (label && !current.labels.includes(label)) current.labels.push(label);
    totals.set(id, current);
  });
  return [...totals.entries()]
    .sort((a, b) =>
      b[1].games - a[1].games ||
      b[1].seasons - a[1].seasons ||
      a[1].start - b[1].start ||
      a[1].end - b[1].end
    )
    .map(([, stint]) => stint);
}

function playerTeamRows(player) {
  const chronological = (player.team_stints || [])
    .map((stint, index) => ({
      ...stint,
      start: Number(stint.start || 9999),
      end: Number(stint.end || stint.start || 9999),
      index,
    }))
    .sort((a, b) =>
      a.start - b.start ||
      a.end - b.end ||
      a.index - b.index
    )
    .flatMap((stint) => {
      if (Array.isArray(stint.labels)) return stint.labels;
      return stint.label ? [stint.label] : [];
    })
    .filter(Boolean);
  return chronological.length ? chronological : (player.teams || []);
}

function fitPlayerName(nameEl) {
  if (!nameEl) return;
  requestAnimationFrame(() => {
    if (!nameEl.isConnected || !nameEl.clientWidth) return;
    const originalSize = Number.parseFloat(getComputedStyle(nameEl).fontSize) || 18;
    let nextSize = originalSize;
    while (nameEl.scrollWidth > nameEl.clientWidth && nextSize > 8) {
      nextSize -= 0.5;
      nameEl.style.fontSize = `${nextSize}px`;
    }
  });
}

function nameFitClass(name) {
  const length = String(name || '').length;
  if (length >= 34) return 'name-fit-xxl';
  if (length >= 27) return 'name-fit-xl';
  if (length >= 21) return 'name-fit-lg';
  return '';
}

function makePlayerCard(player, isSeed, options = {}) {
  if (usesBaseballCards()) return makeBaseballCard(player, isSeed, options);
  const showTeams = options.showTeams !== false;
  const playerCard = document.createElement('div');
  const winHitClass = player.win_condition_hit
    ? ` win-hit ${options.winConditionSide === game?.your_side ? 'win-hit-you' : 'win-hit-opponent'}`
    : '';
  playerCard.className = 'player-card' + (showTeams ? ' has-team-columns' : '') + (isSeed ? ' seed' : '') + winHitClass;
  const teamColors = playerTeamColors(player.team_stints);
  if (teamColors.length) {
    playerCard.classList.add('team-color-card');
    teamColors.forEach((color, index) => playerCard.style.setProperty(`--team-color-${index + 1}`, color));
    playerCard.style.setProperty('--team-color-2', teamColors[1] || teamColors[0]);
    playerCard.style.setProperty('--team-color-3', teamColors[2] || teamColors[0]);
  }

  const headshot = document.createElement('div');
  headshot.className = 'headshot';
  const initials = ((player.name || '?').split(/\s+/).map((p) => p[0] || '').join('').slice(0, 2)).toUpperCase();
  headshot.innerHTML = `<span class="initials">${escapeHtml(initials)}</span>`;
  if (player.headshot_url) {
    const img = document.createElement('img');
    img.alt = player.name;
    img.decoding = 'async';
    img.loading = 'eager';
    img.fetchPriority = 'high';
    img.src = gameHeadshotUrl(player.headshot_url);
    img.onload = () => headshot.querySelector('.initials')?.remove();
    img.onerror = () => {
      if (img.getAttribute('src') === player.headshot_url) {
        img.remove();
      } else {
        img.src = player.headshot_url;
      }
    };
    headshot.appendChild(img);
  }
  const info = document.createElement('div');
  info.className = 'player-info';
  const yrs = formatYears(player.debut_year, player.final_year);
  const position = player.primary_pos ? `<div class="years">${escapeHtml(player.primary_pos)}</div>` : '';
  const seedBadge = isSeed ? ` <span class="seed-badge">${SPORT_START_LABELS[CURRENT_SPORT] || 'Leadoff'}</span>` : '';
  info.innerHTML = `
    <h3 class="name ${nameFitClass(player.name)}">${escapeHtml(player.name)}${seedBadge}</h3>
    <div class="years">${escapeHtml(yrs)}</div>
    ${position}`;
  fitPlayerName(info.querySelector('.name'));

  const identity = document.createElement('div');
  identity.className = 'player-identity';
  identity.append(headshot, info);
  if (!showTeams) {
    playerCard.appendChild(identity);
    return playerCard;
  }

  const teams = playerTeamRows(player);
  const splitAt = Math.ceil(teams.length / 2);
  const makeTeamColumn = (rows, side) => {
    const column = document.createElement('ul');
    column.className = `card-team-column ${side}`;
    column.innerHTML = rows.map((team) => `<li>${escapeHtml(team)}</li>`).join('');
    return column;
  };
  playerCard.append(
    makeTeamColumn(teams.slice(0, splitAt), 'left'),
    identity,
    makeTeamColumn(teams.slice(splitAt), 'right'),
  );
  return playerCard;
}

function makeConnectionBar(sharedSeasons, allStrikes, showStrikes, linkMeta) {
  const bar = document.createElement('div');
  bar.className = 'connection-bar';
  const seasons = document.createElement('div');
  seasons.className = 'connection-seasons';
  if (linkMeta?.type === 'powerup' && linkMeta?.powerup_label) {
    const badge = document.createElement('span');
    badge.className = `mode-tile-tag powerup-badge powerup-${powerupClass(linkMeta.powerup_key)}`;
    badge.textContent = linkMeta.powerup_label;
    seasons.appendChild(badge);
    if (linkMeta.qualification) {
      const qualification = document.createElement('span');
      qualification.className = 'season-pill';
      qualification.textContent = linkMeta.qualification;
      seasons.appendChild(qualification);
    }
    for (const franchise of linkMeta.shared_franchises || []) {
      const pill = document.createElement('span');
      pill.className = 'season-pill';
      pill.textContent = franchise.name;
      seasons.appendChild(pill);
    }
  }
  (sharedSeasons || []).forEach((s) => {
    const strikeRow = (allStrikes || []).find(
      (x) => x.team_id === s.team_id && x.season === s.season
    );
    const count = strikeRow ? strikeRow.count : 0;
    const burned = count >= 3;
    const pill = document.createElement('span');
    pill.className = 'season-pill' + (burned ? ' burned' : '');
    const franchiseOnlyPowerupLink = linkMeta?.type === 'powerup';
    if (showStrikes && !franchiseOnlyPowerupLink) {
      pill.innerHTML = `
        ${escapeHtml(s.team_name)} ${escapeHtml(seasonText(s))}
        <span class="x-marks">
          <span class="x-mark ${count >= 1 ? 's' + Math.min(count, 3) : ''}"></span>
          <span class="x-mark ${count >= 2 ? 's' + Math.min(count, 3) : ''}"></span>
          <span class="x-mark ${count >= 3 ? 's3' : ''}"></span>
        </span>`;
    } else {
      pill.innerHTML = `${escapeHtml(s.team_name)}${franchiseOnlyPowerupLink ? '' : ` ${escapeHtml(seasonText(s))}`}`;
    }
    seasons.appendChild(pill);
  });
  bar.appendChild(seasons);
  return bar;
}

function renderLineup(chain) {
  els.lineup.innerHTML = chain
    .map((p, i) => `<li class="${i === chain.length - 1 ? 'last' : ''}"><span class="lineup-number">${i + 1}</span><span class="lineup-name">${escapeHtml(p.name)}</span></li>`)
    .join('');
}

function renderOut(strikes) {
  if (usesBaseballCards()) {
    renderBaseballStrikeTracker(strikes);
    return;
  }
  const burned = strikes.filter((s) => s.count >= 3);
  if (burned.length === 0) {
    els.outEmpty.hidden = false;
    els.outList.innerHTML = '';
  } else {
    els.outEmpty.hidden = true;
    els.outList.innerHTML = burned.map((s) => {
      const count = Math.min(Number(s.count || 3), 3);
      return `<li class="season-pill burned out-pill">
        <span>${escapeHtml(s.team_name)} ${escapeHtml(seasonText(s))}</span>
        <span class="x-marks">
          <span class="x-mark ${count >= 1 ? 's3' : ''}"></span>
          <span class="x-mark ${count >= 2 ? 's3' : ''}"></span>
          <span class="x-mark ${count >= 3 ? 's3' : ''}"></span>
        </span>
      </li>`;
    }).join('');
  }
}

function sizeBaseballStrikeTracker(tracker) {
  if (!tracker.getClientRects().length) return;
  const desktop = window.matchMedia('(min-width: 901px)').matches;
  const style = getComputedStyle(tracker);
  const available = parseFloat(style.minHeight) - 2 * parseFloat(style.rowGap);
  const groups = [...tracker.querySelectorAll('.bb-strike-group')].map(section => {
    const paper = section.querySelector('.bb-strike-paper');
    const list = paper.firstElementChild;
    const header = section.querySelector('h3').offsetHeight + section.offsetHeight - section.clientHeight;
    return {section, paper, list, header, open: !paper.hidden, scroll: paper.scrollTop};
  });
  if (!desktop) {
    for (const group of groups) {
      group.section.removeAttribute('data-dense');
      const cap = parseFloat(getComputedStyle(group.paper).maxHeight);
      if (group.open && group.list.childElementCount > 1 && group.list.offsetHeight > cap) group.section.setAttribute('data-dense', '');
      if (group.open && group.paper.scrollTop !== group.scroll) group.paper.scrollTop = group.scroll;
    }
    return;
  }
  const measure = (group, dense) => ({
    want: group.header + group.list.offsetHeight + 1,
    minimum: group.header + (group.open ? Math.max(8, ...[...group.list.children]
      .slice(0, dense ? 2 : 1).map(item => item.offsetHeight)) + 1 : 0),
  });
  for (const group of groups) group.section.removeAttribute('data-dense');
  const single = groups.map(group => measure(group, false));
  let layout = single;
  let mask = 0;
  if (single.reduce((sum, row) => sum + Math.max(row.minimum, row.want), 0) > available) {
    for (const group of groups) group.section.toggleAttribute('data-dense', group.open && group.list.childElementCount > 1);
    const double = groups.map(group => measure(group, true));
    let best = Infinity;
    // Borrow unused rows first; compact the fewest sections that can avoid scroll.
    for (let choice = 1; choice < 8; choice += 1) {
      if (groups.some((group, index) => (choice & (1 << index)) && (!group.open || group.list.childElementCount < 2))) continue;
      const rows = single.map((row, index) => choice & (1 << index) ? double[index] : row);
      const total = rows.reduce((sum, row) => sum + Math.max(row.want, row.minimum), 0);
      if (total > available) continue;
      const score = groups.filter((_, index) => choice & (1 << index)).length * 10 +
        (choice & 1 ? 4 : 0) + (choice & 2 ? 2 : 0) + (choice & 4 ? 1 : 0);
      if (score < best) { best = score; mask = choice; layout = rows; }
    }
    if (best === Infinity) {
      layout = double;
      mask = groups.reduce((bits, group, index) => bits | (group.open && group.list.childElementCount > 1 ? 1 << index : 0), 0);
    }
  }
  groups.forEach((group, index) => {
    group.section.toggleAttribute('data-dense', Boolean(mask & (1 << index)));
    group.height = layout[index].minimum;
    group.want = layout[index].want;
  });
  const open = groups.filter(group => group.open);
  let free = Math.max(0, available - groups.reduce((sum, group) => sum + group.height, 0));
  // Satisfy visible rows in order: strikeouts, two strikes, then one strike.
  for (const group of open) {
    const extra = group === groups[0] ? Math.max(0, group.want - group.height)
      : Math.min(free, Math.max(0, group.want - group.height));
    group.height += extra;
    free = Math.max(0, free - extra);
  }
  // Share spare paper evenly without taking space from a longer list.
  if (open.length && free > 0) {
    const target = (open.reduce((sum, group) => sum + group.height, 0) + free) / open.length;
    const deficit = open.reduce((sum, group) => sum + Math.max(0, target - group.height), 0);
    if (deficit) for (const group of open) group.height += free * Math.max(0, target - group.height) / deficit;
  }
  const rows = groups.map(group => group.open ? `${group.height.toFixed(2)}px` : 'max-content').join(' ');
  if (tracker.style.getPropertyValue('--bb-strike-rows') !== rows) tracker.style.setProperty('--bb-strike-rows', rows);
  tracker.toggleAttribute('data-long-sheet', groups.reduce((sum, group) => sum + group.height, 0) > available + 2);
  for (const group of groups) if (group.open && group.paper.scrollTop !== group.scroll) group.paper.scrollTop = group.scroll;
}

function toggleBaseballStrikeGroup(button, open) {
  button.setAttribute('aria-expanded', String(open));
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}

function setupBaseballStrikeTracker(tracker) {
  tracker.dataset.ready = 'true';
  tracker.addEventListener('click', event => {
    const button = event.target.closest('.bb-strike-toggle');
    if (!button) return;
    toggleBaseballStrikeGroup(button, button.getAttribute('aria-expanded') !== 'true');
    sizeBaseballStrikeTracker(tracker);
  });
  const observer = new ResizeObserver(() => sizeBaseballStrikeTracker(tracker));
  observer.observe(tracker);
  for (const element of tracker.querySelectorAll('h3, .bb-strike-list')) observer.observe(element);
}

function renderBaseballStrikeTracker(strikes) {
  const tracker = document.getElementById('bb-strike-tracker');
  if (!tracker) return;
  if (!tracker.dataset.ready) setupBaseballStrikeTracker(tracker);
  const id = game?.game_id || '';
  const sameGame = tracker.dataset.game === id;
  tracker.dataset.game = id;
  const levels = new Map([[3, new Map()], [2, new Map()], [1, new Map()]]);
  for (const row of strikes || []) {
    const teams = levels.get(Math.min(3, Number(row.count)));
    const year = Number(row.season);
    if (!teams || !Number.isInteger(year)) continue;
    const key = baseballTeamKey(row.team_id, row.team_name);
    const team = teams.get(key) || {...mlbTeamMark(row.team_id, row.team_name), years: new Set()};
    team.years.add(year);
    teams.set(key, team);
  }
  for (const section of tracker.querySelectorAll('.bb-strike-group')) {
    const teams = [...levels.get(Number(section.dataset.strike)).values()]
      .sort((a, b) => a.label.localeCompare(b.label));
    const list = section.querySelector('.bb-strike-list');
    const paper = list.parentElement;
    const count = teams.reduce((sum, team) => sum + team.years.size, 0);
    section.querySelector('[data-strike-total]').textContent = count;
    list.hidden = !count;
    if (!sameGame) {
      toggleBaseballStrikeGroup(section.querySelector('.bb-strike-toggle'), true);
      paper.scrollTop = 0;
    }
    const rows = teams.map(team => `<li><span class="bb-strike-team">${team.logo}<b>${escapeHtml(team.label)}</b></span>
      <span class="bb-strike-years" title="${[...team.years].sort((a, b) => a - b).join(', ')}">${baseballYearRuns(team.years, true).map((year, index, runs) =>
        `<span class="bb-strike-year-run">${escapeHtml(year)}${index < runs.length - 1 ? ',' : ''}</span>`).join(' ')}</span></li>`).join('');
    if (list.dataset.rows !== rows) {
      const scroll = paper.scrollTop;
      list.innerHTML = rows;
      list.dataset.rows = rows;
      paper.scrollTop = sameGame ? scroll : 0;
    }
    if (count && section.dataset.strike !== '3') paper.tabIndex = 0;
    else paper.removeAttribute('tabindex');
  }
  sizeBaseballStrikeTracker(tracker);
}

function renderMoveFeedback(m, g) {
  if (!m) return '';
  if (m.outcome === 'timeout') return '<span class="bad">Time Expired.</span>';
  if (m.outcome === 'powerup_activated') {
    return `<span class="ok powerup-feedback-line powerup-${powerupClass(m.powerup_key)}">${escapeHtml(powerupActivationText(m))}</span>`;
  }

  const name = m.display_name
    ? `${escapeHtml(m.display_name)}${m.disambiguation ? ` <span class="muted-inline">(${escapeHtml(m.disambiguation)})</span>` : ''}`
    : '';
  const ambig = m.ambiguous_count > 1
    ? ` <span class="muted-inline">(Auto-Picked from ${m.ambiguous_count} Matches. Try the Dropdown to be Specific.)</span>`
    : '';
  const outTerm = ({ baseball: 'STRUCK OUT', basketball: 'FOULED OUT', hockey: 'GAME MISCONDUCT', football: 'PUNTED' })[CURRENT_SPORT] || 'OUT';
  const moveKey = feedbackMoveKey(m, g);
  const seasonPills = (items, { franchiseOnly = false } = {}) => {
    const allItems = items || [];
    const visible = allItems.slice(0, 4);
    const hiddenItems = allItems.slice(visible.length);
    const hidden = hiddenItems.length;
    const expanded = moveKey && feedbackExpandedKey === moveKey;
    const pillHtml = (s, extraClass = '') =>
      `<span class="season-pill feedback-season-pill${extraClass}">${escapeHtml(s.team_name)}${franchiseOnly ? '' : ` ${escapeHtml(seasonText(s))}`}</span>`;
    return visible.map((s) =>
      pillHtml(s)
    ).join(' ') + (hidden ? ` <button class="season-pill feedback-season-pill feedback-more-button" type="button" data-feedback-more aria-expanded="${expanded ? 'true' : 'false'}">${expanded ? 'Hide' : `+${hidden} More`}</button>` : '') +
      (expanded && hidden ? `<span class="feedback-season-extra-row">${hiddenItems.map((s) => pillHtml(s, ' extra')).join(' ')}</span>` : '');
  };

  switch (m.outcome) {
    case 'valid': {
      const noticePowerupKey = m.activated_powerup_key || (m.move_via_powerup ? m.powerup_key : '');
      const noticePowerupLabel = m.activated_powerup_label || (m.move_via_powerup ? m.powerup_label : '');
      const activatedNotice = noticePowerupLabel
        ? `<span class="ok powerup-feedback-line powerup-${powerupClass(noticePowerupKey)}">${escapeHtml(noticePowerupLabel)} Powerup Played.</span><br>`
        : '';
      const newOut = m.shared_seasons
        .filter((s) => {
          const row = g.strikes.find((x) => x.team_id === s.team_id && x.season === s.season);
          return row && row.count >= 3;
        })
        .map((s) => `${s.team_name} ${seasonText(s)}`).join(', ');
      const lead = m.move_via_powerup
        ? `${name}${ambig}. ${escapeHtml(m.powerup_qualification || 'Powerup Link')}`
        : `${name}${ambig}. TeamMates on:`;
      const linkPills = m.move_via_powerup
        ? seasonPills(m.shared_franchises?.map((franchise) => ({ team_name: franchise.name })) || m.shared_seasons, { franchiseOnly: true })
        : seasonPills(m.shared_seasons);
      const winNote = m.win_condition_hit
        ? `<br><span class="ok">${escapeHtml(m.win_condition_label)}: ${m.win_condition_progress}/${m.win_condition_target}${Number(m.win_condition_value || 0) > 0 ? ` (+${Number(m.win_condition_value || 0)}x)` : ''}</span>`
        : '';
      const powerupWinBlock = m.win_condition_blocked_by_powerup
        ? `<br><span class="muted">${escapeHtml(m.win_condition_label || 'Win condition')} did not advance: Powerup plays do not count.</span>`
        : '';
      const winFinish = m.win_condition_completed
        ? `<br><span class="burn">${escapeHtml(m.win_condition_label)} Completed.</span>`
        : '';
      if (usesBaseballCards()) {
        return activatedNotice + baseballFeedbackLink(m, g, name) + ambig + winNote + powerupWinBlock + winFinish;
      }
      return activatedNotice +
        `<span class="ok feedback-link-line">${lead} <span class="feedback-season-list">${linkPills}</span></span>` +
        (newOut ? `<br><span class="burn">${outTerm} This Move: ${escapeHtml(newOut)}</span>` : '') +
        winNote +
        powerupWinBlock +
        winFinish;
    }
    case 'unknown_player':
      return '<span class="bad">Unknown Player.</span>';
    case 'already_used':
      return `<span class="bad">${name} Already Used in This Lineup.</span>`;
    case 'not_teammate': {
      if (usesBaseballCards()) return baseballRejectedPlay(m, g, 'Not TeamMates');
      const prev = g.chain[g.chain.length - 1].name;
      return `<span class="bad">${name}${ambig} Was Never a TeamMate of ${escapeHtml(prev)}.</span>`;
    }
    case 'blocked_by_burned': {
      if (usesBaseballCards()) return baseballRejectedPlay(m, g, 'Link Struck Out');
      const prev = g.chain[g.chain.length - 1].name;
      const linkLabel = s => `${s.team_name} ${seasonText(s)}`;
      const allShared = m.shared_seasons.map(linkLabel).join(', ');
      const out = m.burned_seasons.map(linkLabel).join(', ');
      const verb = m.burned_seasons.length === 1 ? 'is' : 'are';
      return `<span class="bad">${name}${ambig} and ${escapeHtml(prev)} Were Linked on ${escapeHtml(allShared)},<br>` +
        `but ${escapeHtml(out)} ${verb === 'is' ? 'Is' : 'Are'} Already ${outTerm}. Pick Someone Else.</span>`;
    }
    case 'powerup_not_eligible':
      return `<span class="bad">${name}${ambig} Does Not Qualify for ${escapeHtml(m.powerup_label || 'That Powerup')}. ${escapeHtml(gameCopyStyle(m.reason || ''))}</span>`;
    default:
      return '';
  }
}

function baseballFeedbackSeasons(rows) {
  const links = new Map();
  for (const {team_name, team_id, season} of rows || []) {
    const team = baseballDisplayTeam(team_name, team_id);
    if (!team || !Number.isInteger(Number(season)) || !season) continue;
    if (!links.has(team)) links.set(team, new Set());
    links.get(team).add(Number(season));
  }
  return [...links].map(([team, years]) => [team, baseballYearRuns(years)]);
}

function baseballRejectedPlay(move, state, heading) {
  const previous = state.chain?.at(-1)?.name;
  const players = [move.display_name, previous].filter(Boolean).map(escapeHtml).join(' &amp; ');
  const blocked = move.outcome === 'blocked_by_burned' ? baseballFeedbackSeasons(move.burned_seasons) : [];
  const notes = blocked.map(([team, years]) => `<li><mark>${escapeHtml(team)} ${escapeHtml(years.join(', '))}</mark></li>`).join('');
  const ambiguous = move.ambiguous_count > 1 ? `<small>Matched 1 of ${Number(move.ambiguous_count)} players.</small>` : '';
  return `<div class="bb-feedback-rejected"><strong>${heading}</strong><span>${players}</span>${notes ? `<ul>${notes}</ul>` : ''}${ambiguous}<span class="bb-feedback-retry">Pick a Different TeamMate.</span></div>`;
}

function baseballFeedbackLink(move, state, fallbackName) {
  const [current, previous] = (state.chain || []).slice(-2).reverse();
  if (!current || !previous) return `<span class="ok">${fallbackName}</span>`;
  return baseballReplay([current, previous], move);
}

function baseballReplay(pair, move) {
  const players = pair.map(player => {
    const initials = player.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('');
    const photo = player.headshot_url ? `<img alt="" ${gameHeadshotAttributes(player.headshot_url, escapeHtml)} width="36" height="36">` : '';
    return `<div class="bb-feedback-player"><span class="bb-feedback-photo" aria-hidden="true">${escapeHtml(initials)}${photo}</span><b>${escapeHtml(player.name)}</b></div>`;
  }).join('');
  const notes = move.move_via_powerup
    ? (move.shared_franchises || []).map(({name, franchise_id}) => `${escapeHtml(baseballDisplayTeam(name, franchise_id))} &middot; ${escapeHtml(move.powerup_qualification || 'Powerup Link')}`)
    : baseballFeedbackSeasons(move.shared_seasons).map(([team, years]) => `<span class="bb-replay-team">${escapeHtml(team)} TeamMates</span><span class="bb-replay-years">${years.map(year => `<span>${escapeHtml(year)}</span>`).join(', ')}</span>`);
  return `<div class="bb-feedback-score"><div class="bb-feedback-pair">${players}</div>${notes.length
    ? `<ul>${notes.map(note => `<li>${note}</li>`).join('')}</ul>` : ''}</div>`;
}

function feedbackMoveKey(m, g) {
  if (!m || m.outcome !== 'valid') return '';
  return [
    currentMode,
    g?.game_id || '',
    g?.chain?.length || 0,
    m.display_name || '',
    (m.shared_seasons || []).map((s) => `${s.team_id}:${s.season}`).join('|'),
  ].join('::');
}

function renderMoveFeedbackInto(target, move, state) {
  if (!target) return;
  const key = feedbackMoveKey(move, state);
  if (key !== feedbackRenderedKey) {
    feedbackExpandedKey = '';
    feedbackRenderedKey = key;
  }
  target.innerHTML = renderMoveFeedback(move, state);
  target.querySelectorAll('[data-feedback-more]').forEach((button) => {
    button.addEventListener('click', () => {
      feedbackExpandedKey = feedbackExpandedKey === key ? '' : key;
      renderMoveFeedbackInto(target, move, state);
    });
  });
}

async function frSubmit(e) {
  e.preventDefault();
  if (!frGame || frGame.finished) return;
  if (teamAcHighlight >= 0 && teamAcHighlight < teamAcItems.length) {
    els.frTeamInput.value = teamAcItems[teamAcHighlight].label || teamAcItems[teamAcHighlight];
  }
  const parsed = parseFrTeamSeasonInput(els.frTeamInput.value);
  const team = usesConsolidatedFrAnswerInput() ? parsed.team.trim() : els.frTeamInput.value.trim();
  const year = usesConsolidatedFrAnswerInput() ? parsed.year : frSeasonGuessValue();
  if (!team || !year) {
    const hint = usesConsolidatedFrAnswerInput() ? 'Enter a team and season, like Chicago Bears 2020.' : 'Enter both a team and year.';
    els.frFeedback.innerHTML = `<span class="bad">${escapeHtml(hint)}</span>`;
    return;
  }
  if (!frSplitSeasonIsValid()) {
    els.frFeedback.innerHTML = `<span class="bad">Enter the full starting year, like 2020.</span>`;
    return;
  }
  closeTeamAutocomplete({ keepValue: true });
  const next = await api(filmReviewPath('guess'), {
    game_id: frGame.game_id,
    team,
    year,
  });
  if (next.error) {
    els.frFeedback.innerHTML = `<span class="bad">${escapeHtml(next.error)}</span>`;
    return;
  }
  frGame = next;
  preloadFilmReviewHeadshots(frGame);
  els.frTeamInput.value = '';
  clearFrSeasonInputs();
  closeTeamAutocomplete();
  renderFrGame(false);
  if (frGame.finished) {
    showFrSummaryBanner();
    bootstrapProfile();
  } else {
    els.frTeamInput.focus();
  }
}

function renderFrGame(initialRender) {
  const s = frGame.stats;
  const terms = frTerms();
  if (frGame.puzzle_number) {
    const dateLabel = frGame.puzzle_date
      ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        .format(new Date(`${frGame.puzzle_date}T12:00:00`))
      : '';
    els.frTitle.textContent = `Film Review #${frGame.puzzle_number}${dateLabel ? ` · ${dateLabel}` : ''}`;
  } else {
    els.frTitle.textContent = 'Film Review';
  }
  els.frStats.innerHTML =
    `<span class="stat-hit">${s.hits}${terms.hitShort}</span> <span class="stat-sep">|</span> ` +
    `<span class="stat-foul">${s.fouls}${terms.foulShort}</span> <span class="stat-sep">|</span> ` +
    `<span class="stat-strike">${s.strikes}/${s.max_strikes}${terms.strikeShort}</span>`;

  if (frGame.pair_names[0] && frGame.pair_names[1]) {
    els.frPairNames.innerHTML =
      `${escapeHtml(frGame.pair_names[0])}` +
      `<span class="arrow">to</span>` +
      `${escapeHtml(frGame.pair_names[1])}`;
  } else {
    els.frPairNames.innerHTML = '';
  }

  const baseball = usesBaseballCards();
  els.frFeedback.innerHTML = baseball && frGame.last_guess?.outcome === 'hit' ? '' : renderFrFeedback(frGame.last_guess);
  renderFrLineupBoard();

  const stackCards = frGame.finished ? frGame.revealed_cards.slice() : frGame.revealed_cards.slice().reverse();
  const solvedLinks = frGame.solved_links || [];
  els.frCardStack.innerHTML = '';
  els.frCardStack.classList.toggle('bb-film-cards', baseball);
  const pairIndex = Math.min(frGame.pair_index, frGame.revealed_cards.length - 2);
  const activeCards = baseball ? frGame.revealed_cards.slice(Math.max(0, pairIndex), pairIndex + 2) : stackCards;
  renderBaseballFilmReplay(frGame.revealed_cards, solvedLinks, frGame.pair_index - 1);
  activeCards.forEach((player, i) => {
    const isSeed = baseball ? pairIndex === 0 && i === 0
      : frGame.finished ? i === 0 : i === stackCards.length - 1;
    const solved = baseball && frGame.finished && i === 1 ? solvedLinks[pairIndex] : null;
    const play = solved ? {links: Array.isArray(solved) ? solved : [solved], previous: activeCards[i - 1]} : null;
    const playerCard = makePlayerCard(player, isSeed, {showTeams: baseball && frGame.finished, play});
    if (!frGame.finished && !initialRender && i === 0 && stackCards.length > 2) {
      playerCard.classList.add('slide-in');
    }
    els.frCardStack.appendChild(playerCard);
    if (!baseball && i < activeCards.length - 1) {
      const solvedIndex = frGame.finished ? i : solvedLinks.length - 1 - i;
      const solved = solvedLinks[solvedIndex];
      if (solved) {
        const bar = makeConnectionBar(Array.isArray(solved) ? solved : [solved], [], false);
        if (!frGame.finished && !initialRender && i === 0 && stackCards.length > 2) {
          bar.classList.add('slide-in');
        }
        els.frCardStack.appendChild(bar);
      } else {
        const spacer = document.createElement('div');
        spacer.className = 'fr-link-spacer';
        els.frCardStack.appendChild(spacer);
      }
    }
  });

  els.frTeamInput.disabled = frGame.finished;
  configureFrSeasonInputs();
}

function renderBaseballFilmReplay(cards, links, index) {
  if (!els.bbFilmReplay) return;
  const link = links[index];
  const pair = index >= 0 ? cards.slice(index, index + 2) : [];
  const seasons = (Array.isArray(link) ? link : [link]).filter(Boolean);
  els.bbFilmReplay.hidden = pair.length !== 2 || !seasons.length;
  els.bbFilmReplayLink.innerHTML = els.bbFilmReplay.hidden ? '' : baseballReplay(pair, {shared_seasons: seasons});
}

function renderFrFeedback(g) {
  if (!g) return '';
  if (g.outcome === 'invalid') {
    const seasonCopy = usesSplitSeasonInput() ? 'the Full Starting Year, like 2020' : 'a 4-Digit Year';
    return `<span class="bad">Enter both a Team and ${seasonCopy}.</span>`;
  }
  if (g.outcome === 'hit') {
    const m = g.matched && g.matched[0];
    const detail = m ? ` (${escapeHtml(m.team_name)} ${escapeHtml(seasonText(m))})` : '';
    return `<span class="ok">${frTerms().hit}${escapeHtml(detail)}.</span>`;
  }
  if (g.outcome === 'foul') {
    return `<span class="burn">${frTerms().foul}. One of Team or Year is Right. Try Again.</span>`;
  }
  if (g.outcome === 'strike') {
    if (g.converted_from_foul) {
      return `<span class="bad">${frTerms().strike}. Another ${titleCase(frTerms().foul)} in the same Streak counts as a ${titleCase(frTerms().strike)}.</span>`;
    }
    return `<span class="bad">${frTerms().strike}. Neither Team nor Year is Right.</span>`;
  }
  return '';
}

function showFrSummaryBanner() {
  els.frTurnCard.hidden = true;
  els.frSummaryBanner.hidden = false;
  const hits = Number(frGame.stats?.hits || 0);
  const progress = hits > 0 ? Math.min(frGame.total_cards || 0, hits + 2) : 0;
  const total = frGame.total_cards || frGame.revealed_cards?.length || progress;
  const streakText = frGame.archive ? '' : ` Current streak: ${Number(frGame.current_streak || 0)}.`;
  if (frGame.won) {
    els.frSummaryText.textContent = 'Fully Scouted';
    els.frSummaryDetail.textContent = `${total}/${total} Lineup.${streakText}`;
  } else {
    els.frSummaryText.textContent = 'Benched';
    els.frSummaryDetail.textContent = `${progress}/${total} Lineup.${streakText}`;
    loadFrAnswers();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hideFrSummaryBanner() {
  els.frTurnCard.hidden = false;
  els.frSummaryBanner.hidden = true;
  els.frAnswerReveal.innerHTML = '';
}

async function loadFrAnswers() {
  if (!frGame?.game_id || frGame?.won) return;
  const hits = Number(frGame.stats?.hits || 0);
  const earnedCount = hits > 0 ? Math.min(frGame.total_cards || 0, hits + 2) : 0;
  const res = await api(filmReviewPath('reveal_answer'), { game_id: frGame.game_id });
  if (!res.full_cards || !res.canonical_links) return;
  if (res.full_cards && res.canonical_links) {
    frGame.revealed_cards = res.full_cards;
    frGame.revealed_count = res.full_cards.length;
    frGame.earned_count = earnedCount;
    frGame.solved_links = res.answers || res.canonical_links;
    preloadFilmReviewHeadshots(frGame);
    renderFrGame(true);
  }
  els.frAnswerReveal.innerHTML = '';
}

function formatYears(debut, final) {
  if (debut == null) return '';
  const displayDebut = Number(debut) || debut;
  if (final == null) return `${displayDebut}-`;
  const numericFinal = Number(final);
  const displayFinal = CROSS_YEAR_CAREER_SPORTS.has(CURRENT_SPORT) && Number.isFinite(numericFinal)
    ? numericFinal + 1
    : final;
  return String(displayDebut) === String(displayFinal) ? `${displayDebut}` : `${displayDebut}-${displayFinal}`;
}

function seasonText(item) {
  return item?.season_label || item?.season || '';
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function filmStatusText(status, isToday = false) {
  const normalized = String(status || 'unseen');
  if (isToday && normalized === 'unseen') return 'New';
  if (normalized === 'won') return 'Fully Scouted';
  if (normalized === 'lost') return 'Benched';
  if (normalized === 'in_progress') return 'In progress';
  return 'Unseen';
}

function applyToggles() {
  if (!(isOnlineMode() || currentMode === 'bp')) return;
  els.lineupSection.hidden = !els.toggleLineup.checked;
  els.outSection.hidden = !els.toggleOut.checked;
}

function rulesForMode() {
  return CURRENT_SPORT ? sportRulesHtml(CURRENT_SPORT, currentMode) : sharedRulesHtml();
}

function sportTermsForRules(sport = CURRENT_SPORT || 'baseball') {
  return ({
    baseball: { starter: 'Leadoff', out: 'Struck Out', hit: 'Hit', foul: 'Foul', strike: 'Strike', strikes: 'Strikes', partial: 'Foul' },
    basketball: { starter: 'Tipoff', out: 'Fouled Out', hit: 'Bucket', foul: 'Rim Out', strike: 'Foul', strikes: 'Fouls', partial: 'Rim Out' },
    football: { starter: 'Snapper', out: 'Punted', hit: 'Completion', foul: 'Tipped Pass', strike: 'Turnover', strikes: 'Turnovers', partial: 'Tipped Pass' },
    hockey: { starter: 'Faceoff', out: 'Game Misconduct', hit: 'Goal', foul: 'Icing', strike: 'Penalty', strikes: 'Penalties', partial: 'Icing' },
  })[sport] || sportTermsForRules('baseball');
}

function sportRulesHtml(sport = CURRENT_SPORT || 'baseball', mode = currentMode) {
  const terms = sportTermsForRules(sport);
  const allRules = {
    bp: {
      className: 'mode-manager',
      title: 'Manager Mode',
      body: [
        `Starting with the ${terms.starter} Player, Name TeamMates of the Top Player before the Clock Runs Out.`,
        `Each correct answer becomes the new Top Player. The same Team-Season Link used 3 times results in a ${terms.out} Team-Season.`,
        '<strong>Goal:</strong> Set Your Longest Lineup.',
        '<strong>Lose:</strong> Run Out of Time.',
      ],
    },
    fr: {
      className: 'mode-film',
      title: 'Film Review',
      body: [
        'Build Your Daily Lineup by Naming the Team and Season Two TeamMates Played Together.',
        `A correct Link is a ${terms.hit}. One correct field is a ${terms.partial}. Two ${terms.partial}s in a row count as a ${terms.strike}.`,
        '<strong>Goal:</strong> Complete Every TeamMate Link in the Lineup.',
        `<strong>Lose:</strong> Get 3 ${terms.strikes}.`,
      ],
    },
    mp: {
      className: 'mode-division',
      title: 'Division Rivalry',
      body: [
        'Two Players Take Turns Adding TeamMates to One Shared Lineup.',
        `Avoid ${terms.out} Team-Seasons. You cannot play a Player who only connects through a Team-Season that is already out.`,
        '<strong>Goal:</strong> Outlast Your Opponent.',
        '<strong>Win:</strong> Your Opponent Runs Out of Time.',
      ],
    },
    po: {
      className: 'mode-playoffs',
      title: 'Playoffs',
      body: [
        'Play a Head-to-Head Lineup with Powerups and a selected Win Condition.',
        'Each Player Gets 1 Use of Every Powerup. Powerups can Add Time, Pressure the Opponent, or Open Special Same-Franchise Links.',
        '<strong>Goal:</strong> Complete Your Win Condition First, or Outlast Your Opponent.',
        '<strong>Win:</strong> Your Opponent Runs Out of Time or You Finish Your Win Condition.',
      ],
    },
  };
  const activeRule = allRules[mode];
  if (activeRule) {
    return `<div class="rules-sheet">
      <section class="rules-section">
        <div class="rules-mode-grid rules-mode-grid-single">
          <article class="rules-mode-card ${escapeHtml(activeRule.className)}">
            <h4>${escapeHtml(activeRule.title)}</h4>
            ${activeRule.body.map((line) => `<p>${line}</p>`).join('')}
          </article>
        </div>
      </section>
    </div>`;
  }
  return `
    <div class="rules-sheet">
      <section class="rules-section">
        <h3>GameModes</h3>
        <div class="rules-mode-grid">
          <article class="rules-mode-card mode-manager">
            <h4>Manager Mode</h4>
            <p>Starting with the ${terms.starter} Player, name TeamMates of the Top Player until time runs out.</p>
            <p>The same Team-Season Link used 3 times in a Lineup results in a ${terms.out} Team-Season.</p>
            <p><strong>Goal:</strong> Set Your Longest Lineup.</p>
            <p><strong>Lose:</strong> Run Out of Time.</p>
          </article>
          <article class="rules-mode-card mode-film">
            <h4>Film Review</h4>
            <p>Build your daily Lineup by naming the team and season two TeamMates played together.</p>
            <p><strong>Goal:</strong> Complete Every TeamMate Link in the Lineup. Maintain Your Daily Streak or Try any You Missed in the Archives.</p>
            <p><strong>Lose:</strong> Get 3 ${terms.strikes}. Consecutive ${terms.foul}s Yield a ${terms.strike}.</p>
          </article>
          <article class="rules-mode-card mode-division">
            <h4>Division Rivalry</h4>
            <p>Head-to-head, back-and-forth naming TeamMates of the Top Player and avoiding ${terms.out} Team-Seasons.</p>
            <p><strong>Goal:</strong> Outlast Your Opponent.</p>
            <p><strong>Lose:</strong> Run Out of Eligible TeamMates to Name.</p>
          </article>
          <article class="rules-mode-card mode-playoffs">
            <h4>Playoffs</h4>
            <p>Division Rivalry with Powerups and Win Conditions.</p>
            <p><strong>Goal:</strong> Complete Your Win Condition Before Your Opponent, or Outlast Them.</p>
            <p><strong>Lose:</strong> Allow Your Opponent to Play Their Win Condition, or Run Out of Time.</p>
          </article>
        </div>
      </section>
    </div>`;
}

function sharedRulesHtml() {
  return `
    <div class="rules-sheet">
      <section class="rules-section">
        <h3>GameModes</h3>
        <div class="rules-mode-grid">
        <article class="rules-mode-card mode-manager">
          <h4>Manager Mode</h4>
          <p>Starting with the Leadoff Player, name TeamMates of the Top Player until time runs out.</p>
          <p>The same Team-Season Link used 3 times in a Lineup results in a Strike Out.</p>
          <p><strong>Goal:</strong> Set Your Longest Lineup.</p>
          <p><strong>Lose:</strong> Run Out of Time.</p>
        </article>
        <article class="rules-mode-card mode-film">
          <h4>Film Review</h4>
          <p>Build your daily Lineup by naming the team and season two TeamMates played together.</p>
          <p><strong>Goal:</strong> Complete Every TeamMate Link in the Lineup. Maintain Your Daily Streak or Try any You Missed in the Archives.</p>
          <p><strong>Lose:</strong> Get 3 Strikes. Consecutive Fouls Yield a Strike.</p>
        </article>
        <article class="rules-mode-card mode-division">
          <h4>Division Rivalry</h4>
          <p>Head-to-head, back-and-forth naming TeamMates of the Top Player and avoiding Struck Out Team-Seasons.</p>
          <p><strong>Goal:</strong> Outlast Your Opponent.</p>
          <p><strong>Lose:</strong> Run Out of Eligible TeamMates to Name.</p>
        </article>
        <article class="rules-mode-card mode-playoffs">
          <h4>Playoffs</h4>
          <p>Division Rivalry with Powerups and Win Conditions.</p>
          <p><strong>Goal:</strong> Complete Your Win Condition Before Your Opponent, or Outlast Them.</p>
          <p><strong>Lose:</strong> Allow Your Opponent to Play Their Win Condition, or Run Out of Time.</p>
        </article>
        </div>
      </section>

      <section class="rules-section rules-vocab-section">
        <h3>Vocabulary</h3>
        <div class="rules-vocab-list">
          <div class="rules-vocab-row core"><strong>Lineup</strong><span>The Player Chain. Ex: Anthony Rizzo -> Kris Bryant -> Javier Baez -> Aroldis Chapman. 2016 Cubs Struck Out.</span></div>
          <div class="rules-vocab-row core"><strong>TeamMate Link</strong><span>Two Players Connect if they Ever Played Together. Example: Rizzo and Bryant Link for Cubs 2015-2021.</span></div>
          <div class="rules-vocab-row core"><strong>Team-Season</strong><span>One Season for One Team. Example: 2016 Cubs or 2019-20 Lakers.</span></div>
          <div class="rules-vocab-row limits"><strong>Team Strikes</strong><span>When TeamMates are Linked, Team-Seasons get a Strike. 3 Strikes and TeamMates from that Team-Season can No Longer be Played.</span></div>
          <div class="rules-vocab-row limits"><strong>Blocked Guess</strong><span>If a Player Links to a TeamMate on a Struck Out Team, then they must Enter a New Eligible TeamMate.</span></div>
          <div class="rules-vocab-row playoffs"><strong>Powerup</strong><span>Only in Playoffs. Can get you Out of Tricky Links or Apply Pressure to your Opponent. Visit the Ref Button for Details.</span></div>
          <div class="rules-vocab-row playoffs"><strong>Win Condition</strong><span>Only in Playoffs. Name Enough Players that Qualify for your Win Condition Thresholds: Awards, Stats, or Teams. Visit the Ref Button for Details.</span></div>
        </div>
      </section>

      <section class="rules-section">
        <h3>Sport Terms</h3>
        <p class="rules-note">Rules use baseball terms first. Other sports use the same rules with different words.</p>
        <table class="rules-term-table">
          <thead><tr><th>Baseball</th><th>Basketball</th><th>Football</th><th>Hockey</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td>Leadoff</td><td>Tipoff</td><td>Snapper</td><td>Faceoff</td><td>The First Player in a Lineup.</td></tr>
            <tr><td>Struck Out</td><td>Fouled Out</td><td>Punted</td><td>Game Misconduct</td><td>The Same Team-Season used 3 Times. TeamMates from that Team-Season can no longer be used.</td></tr>
            <tr><td>Hit</td><td>Bucket</td><td>Completion</td><td>Goal</td><td>Correct Film Review Link.</td></tr>
            <tr><td>Foul</td><td>Rim Out</td><td>Tipped Pass</td><td>Icing</td><td>Correct Film Review Team OR Year. 2 in a Row is a Miss.</td></tr>
            <tr><td>Strike</td><td>Foul</td><td>Turnover</td><td>Penalty</td><td>Missed Film Review Link. 3 Misses and You are Benched.</td></tr>
          </tbody>
        </table>
      </section>
    </div>`;
}

async function loadFrArchive() {
  if (OFFLINE_PREVIEW) return;
  const guestId = profile?.guest_id || storedGuestId();
  if (!guestId) return;
  const res = await api(filmReviewPath('archive'), { guest_id: guestId });
  if (!res.days) return;
  const activeUnit = frGame?.unit || '';
  const days = (res.days || []).filter((day) => {
    if (CURRENT_SPORT !== 'football') return true;
    return (day.unit || '') === activeUnit;
  });
  els.frArchiveList.innerHTML = days.map((day) => {
    const state = escapeHtml(day.status);
    const date = escapeHtml(day.date);
    const label = day.is_today ? 'Today' : `#${day.number}`;
    const dateText = day.date
      ? new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
      : '';
    const action = day.is_today
      ? (day.status === 'unseen' ? 'daily' : (day.status === 'in_progress' ? 'continue' : 'review'))
      : (day.status === 'in_progress' ? 'continue' : (day.status === 'unseen' ? 'archive' : 'review'));
    const text = day.is_today
      ? (day.status === 'unseen' ? 'Play today' : (day.status === 'in_progress' ? 'Resume today' : 'Review today'))
      : (day.status === 'in_progress' ? 'Continue' : (day.status === 'unseen' ? 'Play' : 'Review'));
    const unitAttr = escapeHtml(day.unit || '');
    const retry = ['won', 'lost'].includes(day.status)
      ? `<button class="fr-archive-action" data-date="${date}" data-unit="${unitAttr}" data-action="retry">Retry</button>` : '';
    return `<div class="fr-archive-day ${state}">
      <span class="fr-archive-number">${label}</span>
      <span class="fr-archive-date">${escapeHtml(dateText)}</span>
      <span class="fr-archive-status">${filmStatusText(day.status, day.is_today)}</span>
      <button class="fr-archive-action" data-date="${date}" data-unit="${unitAttr}" data-game-id="${escapeHtml(day.game_id || '')}" data-action="${action}">${text}</button>
      ${retry}
    </div>`;
  }).join('');
  els.frArchiveList.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', async () => {
      els.frArchive.open = false;
      const action = button.dataset.action;
      if (action === 'daily') {
        await startFr(button.dataset.unit || activeUnit || null);
      } else if (action === 'archive' || action === 'retry') {
        await startFr(button.dataset.unit || activeUnit || null, { puzzle_date: button.dataset.date, archive: true });
      } else if (action === 'continue') {
        const result = await api(filmReviewPath('daily_game'), {
          guest_id: profile?.guest_id || storedGuestId(), game_id: button.dataset.gameId,
        });
        if (result.error) {
          alert('error: ' + result.error);
          return;
        }
        frGame = result;
        preloadFilmReviewHeadshots(frGame);
        frBoardCollapsed = true;
        hideFrSummaryBanner();
        renderFrGame(true);
      } else if (action === 'review') {
        const result = await api(filmReviewPath('daily_game'), {
          guest_id: profile?.guest_id || storedGuestId(), game_id: button.dataset.gameId,
        });
        if (result.error) {
          alert('error: ' + result.error);
          return;
        }
        frGame = result;
        preloadFilmReviewHeadshots(frGame);
        frBoardCollapsed = true;
        hideFrSummaryBanner();
        renderFrGame(true);
        showFrSummaryBanner();
      }
    });
  });
}

function frTeamPlaceholder() {
  if (els.bbFilmReplay && usesConsolidatedFrAnswerInput()) return 'e.g., Cubs 2016';
  if (usesConsolidatedFrAnswerInput()) {
    return ({
      baseball: 'Team + Year (e.g., Chicago Cubs 2016)',
      basketball: 'Team + Season (e.g., Chicago Bulls 2020-21)',
      hockey: 'Team + Season (e.g., Chicago Blackhawks 2020-21)',
      football: 'Team + Season (e.g., Chicago Bears 2020-21)',
    })[CURRENT_SPORT] || 'Team + Season';
  }
  return ({
    baseball: 'Team (e.g., Chicago Cubs)',
    basketball: 'Team (e.g., Chicago Bulls)',
    hockey: 'Team (e.g., Chicago Blackhawks)',
    football: 'Team (e.g., Chicago Bears)',
  })[CURRENT_SPORT] || 'Team';
}

function frTerms() {
  return ({
    baseball: { hit: 'HIT', foul: 'FOUL', strike: 'STRIKE', strikePlural: 'Strikes', hitShort: 'H', foulShort: 'F', strikeShort: 'K' },
    basketball: { hit: 'BUCKET', foul: 'RIM OUT', strike: 'TURNOVER', strikePlural: 'Turnovers', hitShort: 'B', foulShort: 'R', strikeShort: 'T' },
    hockey: { hit: 'GOAL', foul: 'ICING', strike: 'PENALTY', strikePlural: 'Penalties', hitShort: 'G', foulShort: 'I', strikeShort: 'P' },
    football: { hit: 'COMPLETION', foul: 'INCOMPLETION', strike: 'TURNOVER', strikePlural: 'Turnovers', hitShort: 'C', foulShort: 'I', strikeShort: 'T' },
  })[frGame?.sport || CURRENT_SPORT || 'baseball'];
}

function titleCase(value) {
  return String(value || '').toLowerCase().replace(/\b[a-z]/g, char => char.toUpperCase());
}

function frBoardRole(sport, unit, slot, index) {
  if (sport === 'hockey' && slot === 'D') return index < 8 ? 'LD' : 'RD';
  if (sport === 'football' && unit === 'offense') {
    return ({ 6: 'OT', 7: 'OG', 8: 'C', 9: 'OG', 10: 'OT' })[index] || slot;
  }
  if (sport === 'football' && unit === 'defense') {
    return ({ 0: 'EDGE', 1: 'DT', 2: 'DT', 3: 'EDGE', 4: 'OLB', 5: 'MIKE', 6: 'OLB' })[index] || slot;
  }
  return slot;
}

function frBoardPlacement(sport, unit, slot, index) {
  const role = frBoardRole(sport, unit, slot, index);
  const fallback = { x: 50, y: 50, zone: 'surface' };
  const layouts = {
    baseball: {
      0: { x: 84.5, y: 83.5, zone: 'sideline', label: 'DH' },
      1: { x: 72, y: 62, zone: 'surface' },
      2: { x: 50, y: 60, zone: 'surface' },
      3: { x: 61.5, y: 41, zone: 'surface' },
      4: { x: 28, y: 62, zone: 'surface' },
      5: { x: 38.5, y: 41, zone: 'surface' },
      6: { x: 25.5, y: 23, zone: 'surface' },
      7: { x: 50, y: 15.5, zone: 'surface' },
      8: { x: 74.5, y: 23, zone: 'surface' },
      9: { x: 50, y: 87, zone: 'surface' },
      10: { x: 15.5, y: 79.5, zone: 'sideline', label: 'RP' },
      11: { x: 15.5, y: 89.5, zone: 'sideline', label: 'CP' },
    },
    basketball: {
      0: { x: 59, y: 17, zone: 'surface', label: 'PG' },
      2: { x: 32, y: 49, zone: 'surface', label: 'SG' },
      4: { x: 87, y: 49, zone: 'surface', label: 'SF' },
      6: { x: 39, y: 78, zone: 'surface', label: 'PF' },
      8: { x: 79, y: 78, zone: 'surface', label: 'C' },
      1: { x: 9, y: 12.5, zone: 'sideline', label: 'PG' },
      3: { x: 9, y: 25, zone: 'sideline', label: 'SG' },
      5: { x: 9, y: 37.5, zone: 'sideline', label: 'SF' },
      7: { x: 9, y: 50, zone: 'sideline', label: 'PF' },
      9: { x: 9, y: 62.5, zone: 'sideline', label: 'C' },
      10: { x: 9, y: 75, zone: 'sideline', label: 'BN' },
      11: { x: 9, y: 87.5, zone: 'sideline', label: 'BN' },
    },
    hockey: {
      0: { x: 27.5, y: 48, zone: 'surface', label: 'LW' },
      2: { x: 58.5, y: 63, zone: 'surface', label: 'C' },
      4: { x: 89.5, y: 48, zone: 'surface', label: 'RW' },
      6: { x: 44, y: 28, zone: 'surface', label: 'LD' },
      8: { x: 73, y: 28, zone: 'surface', label: 'RD' },
      10: { x: 58.5, y: 86, zone: 'surface', label: 'G' },
      1: { x: 9, y: 15, zone: 'sideline', label: 'LW' },
      3: { x: 9, y: 32.5, zone: 'sideline', label: 'C' },
      5: { x: 9, y: 51, zone: 'sideline', label: 'RW' },
      7: { x: 9, y: 67.5, zone: 'sideline', label: 'D' },
      9: { x: 9, y: 85, zone: 'sideline', label: 'D' },
    },
    football: unit === 'defense'
      ? {
          0: { x: 26, y: 17, zone: 'surface', label: 'EDGE' },
          1: { x: 42, y: 17, zone: 'surface', label: 'DT' },
          2: { x: 58, y: 17, zone: 'surface', label: 'DT' },
          3: { x: 74, y: 17, zone: 'surface', label: 'EDGE' },
          4: { x: 34, y: 38, zone: 'surface', label: 'OLB' },
          5: { x: 50, y: 39, zone: 'surface', label: 'MIKE' },
          6: { x: 66, y: 38, zone: 'surface', label: 'OLB' },
          7: { x: 13, y: 29, zone: 'surface', label: 'CB' },
          8: { x: 87, y: 29, zone: 'surface', label: 'CB' },
          9: { x: 26, y: 58, zone: 'surface', label: 'S' },
          10: { x: 74, y: 58, zone: 'surface', label: 'S' },
          11: { x: 50, y: 72, zone: 'surface', label: 'P' },
        }
      : {
          0: { x: 50, y: 31, zone: 'surface', label: 'QB' },
          1: { x: 50, y: 14, zone: 'surface', label: 'RB' },
          2: { x: 10, y: 36, zone: 'surface', label: 'WR' },
          3: { x: 28, y: 32, zone: 'surface', label: 'SLOT' },
          4: { x: 90, y: 36, zone: 'surface', label: 'WR' },
          5: { x: 72, y: 32, zone: 'surface', label: 'TE' },
          6: { x: 24, y: 50, zone: 'surface', label: 'OT' },
          7: { x: 37, y: 50, zone: 'surface', label: 'OG' },
          8: { x: 50, y: 49, zone: 'surface', label: 'C' },
          9: { x: 63, y: 50, zone: 'surface', label: 'OG' },
          10: { x: 76, y: 50, zone: 'surface', label: 'OT' },
          11: { x: 50, y: 72, zone: 'surface', label: 'K' },
        },
  };
  const placement = layouts[sport]?.[index] || fallback;
  return { ...placement, role: placement.label || role };
}

function frSurfaceLabel(sport, unit) {
  if (sport === 'baseball') return 'Baseball Diamond';
  if (sport === 'basketball') return 'Half Court';
  if (sport === 'hockey') return 'Half Rink';
  if (sport === 'football') return unit === 'defense' ? 'Defensive Half Field' : 'Offensive Half Field';
  return 'Lineup Board';
}

function frSurfaceArt(sport) {
  if (sport === 'baseball') {
    return `
      <svg class="fr-baseball-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path class="fr-baseball-outfield" d="M 5 25 Q 50 -10 95 25" />
        <path class="fr-baseball-foul" d="M 5 25 L 50 86 L 95 25" />
        <rect class="fr-baseball-bullpen" x="8" y="71" width="15" height="24" rx="2" />
        <rect class="fr-baseball-dugout" x="77" y="72" width="15" height="22" rx="2" />
        <path class="fr-baseball-diamond" d="M 50 38 L 72 59 L 50 86 L 28 59 Z" />
        <rect class="fr-baseball-base" x="47" y="35" width="6" height="6" rx="1" transform="rotate(45 50 38)" />
        <rect class="fr-baseball-base" x="25" y="56" width="6" height="6" rx="1" transform="rotate(45 28 59)" />
        <rect class="fr-baseball-base" x="69" y="56" width="6" height="6" rx="1" transform="rotate(45 72 59)" />
        <path class="fr-baseball-home" d="M 44.5 83 L 55.5 83 L 55.5 89 L 50 94 L 44.5 89 Z" />
        <ellipse class="fr-baseball-mound" cx="50" cy="57" rx="7" ry="4.5" />
        <path class="fr-baseball-rubber" d="M 47 57 H 53" />
      </svg>`;
  }
  if (sport === 'basketball') {
    return `
      <svg class="fr-basketball-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <rect class="fr-basketball-bench" x="2" y="4" width="14" height="92" rx="2" />
        <rect class="fr-basketball-court" x="19" y="4" width="79" height="92" rx="1" />
        <path class="fr-basketball-three" d="M 27 96 L 27 82 Q 27 30 58.5 30 Q 90 30 90 82 L 90 96" />
        <rect class="fr-basketball-paint" x="47" y="51" width="23" height="45" />
        <path class="fr-basketball-ft-solid" d="M 47 51 Q 58.5 38 70 51" />
        <path class="fr-basketball-ft-dash" d="M 47 51 Q 58.5 66 70 51" />
        <circle class="fr-basketball-rim" cx="58.5" cy="83" r="2" />
        <path class="fr-basketball-backboard" d="M 50.5 87 H 66.5" />
      </svg>`;
  }
  if (sport === 'hockey') {
    return `
      <svg class="fr-hockey-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <rect class="fr-hockey-bench" x="2" y="3" width="14" height="94" rx="2" />
        <path class="fr-hockey-rink" d="M 19 3 H 98 V 78 Q 98 96 80 96 H 37 Q 19 96 19 78 Z" />
        <path class="fr-hockey-center" d="M 19 3 H 98" />
        <path class="fr-hockey-icing" d="M 19 78 H 98" />
        <path class="fr-hockey-blue" d="M 19 17 H 98" />
        <ellipse class="fr-hockey-dot" cx="39" cy="10" rx="1.35" ry="2" />
        <ellipse class="fr-hockey-dot" cx="78" cy="10" rx="1.35" ry="2" />
        <ellipse class="fr-hockey-faceoff" cx="39" cy="54" rx="8.2" ry="12" />
        <ellipse class="fr-hockey-faceoff" cx="78" cy="54" rx="8.2" ry="12" />
        <ellipse class="fr-hockey-dot" cx="39" cy="54" rx="1.45" ry="2.15" />
        <ellipse class="fr-hockey-dot" cx="78" cy="54" rx="1.45" ry="2.15" />
        <path class="fr-hockey-crease" d="M 50 78 Q 58.5 66 67 78" />
      </svg>`;
  }
  if (sport === 'football') {
    return `
      <svg class="fr-football-svg" viewBox="0 0 100 58" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <rect class="fr-football-field" x="2" y="2" width="96" height="54" rx="1.5" />
        <rect class="fr-football-endzone" x="2" y="44" width="96" height="12" />
        <path class="fr-football-yard" d="M 2 8 H 98 M 2 20 H 98 M 2 32 H 98 M 2 44 H 98" />
        <path class="fr-football-sideline-hashes" d="M 2 5 H 7 M 93 5 H 98 M 2 11 H 7 M 93 11 H 98 M 2 17 H 7 M 93 17 H 98 M 2 23 H 7 M 93 23 H 98 M 2 29 H 7 M 93 29 H 98 M 2 35 H 7 M 93 35 H 98 M 2 41 H 7 M 93 41 H 98" />
        <path class="fr-football-goalpost" d="M 50 55 V 49 M 37 49 H 63 M 37 49 V 39 M 63 49 V 39" />
      </svg>`;
  }
  return '';
}

function renderFrLineupBoard() {
  const slots = frGame?.slots || [];
  if (!slots.length) {
    els.frLineupBoard.innerHTML = '';
    return;
  }
  const sport = frGame.sport || CURRENT_SPORT || 'baseball';
  const unit = frGame.unit || 'full';
  const filledCount = frGame.finished ? slots.length : Math.max(1, (frGame.revealed_count || 0) - 1);
  const revealed = (frGame.revealed_cards || []).slice(0, filledCount);
  const earnedCount = frGame.finished
    ? (frGame.won ? slots.length : Math.min(slots.length, frGame.earned_count || ((frGame.stats?.hits || 0) + 2)))
    : 0;
  const collapsed = frBoardCollapsed ?? true;
  els.frLineupBoard.className = `fr-lineup-board sport-${sport} unit-${unit} ${collapsed ? 'collapsed' : ''}`;
  const surfaceLabel = frSurfaceLabel(sport, unit);
  els.frLineupBoard.innerHTML = `
    <button type="button" class="fr-board-toggle" aria-expanded="${collapsed ? 'false' : 'true'}">
      <span>${surfaceLabel}</span>
      <span>${collapsed ? 'Show' : 'Hide'}</span>
    </button>
    <div class="fr-board-surface" aria-label="${escapeHtml(surfaceLabel)}" ${collapsed ? 'hidden' : ''}>
      ${frSurfaceArt(sport)}
      <div class="fr-surface-lines" aria-hidden="true"></div>
      <div class="fr-board-section fr-board-section-surface" aria-hidden="true"></div>
      <div class="fr-board-section fr-board-section-sideline" aria-hidden="true"></div>
      ${slots.map((slot, index) => {
        const player = revealed[index];
        const placement = frBoardPlacement(sport, unit, slot, index);
        const role = placement.role;
        const resultClass = frGame.finished && player ? (index < earnedCount ? 'earned' : 'missed') : '';
        const style = `--slot-x:${placement.x}%; --slot-y:${placement.y}%;`;
        return `<div class="fr-board-slot zone-${escapeHtml(placement.zone)} slot-${slot.toLowerCase()} slot-index-${index} ${player ? 'filled' : ''} ${resultClass}" style="${style}">
          ${player?.headshot_url ? `<img class="fr-board-headshot" ${gameHeadshotAttributes(player.headshot_url, escapeHtml)} alt="" loading="eager" decoding="async" fetchpriority="high">` : ''}
          <span class="fr-board-role">${escapeHtml(role)}</span>
          <span class="fr-board-player">${player ? escapeHtml(player.name) : ''}</span>
        </div>`;
      }).join('')}
    </div>`;
  els.frTeamInput.placeholder = frTeamPlaceholder();
  els.frLineupBoard.querySelector('.fr-board-toggle')?.addEventListener('click', () => {
    frBoardCollapsed = !collapsed;
    renderFrLineupBoard();
  });
}

const PLAYOFF_LINK_RULE = 'After activating a player-naming Powerup, you can still play a normal teammate for the usual strikes. Or play a qualified non-teammate from a shared franchise: no strike or Win Condition progress.';

function renderPowerupReferenceHtml() {
  if (isCrossSport() && game?.powerups?.your_powerups) {
    const rows = game.powerups.your_powerups;
    return `
      <p class="muted">Each player gets one use of every Powerup. ${PLAYOFF_LINK_RULE}</p>
      <div class="reference-key">
        ${rows.map((powerup) => `
          <div class="reference-row powerup-${powerupClass(powerup.key)}">
            <div class="reference-chip powerup-chip powerup-chip-static powerup-${powerupClass(powerup.key)}">
              ${powerupIconHtml(powerup.key)}
              <span class="powerup-label">${escapeHtml(powerup.label || powerup.key)}</span>
            </div>
            <div class="reference-copy">
              <div class="muted small">${escapeHtml(gameCopyStyle(powerup.description || ''))}</div>
            </div>
          </div>
        `).join('')}
      </div>`;
  }
  const names = {
    bubblegum: 'Bubblegum',
    pine_tar: 'Pine Tar',
    bat_donut: 'Bat Donut',
    sunglasses: 'Sunglasses',
    backup_mitt: 'Backup Mitt',
    abs: 'ABS',
    quick_pitch: 'Quick Pitch',
  };
  const baseballRows = [
    ['bubblegum', 'Name a Player with a 40+ home run season. +5 seconds.'],
    ['pine_tar', 'Name a Player with a 200+ strikeout season. +5 seconds.'],
    ['bat_donut', 'Name a Silver Slugger. +5 seconds.'],
    ['sunglasses', 'Name an All-Star. +5 seconds.'],
    ['backup_mitt', 'Name a Gold-Glover. +5 seconds.'],
    ['abs', '+15 seconds.'],
    ['quick_pitch', 'Your opponent only has 10 seconds on their next turn.'],
  ];
  const sportRows = {
    basketball: [['heat_check', 'Name a Player with a 2,000+ point season. +5 seconds.'], ['sixth_man', 'Name a Player with 7,000+ career assists. +5 seconds.'], ['switch', 'Name a Player who played the same position. +5 seconds.'], ['mvp_badge', 'Name an MVP winner. +5 seconds.'], ['all_star_callup', 'Name an All-Star. +5 seconds.'], ['timeout', '+15 seconds.'], ['full_court_press', 'Your opponent only has 10 seconds on their next turn.']],
    football: [['trick_play', 'Name a Player with a 20+ rushing or receiving touchdown season. +5 seconds.'], ['iron_man', 'Name a Player with 100 career games played. +5 seconds.'], ['package_change', 'Name a Player who played the same position. +5 seconds.'], ['mvp_badge', 'Name an MVP winner. +5 seconds.'], ['pro_bowl_callup', 'Name a Pro Bowler. +5 seconds.'], ['timeout', '+15 seconds.'], ['blitz', 'Your opponent only has 10 seconds on their next turn.']],
    hockey: [['breakaway', 'Name a Player with a 400+ goal career. +5 seconds.'], ['veteran_presence', 'Name a Player with 800+ career points. +5 seconds.'], ['line_change', 'Name a Player who played the same position. +5 seconds.'], ['hart_honor', 'Name a Hart Trophy winner. +5 seconds.'], ['all_star_callup', 'Name an All-Star. +5 seconds.'], ['timeout', '+15 seconds.'], ['forecheck', 'Your opponent only has 10 seconds on their next turn.']],
  };
  const sport = CURRENT_SPORT || referenceSport;
  const labelForPowerup = (key, sportKey = sport) => {
    const labels = { ...names, heat_check: 'Heat Check', sixth_man: 'Sixth Man', switch: 'Switch', mvp_badge: 'MVP Badge', timeout: 'Timeout', full_court_press: 'Full-Court Press', trick_play: 'Trick Play', iron_man: 'Iron Man', package_change: 'Package Change', blitz: 'Blitz', breakaway: 'Breakaway', veteran_presence: 'Veteran Presence', line_change: 'Line Change', hart_honor: 'Hart Honor', forecheck: 'Forecheck' };
    if (key === 'all_star_callup') return sportKey === 'basketball' ? 'Star Power' : sportKey === 'hockey' ? 'All-Star' : 'All-Star Call-Up';
    if (key === 'pro_bowl_callup') return 'Bowler';
    return labels[key] || key;
  };
  const rows = sportRows[sport] || baseballRows;
  const conditionRows = [
    ['Award Circles', 'Name Players with the listed award.'],
    ['Career Milestones', 'Name Players who met the career stat threshold.'],
    ['Peak Seasons', 'Name Players with a qualifying single-season feat.'],
    ['Roster Paths', 'Name career franchise Players or journeymen.'],
    ['Ring Chaser', 'Name Players that add to a combined championship total.'],
  ];
  const conditionTable = `<table class="reference-table">
    <thead><tr><th>Type</th><th>What You Need</th></tr></thead>
    <tbody>${conditionRows.map(([name, desc]) => `<tr><td class="reference-condition-name">${escapeHtml(name)}</td><td class="reference-condition-need">${escapeHtml(gameCopyStyle(desc))}</td></tr>`).join('')}</tbody>
  </table>`;
  const SPORT_CONDITION_ROWS = {
    baseball: [
      ['Sunset Kingdom', 'Name 4 Japanese players.'], ['Havana Heat', 'Name 4 Cuban players.'],
      ['Maple Corridor', 'Name 5 Canadian players.'], ['MVP Circle', 'Name 3 MVP winners.'],
      ['Young Buck', 'Name 3 Rookie of the Year winners.'], ['Gonna Be Golden', 'Name 3 Gold Glove winners.'],
      ['Secretariat', 'Name 1 Triple Crown winner.'], ['Hound-dog', 'Name 3 players who spent at least 10 seasons with one franchise only.'],
      ['Great Bambinos', 'Name 2 players with 500 career home runs.'], ['Ring Chaser', 'Name players with 20 combined World Series rings.'],
      ['Journeyman', 'Name 3 players who played for at least 7 teams.'],
    ],
    basketball: LOCAL_PLAYOFF_OPTIONS.basketball.map(([, label]) => label.split(': ')),
    football: LOCAL_PLAYOFF_OPTIONS.football.map(([, label]) => label.split(': ')),
    hockey: LOCAL_PLAYOFF_OPTIONS.hockey.map(([, label]) => label.split(': ')),
  };
  const sportConditionRows = (SPORT_CONDITION_ROWS[sport] || []).filter(([label]) => label !== 'Random');
  const sportConditionTable = `<table class="reference-table">
    <thead><tr><th>Win Condition</th><th>What You Need</th></tr></thead>
    <tbody>${sportConditionRows.map(([name, desc]) => `<tr><td class="reference-condition-name">${escapeHtml(name)}</td><td class="reference-condition-need">${escapeHtml(gameCopyStyle(desc || ''))}</td></tr>`).join('')}</tbody>
  </table>`;
  if (!CURRENT_SPORT) {
    const allSports = ['baseball', 'basketball', 'football', 'hockey'];
    return `<p class="muted">Each player gets one use of every Powerup. ${PLAYOFF_LINK_RULE}</p>
      <h3>Win Conditions</h3>${conditionTable}
      ${allSports.map((sportKey) => {
        const sportRowsForKey = sportRows[sportKey] || baseballRows;
        return `<h3>${escapeHtml(sportKey[0].toUpperCase() + sportKey.slice(1))} Powerups</h3><div class="reference-key">${sportRowsForKey.map(([key, desc]) => `
          <div class="reference-row powerup-${powerupClass(key)}">
            <div class="reference-chip powerup-chip powerup-chip-static powerup-${powerupClass(key)}">
              ${powerupIconHtml(key)}
              <span class="powerup-label">${escapeHtml(labelForPowerup(key, sportKey))}</span>
            </div>
            <div class="reference-copy">
              <div class="muted small">${escapeHtml(gameCopyStyle(desc))}</div>
            </div>
          </div>`).join('')}</div>`;
      }).join('')}`;
  }
  return `
    <p class="muted">Each player gets one use of every Powerup. ${PLAYOFF_LINK_RULE}</p>
    <h3>Win Conditions</h3>
    ${sportConditionTable}
    <h3>Powerups</h3>
    <div class="reference-key">
      ${rows.map(([key, desc]) => `
        <div class="reference-row powerup-${powerupClass(key)}">
          <div class="reference-chip powerup-chip powerup-chip-static powerup-${powerupClass(key)}">
            ${powerupIconHtml(key)}
            <span class="powerup-label">${escapeHtml(labelForPowerup(key, sport))}</span>
          </div>
          <div class="reference-copy">
            <div class="muted small">${escapeHtml(gameCopyStyle(desc))}</div>
          </div>
        </div>
      `).join('')}
    </div>`;
}

function openRules() {
  els.rulesTitle.textContent = 'How to Play';
  els.rulesText.innerHTML = rulesForMode();
  els.rulesModal.hidden = false;
}

function openReference() {
  els.rulesTitle.textContent = 'Playoffs Reference';
  els.rulesText.innerHTML = renderPowerupReferenceHtml();
  const selector = document.getElementById('reference-sport-select');
  if (selector) {
    selector.value = referenceSport;
    selector.addEventListener('change', () => { referenceSport = selector.value; openReference(); });
  }
  els.rulesModal.hidden = false;
}

function closeRules() {
  els.rulesModal.hidden = true;
}

document.querySelectorAll('.mode-tile').forEach((tile) => {
  tile.addEventListener('click', () => pickMode(tile.dataset.mode));
});

on(els.exitBtn, 'click', exitToHome);
on(els.friendChallengeAgainBtn, 'click', openFriendGameoverChallenge);

document.querySelectorAll('[data-back="home"]').forEach((btn) => {
  btn.addEventListener('click', goHome);
});

on(els.startBtn, 'click', startMpGame);
on(els.playoffRandomBtn, 'click', () => {
  els.playoffConditionSelect.value = 'random';
  if (isCrossSport()) {
    window.localStorage.setItem('tt_local_playoff_condition_' + CURRENT_SPORT, 'random');
  }
});
on(els.playoffConditionSelect, 'change', () => {
  if (isCrossSport()) {
    window.localStorage.setItem('tt_local_playoff_condition_' + CURRENT_SPORT, els.playoffConditionSelect.value);
  }
});
on(els.yourWinBox, 'click', () => {
  expandedWinBoxes.has('your') ? expandedWinBoxes.delete('your') : expandedWinBoxes.add('your');
  renderWinConditions();
});
on(els.oppWinBox, 'click', () => {
  expandedWinBoxes.has('opp') ? expandedWinBoxes.delete('opp') : expandedWinBoxes.add('opp');
  renderWinConditions();
});
on(els.cancelMatchBtn, 'click', cancelMatchmaking);
on(els.createCodeBtn, 'click', createChallengeCode);
on(els.joinCodeBtn, 'click', joinChallengeCode);
on(els.joinCodeInput, 'keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    joinChallengeCode();
  }
});

on(els.guessForm, 'submit', onGuessSubmit);
on(els.guessInput, 'input', onGuessInput);
on(els.guessInput, 'keydown', onGuessKeydown);

on(els.playAgainBtn, 'click', rematch);
on(els.requeueBtn, 'click', () => requeueForNewMatch('Searching for a New Opponent...', {
  avoidLastOpponent: true,
}));
on(els.homeFromBannerBtn, 'click', goHome);
on(els.toggleLineup, 'change', applyToggles);
on(els.toggleOut, 'change', applyToggles);

on(els.frGuessForm, 'submit', frSubmit);
on(els.frTeamInput, 'input', onTeamInput);
on(els.frTeamInput, 'keydown', onTeamKeydown);
on(els.frSeasonStartInput, 'input', onSeasonStartInput);
on(els.frSeasonStartInput, 'keydown', onSeasonKeydown);
on(els.frHomeBtn, 'click', goHome);
on(els.frOffenseBtn, 'click', () => startFr('offense'));
on(els.frDefenseBtn, 'click', () => startFr('defense'));

document.addEventListener('click', (e) => {
  if ((els.guessForm?.contains(e.target) || els.autocompleteList?.contains(e.target))) {
    return;
  }
  if ((els.frGuessForm?.contains(e.target) || els.frTeamAutocompleteList?.contains(e.target))) {
    return;
  }
  closeAutocomplete();
  closeTeamAutocomplete();
});

on(els.rulesBtn, 'click', openRules);
on(els.referenceBtn, 'click', openReference);
on(els.rulesClose, 'click', closeRules);
on(els.rulesBackdrop, 'click', closeRules);
on(els.profileSaveBtn, 'click', saveProfileName);
on(els.profileOpenBtn, 'click', openProfile);
on(els.profileSportSelect, 'change', renderProfile);
on(els.friendsOpenBtn, 'click', openFriends);
on(els.accountRegisterBtn, 'click', registerAccount);
on(els.accountLoginBtn, 'click', loginAccount);
on(els.accountResetBtn, 'click', resetPassword);
on(els.accountLogoutBtn, 'click', logoutAccount);
on(els.accountTrayAction, 'click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (profile?.authenticated) {
    logoutAccount();
    return;
  }
  const tray = document.getElementById('profile-card');
  if (tray) tray.open = true;
  els.accountUsernameInput?.focus();
});
on(els.deleteAccountBtn, 'click', deleteAccount);
on(els.friendRequestBtn, 'click', sendFriendRequest);
on(els.profileNameInput, 'keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    saveProfileName();
  }
});
on(els.accountPasswordInput, 'keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (els.accountUsernameInput?.value.trim()) {
      loginAccount();
    }
  }
});
on(els.deleteAccountPasswordInput, 'keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    deleteAccount();
  }
});
on(els.friendTargetInput, 'keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendFriendRequest();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && els.rulesModal && !els.rulesModal.hidden) closeRules();
});

window.addEventListener('resize', () => {
  if ((currentMode === 'mp' || currentMode === 'po') && game?.chain?.length) {
    placePlayoffsInfoPanels();
    renderCardStack(game.chain, game.strikes, true, false);
  }
});

const launchParams = new URLSearchParams(window.location.search);
const launchMode = document.body.dataset.launchMode || launchParams.get('mode');
const launchDate = document.body.dataset.launchDate || launchParams.get('date');
const launchArchive = (document.body.dataset.launchArchive || launchParams.get('archive')) === '1';
const launchGameId = document.body.dataset.launchGameId || launchParams.get('game_id');
const launchSource = document.body.dataset.launchSource || launchParams.get('source') || '';
const launchUnit = document.body.dataset.launchUnit || launchParams.get('unit') || '';
const launchScreen = document.body.dataset.launchScreen || '';
const launchChallengeFriend = launchParams.get('challenge_friend') || '';
let launchHandled = false;
showScreen('home');
renderProfile();
async function handleQueryLaunch() {
  if (launchHandled) return;
  if (launchScreen === 'friends') {
    launchHandled = true;
    window.history.replaceState({}, '', window.location.pathname);
    await openFriends();
    if (launchChallengeFriend) openFriendChallenge(launchChallengeFriend);
    return;
  }
  if (launchMode && ['bp', 'fr', 'mp', 'po'].includes(launchMode)) {
    launchHandled = true;
    if (['manager', 'film', 'division', 'playoffs'].includes(launchSource)) {
      launchReturnPath = '/' + launchSource;
    }
    window.history.replaceState({}, '', window.location.pathname);
    if ((launchMode === 'mp' || launchMode === 'po') && launchGameId) {
      currentMode = launchMode;
      try {
        const next = await api(onlineApiBase(launchMode) + '/game', {
          guest_id: profile?.guest_id || storedGuestId(),
          game_id: launchGameId,
        });
        if (next.error) throw new Error(next.error);
        await enterMatchedGame(next);
      } catch (err) {
        alert('Could not open match: ' + err.message);
        pickMode(launchMode);
      }
    } else if (launchMode === 'bp') {
      await startBp();
    } else if (launchMode === 'fr') {
      await startFr(launchUnit || null, launchDate ? { puzzle_date: launchDate, archive: launchArchive } : {});
    } else {
      pickMode(launchMode);
    }
  }
}

if (CURRENT_SPORT && ['bp', 'fr'].includes(launchMode)) {
  handleQueryLaunch();
}

// A multi-sport match already has a persisted guest id. Join immediately
// instead of waiting for the nonessential profile refresh first.
if (CURRENT_SPORT && launchGameId && ['mp', 'po'].includes(launchMode)) {
  handleQueryLaunch();
}

bootstrapProfile()
  .catch((err) => console.warn('profile bootstrap failed before launch', err))
  .finally(handleQueryLaunch);

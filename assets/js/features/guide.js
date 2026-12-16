// 📖 Guide page: PES 2021 handbook for new players + player attributes + player form + attack / defence level + set pieces + the Game Plan menu explained, Vietnamese / English.
// Content = structured blocks in assets/js/features/guide-data/*.js (lazy-loaded on first open, window.GD_DATA.<key>);
// this file renders them with rich components (controller map, formation pitches, sliders, option cards, key combos…).
// Text values: plain string (same in both languages) or { vi, en }. Inline markup: **bold**, `menu term`,
// {{PS keys|Xbox keys}} or {{keys}} (button chips), [[a-b]] (1–10 range bar), [label](https://…).
// Structure (same for every tab, numbers are computed here, never stored in data):
//   tab = Chapter N (sources tab = References) → optional parts (sub-tabs "Part N"; ref:true = References, last)
//   → sections numbered "N.k" inside a part, "k" in a tab without parts, none in reference parts / sources tab.
var GD_FILES = ['hb-1', 'hb-2', 'hb-3', 'st-1', 'st-2', 'fm-1', 'fm-2', 'gp-1', 'gp-2', 'sp-1', 'sp-2', 'lv-1', 'lv-2'];
var GD_ORDER = ['gameplay', 'skills', 'stats', 'form', 'tactics', 'level', 'setpiece', 'gameplan', 'tricks', 'pro', 'sources'];
var GD_TAB_KEY = 'pesGuideTab', GD_SUB_KEY = 'pesGuideSub';
var gdLoading = null, gdErr = '', gdQuery = '';
var gdTab = (function(){
  try { var v = localStorage.getItem(GD_TAB_KEY); return GD_ORDER.indexOf(v) !== -1 ? v : GD_ORDER[0]; } catch(e){ return GD_ORDER[0]; }
})();
var gdSub = (function(){
  try { var o = JSON.parse(localStorage.getItem(GD_SUB_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch(e){ return {}; }
})();

// Sources referenced by key from the data files (sec.src / {t:'src'} / links blocks).
var GD_SRC = {
  konami: ['Konami · PES 2021', 'https://www.konami.com/games/eu/en/products/pes2021/'],
  konamiOpen: ['Konami · eFootball.Open 2021', 'https://efootballpro.konami.net/news/detail/efootballopen-world-finals-champions/'],
  manual: ['Konami manual (PES 2019)', 'https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html'],
  rigged: ['Rigged Wiki', 'https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical'],
  buygames: ['Buygames', 'https://buygames.gg/pes-2021-full-vs-lite'],
  decide: ['DecideGame', 'https://www.decidegame.com/pes-2021/'],
  rs101: ['RealSport101', 'https://realsport101.com/article/pes-2021-controls-complete-guide-goalkeeper-defence-attack-on-ps4-and-xbox-one-dribbling-passing-shooting-tactics-gameplay-season-update'],
  levelw: ['Level Winner', 'https://www.levelwinner.com/efootball-pes-2021-guide-tips-cheats-strategies/'],
  gamesradar: ['GamesRadar · 7 tips', 'https://www.gamesradar.com/pes-2021-tips/'],
  pmPass: ['PES Mastery · Passing', 'https://pesmastery.com/pes-passing-tutorial/'],
  pmDef: ['PES Mastery · Defending', 'https://pesmastery.com/pes-defending-tutorial/'],
  pmAdv: ['PES Mastery · Advanced Instructions', 'https://pesmastery.com/pes-advanced-instructions/'],
  pmTac: ['PES Mastery · Tactics', 'https://pesmastery.com/pes-tactics-formation-tutorial/'],
  pmCounter: ['PES Mastery · Counter Attack', 'https://pesmastery.com/pes-counter-attack/'],
  pmCorner: ['PES Mastery · Corners', 'https://pesmastery.com/efootball-corner-kick-tutorial/'],
  pmFk: ['PES Mastery · Free kick defending', 'https://pesmastery.com/pes-freekick-defending/'],
  pmEf: ['PES Mastery · eFootball Tactics', 'https://pesmastery.com/efootball-tactics-tutorial/'],
  mcHome: ['PES 2021 myClub Guide', 'https://pesmyclubguide.com/'],
  mcSkills: ['myClub Guide · Player Skills', 'https://pesmyclubguide.com/player-skills/'],
  mcStyles: ['myClub Guide · Playing Styles', 'https://pesmyclubguide.com/playing-styles/'],
  mcAdv: ['myClub Guide · Advanced Instructions', 'https://pesmyclubguide.com/advanced-instructions/'],
  mcMgr: ['myClub Guide · Managers', 'https://pesmyclubguide.com/managers/'],
  mcPass: ['myClub Guide · Manual passing', 'http://pesmyclubguide.com/gameplay-tips/manual-passing-to-create-chances/'],
  mcGk: ['myClub Guide · GK free kicks', 'https://pesmyclubguide.com/gameplay-tips/manual-control-goalkeeper-save-free-kicks/'],
  mgwSkills: ['Magic Game World · Skills', 'https://www.magicgameworld.com/efootball-pes-2021-player-skills-guide/'],
  mgwSet: ['Magic Game World · Set pieces', 'https://www.magicgameworld.com/efootball-pes-2021-set-pieces-explained/'],
  steam: ['Steam Guide · Keyboard', 'https://steamcommunity.com/sharedfiles/filedetails/?id=2377058712'],
  framtida: ['Framtida', 'https://w3.framtida.no/framtida-news/master-pes-2021-defending-pro-tips-and-tricks-1764803622'],
  reit: ['Sport REIT', 'https://marketplace.reitsport.ch/sport-reits/pes-2021-best-teams-and-tactics-guide-1764802176'],
  fifplay: ['FIFPlay · Formations', 'https://www.fifplay.com/pes-2021-formations/'],
  evo: ['Evo-Web', 'https://evoweb.uk/threads/pes-2021-tactical-adjustments-for-more-of-a-midfield.87202/'],
  opsports: ['Operation Sports', 'https://www.operationsports.com/pes-2021-wing-rotation-strategy-guide/'],
  pursuant: ['Pursuant Media', 'http://pursuantmedia.com/2020/03/02/how-do-you-change-preset-tactics-in-pes/'],
  wiki: ['Wikipedia · eFootball.Open', 'https://en.m.wikipedia.org/wiki/EFootball.Open'],
  tyc: ['TyC Sports', 'https://www.tycsports.com/amp/gaming/-efootball-pes-2021-worlds-finals--id357791.html'],
  esb: ['Esports-Betting', 'https://www.esports-betting.pro/esports-games/efootball/'],
  kazeCounter: ['Kazemario · Counter attack', 'https://www.kazemario.com/2026/12/best-pes-2021-pc-counter-attack.html'],
  kazeTiki: ['Kazemario · Tiki-taka', 'https://www.kazemario.com/2025/12/how-to-set-up-pes-2021-ps4-tiki-taka.html'],
  wepesTips: ['r/WEPES · tips', 'https://www.reddit.com/r/WEPES/comments/j2136c/gameplay_tips_tricks_thread_pes_21/'],
  wepesDef: ['r/WEPES · defending', 'https://www.reddit.com/r/WEPES/comments/iw12vc/pes_21_looking_for_actual_defending_tips/'],
  wepesFk: ['r/WEPES · free kicks', 'https://www.reddit.com/r/WEPES/comments/lys6gz/pes_21_ai_freekicks/'],
  refb: ['r/eFootball · pro formations', 'https://www.reddit.com/r/eFootball/comments/ucy27a/best_formation_the_formation_that_pros_use/'],
  pmob: ['r/pesmobile · pro tips', 'https://www.reddit.com/r/pesmobile/comments/1re8ygu/share_some_useful_strategies_and_skills_you/'],
  pmobStyles: ['r/pesmobile · team playstyles', 'https://www.reddit.com/r/pesmobile/comments/v57ol6/all_5_manager_team_play_styles_explained/'],
  pmobCorner: ['r/pesmobile · corners', 'https://www.reddit.com/r/pesmobile/comments/7wl69k/corner_kicks/'],
  pmobInd: ['r/pesmobile · individual instructions', 'https://www.reddit.com/r/pesmobile/comments/1eadism/detailed_explanation_of_individual_instructions/'],
  mcAttr: ['myClub Guide · Player Attributes', 'https://pesmyclubguide.com/player-attributes/'],
  pmRatings: ['PES Mastery · Player Ratings', 'https://pesmastery.com/pes-player-ratings/'],
  pmAbility: ['PES Mastery · Player Abilities', 'https://pesmastery.com/pes-player-ability/'],
  pmeStats: ['r/PESMobileElite · player stats', 'https://www.reddit.com/r/PESMobileElite/comments/n59qko/a_detailed_guide_on_player_stats/'],
  pmobStats: ['r/pesmobile · stats explained', 'https://www.reddit.com/r/pesmobile/comments/6e6ol3/pes_mobile_stats_explained/'],
  neoForm: ['Neoseeker · Form arrows', 'https://pes.neoseeker.com/wiki/Form_arrows'],
  retro: ['Pes Retro Stats · Glossary', 'https://pesretrostats.com/glossary'],
  wepesOvr: ['r/WEPES · Overall formula', 'https://www.reddit.com/r/WEPES/comments/1v0e6h0/how_pes_2021_calculates_overall_rating_i/'],
  wepesTop: ['r/WEPES · Top Form maths', 'https://www.reddit.com/r/WEPES/comments/kitqpj/players_on_top_form_ability_calculation/'],
  pmobGk: ['r/pesmobile · goalkeeper stats', 'https://www.reddit.com/r/pesmobile/comments/1tfm30g/a_deep_dive_into_goalkeeper_stats_the_definitive/'],
  efbGk: ['r/eFootball · GK traits', 'https://www.reddit.com/r/eFootball/comments/1cpcl3l/most_important_gk_traits_in_order_of_these_5/'],
  pesdbLewa: ['pesdb · R. Lewandowski', 'https://pesdb.net/pes2021/players/r-lewandowski-40002'],
  pesdbPepe: ['pesdb · N. Pépé', 'https://pesdb.net/pes2021/players/n-pepe-107716'],
  aoba: ['Aoba · PES 2021 Engine Research', 'https://implyingrigged.info/wiki/User:Aoba/PES2021_Engine_Research'],
  neoCond: ['Neoseeker · Condition', 'https://pes.neoseeker.com/wiki/Condition'],
  neoRole: ['Neoseeker · Team Role', 'https://pes.neoseeker.com/wiki/Team_Role'],
  neoMyclub: ['Neoseeker · myClub', 'https://pes.neoseeker.com/wiki/MyClub'],
  manual19: ['Konami manual (PES 2019) · Game Plan', 'https://dds.konami.com/games/manual/pes2019/PS4/en/plan.html'],
  manual17: ['Konami manual (PES 2017) · Game Plan', 'https://www.konami.com/wepes/2017/manual/ps4/en/plan.html'],
  mcForm: ['myClub Guide · Form & Condition Rating', 'https://pesmyclubguide.com/player-form-condition-rating/'],
  mcStamina: ['myClub Guide · Contract & Stamina', 'https://pesmyclubguide.com/contract-stamina-renewal/'],
  wepesHanabi: ['r/WEPES · Hanabi on Form', 'https://www.reddit.com/r/WEPES/comments/bwopan/japanese_blogger_hanabi_analyzes_how_the_formstat/'],
  pmobCond: ['r/pesmobile · high Conditioning', 'https://www.reddit.com/r/pesmobile/comments/o8sfql/benefits_of_a_high_conditioning_level_on_player/'],
  pmobGuide: ['r/pesmobile · complete guide', 'https://www.reddit.com/r/pesmobile/comments/nf5ic2/the_complete_guide_to_pes_mobile/'],
  wepesLive: ['r/WEPES · Form & Live Update', 'https://www.reddit.com/r/WEPES/comments/80kt00/your_thoughts_on_form_stat_and_live_update_form/'],
  wepesFlash: ['r/WEPES · flashing icons (ML)', 'https://www.reddit.com/r/WEPES/comments/5g1fnk/about_those_flashing_conditioning_icons_on_master/'],
  wepesMcForm: ['r/WEPES · myClub form observations', 'https://www.reddit.com/r/WEPES/comments/54e1yb/myclub_player_form_observations/'],
  wepesBal: ['r/WEPES · BAL stamina', 'https://www.reddit.com/r/WEPES/comments/rg34bu/bal21_stamina_issues/'],
  efbForm: ['r/eFootball · What does form do', 'https://www.reddit.com/r/eFootball/comments/ufczns/what_does_form_do/'],
  pmTop: ['PES Mastery · Boost performance', 'https://pesmastery.com/top-performance/'],
  pmMyclub: ['PES Mastery · myClub guide', 'https://pesmastery.com/pes-myclub-guide/'],
  opsMl: ['Operation Sports · ML development', 'https://www.operationsports.com/pes-2020-master-league-player-development-guide/'],
  evoForm: ['Evo-Web · Form arrows (PES 2021)', 'https://evoweb.uk/threads/form-arrows-and-stats-discussion-pes-2021.87913/'],
  konSet: ['Konami manual (PES 2019) · Set Pieces', 'https://dds.konami.com/games/manual/pes2019/PS4/en/control_set.html'],
  konSet18: ['Konami manual (PES 2018) · Set Pieces', 'https://www.konami.com/wepes/2018/manual/ps4/en/control_set.html'],
  fifCtl: ['FIFPlay · PES 2021 Controls', 'https://www.fifplay.com/pes-2021-controls/'],
  pmCornerOld: ['PES Mastery · Corners (PES 2015)', 'https://pesmastery.com/pes-corner-kick-tutorial/'],
  pmCornerDef: ['PES Mastery · Corner defending', 'https://pesmastery.com/pes-corner-defending/'],
  pmFkE: ['PES Mastery · Free kicks (eFootball)', 'https://pesmastery.com/efootball-freekick-tutorial/'],
  pmFkOld: ['PES Mastery · Free kicks', 'https://pesmastery.com/pes-free-kick-tutorial/'],
  pmPen: ['PES Mastery · Penalties', 'https://pesmastery.com/pes-penalty-kick-tutorial/'],
  pmGoalKick: ['PES Mastery · Goal kick', 'https://pesmastery.com/goal-kick/'],
  pmGk: ['PES Mastery · Goalkeeping', 'https://pesmastery.com/pes-goal-keeping-tutorial/'],
  pmThrow: ['PES Mastery · Throw in', 'https://pesmastery.com/throw-in/'],
  pnCorner: ['pes-news · Corner kicks (PES 2017)', 'http://pes-news.com/corner-kick-tutorial/'],
  pnDef: ['pes-news · Defending corners (PES 2017)', 'http://pes-news.com/defending-corners-tutorial/'],
  mgwGk: ['Magic Game World · Goalkeeper', 'https://www.magicgameworld.com/pes-2021-how-to-control-the-goalkeeper/'],
  pexThrow: ['PES Expert · Throw-ins (PES 2017)', 'https://pesexpert.wordpress.com/2016/10/22/video-pes-2017-tutorial-how-to-score-goals-from-throw-ins/'],
  neoThrow: ['Neoseeker · Long Throw', 'https://pes.neoseeker.com/wiki/Long_Throw'],
  tfaCorner: ['Total Football Analysis · Defending corners', 'https://totalfootballanalysis.com/set-piece-analysis/comparing-the-different-defending-strategies-during-corners-set-piece-analysis-tactics'],
  mbpCorner: ['MBP Coaches School · Corner defending', 'https://mbpschool.com/en/the-3-types-of-defending-on-corner-kicks/'],
  pitchNotes: ['Pitch Notes · Zonal or man', 'https://kiseo.top/blog/before-you-pick-zonal-or-man-read-this-corner-breakdown'],
  coachBoard: ['CoachBoard · Corner routines', 'https://www.coachboard.app/library/football/corner-kick-routines'],
  scwThrow: ['Soccer Coach Weekly · Short throw-ins', 'https://www.soccercoachweekly.net/practice-plans/feet-first-short-throw-ins/'],
  wepesCorner: ['r/WEPES · corners in PES 2021', 'https://www.reddit.com/r/WEPES/comments/j4u8cm/best_way_to_score_a_corner_with_pes_2021_seem/'],
  wepesExploit: ['r/WEPES · corner exploit', 'https://www.reddit.com/r/WEPES/comments/kbiz7z/how_to_defend_against_this_corner_kick_exploit/'],
  wepesFkDef: ['r/WEPES · defending free kicks', 'https://www.reddit.com/r/WEPES/comments/f0kqog/how_can_i_defend_free_kicks/'],
  konSp19: ['Konami manual (PES 2019) · Special Controls', 'https://dds.konami.com/games/manual/pes2019/PS4/en/control_special.html'],
  konSp18: ['Konami manual (PES 2018) · Special Controls', 'https://www.konami.com/wepes/2018/manual/ps4/en-us/control_special.html'],
  mgwCtl: ['Magic Game World · PES 2021 special controls', 'https://www.magicgameworld.com/efootball-pes-2021-ps4-special-controls/'],
  mgwLvl: ['Magic Game World · Attack/Defence Level', 'https://www.magicgameworld.com/efootball-pes-2021-how-to-adjust-your-attack-defence-level/'],
  mcLvl: ['myClub Guide · Attack/Defence levels', 'http://pesmyclubguide.com/gameplay-tips/change-attack-defense-levels/'],
  opsRainbow: ['Operation Sports Forums · PES rainbow (PES 2017)', 'https://forums.operationsports.com/forums/forum/soccer/efootball-pro-evolution-soccer/828396-riding-pes-rainbow-exploring-and-describing-the-attack-defense-levels'],
  piggy: ['Piggyback · PES 2008 guide (sample)', 'https://www.piggyback.com/us/wp-content/uploads/sites/6/2020/04/PES08_E_SamplePages.pdf'],
  wepesBars20: ['r/WEPES · from FIFA to PES 2020', 'https://www.reddit.com/r/WEPES/comments/d3g4il/switched_from_fifa_to_pes_2020_and_i_am_loving_it/'],
  wepesBars: ['r/WEPES · what the bars mean', 'https://www.reddit.com/r/WEPES/comments/xksayk/what_do_the_bars_on_the_left_of_the_players_name/'],
  wepesLvl: ['r/WEPES · Attack/Defense levels', 'https://www.reddit.com/r/WEPES/comments/7877fk/attack_defense_levels/'],
  wepesCtl: ['r/WEPES · how controls and tactics changed', 'https://www.reddit.com/r/WEPES/comments/i7kp21/how_have_controls_and_tactics_changed_from_pes/'],
  wepesAi: ['r/WEPES · AI in PES 2021 cups', 'https://www.reddit.com/r/WEPES/comments/1cqg9tr/ai_bug_in_pes_2021_and_football_life_2024/'],
  efbLvl: ['r/eFootball · what the level affects', 'https://www.reddit.com/r/eFootball/comments/yq6x9t/what_does_switch_attackdefense_level_effect_on/'],
  efbLvl2: ['r/eFootball · levels of attack/defense', 'https://www.reddit.com/r/eFootball/comments/x4wq8p/levels_of_attackdefense_can_someone_clarify/'],
  pfMent: ['pes-files · Team-based mentality mod', 'https://pes-files.com/pes-2021-team-based-attack-mentality-mod/'],
  pfAi: ['pes-files · AI dynamic mentality mod', 'https://pes-files.com/pes-2021-ml-injuries-overhaul-2026/']
};

// ---------- Language / text (same as the whole site: i18n.js 'pesLang') ----------
function gdLang(){
  try { return localStorage.getItem('pesLang') === 'vi' ? 'vi' : 'en'; } catch(e){ return 'en'; }
}
function gdL(vi, en){ return gdLang() === 'vi' ? vi : en; }
function gdIsT(x){ return !!x && typeof x === 'object' && !Array.isArray(x) && typeof x.vi === 'string'; }
function gdT(x){ return gdIsT(x) ? (gdLang() === 'en' && x.en != null ? x.en : x.vi) : x == null ? '' : String(x); }
function gdEsc(s){ return escapeHtml(String(s == null ? '' : s)); }

// Searchable text of any data node (current language); layout keys are skipped.
var GD_SKIP = { t: 1, icon: 1, fig: 1, go: 1, c: 1, src: 1, side: 1, cols: 1, flag: 1, f: 0, lv: 1, mul: 1, on: 1, best: 1, at: 1, pw: 1, from: 1 };
function gdTxt(x){
  if(x == null) return '';
  if(typeof x === 'string' || typeof x === 'number') return String(x);
  if(gdIsT(x)) return gdT(x);
  if(Array.isArray(x)) return x.map(gdTxt).join(' ');
  if(typeof x === 'object') return Object.keys(x).filter(function(k){ return !GD_SKIP[k]; }).map(function(k){ return gdTxt(x[k]); }).join(' ');
  return '';
}
function gdNorm(s){
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}
function gdHitX(x, q){ return !q || gdNorm(gdTxt(x)).indexOf(q) !== -1; }
function gdItems(list, q){ return !q ? list || [] : (list || []).filter(function(it){ return gdHitX(it, q); }); }
function gdScalar(b, q, html){ return q && !gdHitX(b, q) ? '' : html; }

// ---------- Inline markup ----------
var GD_FACE = {
  ps: { 'X': ['✕', 'ps-x'], '✕': ['✕', 'ps-x'], 'O': ['○', 'ps-o'], '○': ['○', 'ps-o'], '△': ['△', 'ps-t'], '□': ['□', 'ps-s'] },
  xb: { 'A': ['A', 'xb-a'], 'B': ['B', 'xb-b'], 'X': ['X', 'xb-x'], 'Y': ['Y', 'xb-y'] }
};
// s is already HTML-escaped; pf = 'ps' | 'xb' | '' (neutral: only ✕○△□ symbols become face buttons).
function gdKeys(s, pf){
  return '<span class="gd-keys' + (pf ? ' gd-' + pf : '') + '">' + String(s).trim().split(/(\s*\+\s*|\s+)/).map(function(t){
    if(!t) return '';
    if(/^\s*\+\s*$/.test(t)) return '<i class="gd-plus">+</i>';
    if(/^\s+$/.test(t)) return ' ';
    var f = (pf === 'xb' ? GD_FACE.xb : pf === 'ps' ? GD_FACE.ps : { '✕': GD_FACE.ps['✕'], '○': GD_FACE.ps['○'], '△': GD_FACE.ps['△'], '□': GD_FACE.ps['□'] })[t];
    if(f) return '<kbd class="gd-k ' + f[1] + '">' + f[0] + '</kbd>';
    if(/^[↑↓←→]$/.test(t)) return '<kbd class="gd-k gd-dir">' + t + '</kbd>';
    if(t === 'D-pad') return '<kbd class="gd-k gd-dir">✚</kbd>';
    if(/^(L[123]|R[123]|LB|RB|LT|RT|LS|RS|Select|View|Options)$/.test(t)) return '<kbd class="gd-k">' + t + '</kbd>';
    return '<span class="gd-kt">' + t + '</span>';
  }).join('') + '</span>';
}
function gdCombo(k){
  var p = String(k).split('|');
  return '<span class="gd-combo">' + (p.length > 1
    ? gdKeys(p[0], 'ps') + '<span class="gd-or">/</span>' + gdKeys(p[1], 'xb')
    : gdKeys(k, '')) + '</span>';
}
function gdComboOf(x){ return gdCombo(gdEsc(gdT(x))); }
function gdRange(a, b){
  var h = '', lbl = a + (b !== a ? '–' + b : '');
  for(var i = 1; i <= 10; i++) h += '<i' + (i >= a && i <= b ? ' class="on"' : '') + '></i>';
  return '<span class="gd-rng" title="' + lbl + ' / 10"><span class="gd-rng-b">' + h + '</span><b>' + lbl + '</b></span>';
}
function gdIn(x){
  return gdEsc(gdT(x))
    .replace(/\{\{(.+?)\}\}/g, function(_, k){ return gdCombo(k); })
    .replace(/\[\[(\d+)(?:-(\d+))?\]\]/g, function(_, a, b){ return gdRange(+a, +(b || a)); })
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a class="gd-a" href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/`([^`]+)`/g, '<span class="gd-term">$1</span>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

// ---------- Figures (inline SVG) ----------
// Vertical pitch 68×100, attack upwards.
var GD_PP = { GK: [34, 93], CB: [34, 81], LB: [9, 75], RB: [59, 75], DMF: [34, 67], CMF: [34, 55], LMF: [9, 51], RMF: [59, 51],
  AMF: [34, 41], SS: [34, 28], LWF: [11, 25], RWF: [57, 25], CF: [34, 14] };
var GD_PG = { GK: 'gk', CB: 'df', LB: 'df', RB: 'df', DMF: 'mf', CMF: 'mf', LMF: 'mf', RMF: 'mf', AMF: 'mf', SS: 'fw', LWF: 'fw', RWF: 'fw', CF: 'fw' };
function gdPitch(inner, cls){
  return '<svg class="gd-pitch' + (cls ? ' ' + cls : '') + '" viewBox="0 0 68 100" aria-hidden="true">' +
    '<rect class="gd-pt-bg" x="0" y="0" width="68" height="100" rx="4"/>' +
    '<g class="gd-pt-ln"><rect x="3" y="3" width="62" height="94" rx="1"/><line x1="3" y1="50" x2="65" y2="50"/><circle cx="34" cy="50" r="8"/>' +
    '<rect x="17" y="3" width="34" height="13"/><rect x="26" y="3" width="16" height="5"/><rect x="17" y="84" width="34" height="13"/><rect x="26" y="92" width="16" height="5"/></g>' +
    inner + '</svg>';
}
function gdPosPitch(codes){
  var on = {};
  String(codes).split(/\s*,\s*/).forEach(function(p){ on[p] = 1; });
  return gdPitch(Object.keys(GD_PP).map(function(p){
    var c = GD_PP[p];
    return on[p] ? '' : '<circle class="gd-pt-off" cx="' + c[0] + '" cy="' + c[1] + '" r="2.4"/>';
  }).join('') + Object.keys(on).filter(function(p){ return GD_PP[p]; }).map(function(p){
    var c = GD_PP[p];
    return '<circle class="gd-pt-on gd-pt-' + GD_PG[p] + '" cx="' + c[0] + '" cy="' + c[1] + '" r="5"/>';
  }).join(''), 'gd-pitch-s');
}
function gdFormPitch(f){
  var rows = String(f).split('-').map(Number), n = rows.length, dots = '<circle class="gd-pt-on gd-pt-gk" cx="34" cy="91" r="4.2"/>';
  rows.forEach(function(k, i){
    var y = 77 - i * (62 / Math.max(1, n - 1)), g = i === 0 ? 'df' : i === n - 1 ? 'fw' : 'mf';
    for(var j = 0; j < k; j++) dots += '<circle class="gd-pt-on gd-pt-' + g + '" cx="' + (5 + 58 * (j + 0.5) / k).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.2"/>';
  });
  return gdPitch(dots);
}
function gdZonePitch(kind){
  var wide = kind === 'wide';
  return gdPitch((wide
    ? '<rect class="gd-pt-z" x="3" y="3" width="14" height="94"/><rect class="gd-pt-z" x="51" y="3" width="14" height="94"/>' +
      '<path class="gd-pt-ar" d="M10 78V24M5.5 30L10 22l4.5 8M58 78V24M53.5 30L58 22l4.5 8"/>'
    : '<rect class="gd-pt-z" x="19" y="3" width="30" height="94"/><path class="gd-pt-ar" d="M34 78V24M29 30l5-8 5 8"/>'), 'gd-pitch-z');
}
function gdPadSvg(){
  var face = [['△', 240, 63, 'ps-t'], ['○', 259, 82, 'ps-o'], ['✕', 240, 101, 'ps-x'], ['□', 221, 82, 'ps-s']];
  return '<svg class="gd-pad-svg" viewBox="0 0 320 196" aria-hidden="true">' +
    '<rect class="gd-pad-sh" x="50" y="8" width="66" height="18" rx="9"/><rect class="gd-pad-sh" x="204" y="8" width="66" height="18" rx="9"/>' +
    '<text class="gd-pad-st" x="83" y="21">L1 · L2</text><text class="gd-pad-st" x="237" y="21">R1 · R2</text>' +
    '<path class="gd-pad-body" d="M90 30H230C262 30 280 48 288 78L304 140C311 168 290 186 268 170L232 142H88L52 170C30 186 9 168 16 140L32 78C40 48 58 30 90 30Z"/>' +
    '<path class="gd-pad-dp" d="M74 64H86V76H98V88H86V100H74V88H62V76H74Z"/>' +
    '<rect class="gd-pad-mini" x="134" y="58" width="16" height="7" rx="3.5"/><rect class="gd-pad-mini" x="170" y="58" width="16" height="7" rx="3.5"/>' +
    face.map(function(f){
      return '<circle class="gd-pad-fb ' + f[3] + '" cx="' + f[1] + '" cy="' + f[2] + '" r="10"/><text class="gd-pad-ft" x="' + f[1] + '" y="' + (f[2] + 4.5) + '">' + f[0] + '</text>';
    }).join('') +
    '<circle class="gd-pad-stk" cx="120" cy="122" r="17"/><circle class="gd-pad-stk2" cx="120" cy="122" r="10"/><text class="gd-pad-st" x="120" y="126">LS</text>' +
    '<circle class="gd-pad-stk" cx="200" cy="122" r="17"/><circle class="gd-pad-stk2" cx="200" cy="122" r="10"/><text class="gd-pad-st" x="200" y="126">RS</text>' +
    '</svg>';
}

// ---------- Blocks ----------
var GD_R = {};
function gdBlock(b, q){ var f = b && GD_R[b.t]; return f ? f(b, q) : ''; }
function gdBlocksHtml(list, q){ return (list || []).map(function(b){ return gdBlock(b, q); }).join(''); }
function gdSrcHtml(keys){
  if(!keys || !keys.length) return '';
  return '<div class="gd-srcs"><span class="gd-srcs-l">🔗 ' + gdL('Nguồn', 'Sources') + '</span>' + keys.map(function(k){
    var s = GD_SRC[k];
    return s ? '<a class="gd-src" href="' + gdEsc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + gdEsc(s[0]) + '</a>' : '';
  }).join('') + '</div>';
}
function gdCall(kind, b){
  var ic = b.icon || { tip: '💡', warn: '⚠️', info: 'ℹ️', note: '📝', key: '⭐' }[kind];
  return '<div class="gd-call gd-' + kind + '"><span class="gd-call-ic">' + ic + '</span><div>' +
    (b.title ? '<b class="gd-call-t">' + gdIn(b.title) + '</b>' : '') + '<p>' + gdIn(b.text) + '</p></div></div>';
}

GD_R.p = function(b, q){ return gdScalar(b, q, '<p class="gd-p">' + gdIn(b.text) + '</p>'); };
GD_R.lead = function(b, q){ return gdScalar(b, q, '<p class="gd-lead">' + gdIn(b.text) + '</p>'); };
['tip', 'warn', 'info', 'note', 'key'].forEach(function(k){ GD_R[k] = function(b, q){ return gdScalar(b, q, gdCall(k, b)); }; });
GD_R.h = function(b, q){ return gdScalar(b, q, '<h4 class="gd-h4">' + (b.icon ? '<span>' + b.icon + '</span>' : '') + gdIn(b.text) + '</h4>'); };
GD_R.src = function(b){ return gdSrcHtml(b.k); };
GD_R.go = function(b, q){
  return gdScalar(b, q, '<button type="button" class="gd-go" data-gd-go="' + gdEsc(b.go) + '"><span>' + (b.icon || '🧩') + '</span>' + gdIn(b.text) + '<i>→</i></button>');
};

GD_R.list = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return (b.title ? '<h5 class="gd-label">' + gdIn(b.title) + '</h5>' : '') + '<ul class="gd-list' + (b.icon ? ' gd-list-ic' : '') + '">' + items.map(function(it){
    var ic = it && it.icon || b.icon;
    return '<li>' + (ic ? '<span class="gd-li-ic">' + ic + '</span>' : '') + '<span>' + gdIn(it && it.text != null ? it.text : it) + '</span></li>';
  }).join('') + '</ul>';
};
GD_R.steps = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return (b.title ? '<h5 class="gd-label">' + gdIn(b.title) + '</h5>' : '') + '<ol class="gd-steps">' + items.map(function(it){ return '<li><span>' + gdIn(it) + '</span></li>'; }).join('') + '</ol>';
};
GD_R.check = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<ol class="gd-check">' + items.map(function(it){
    return '<li data-gd-chk tabindex="0"><span class="gd-chk-b"></span><span>' + gdIn(it) + '</span></li>';
  }).join('') + '</ol>';
};

// Icon cards grid: {icon,title,text,badge,bad,tip,foot}
GD_R.cards = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-cards gd-c' + (b.cols || 3) + '">' + items.map(function(c){
    return '<div class="gd-c' + (c.bad ? ' gd-c-bad' : '') + '"><div class="gd-c-h">' + (c.icon ? '<span class="gd-c-ic">' + c.icon + '</span>' : '') +
      '<b>' + gdIn(c.title) + '</b>' + (c.badge ? '<span class="gd-badge' + (c.bad ? ' bad' : '') + '">' + gdIn(c.badge) + '</span>' : '') + '</div>' +
      (c.text ? '<p>' + gdIn(c.text) + '</p>' : '') + (c.tip ? '<div class="gd-c-tip">💡 ' + gdIn(c.tip) + '</div>' : '') +
      (c.foot ? '<div class="gd-c-ft">' + gdIn(c.foot) + '</div>' : '') + '</div>';
  }).join('') + '</div>';
};
// Cycle / flow of steps with arrows.
GD_R.flow = function(b, q){
  return gdScalar(b, q, '<div class="gd-flow">' + b.items.map(function(c, i){
    return (i ? '<span class="gd-flow-ar">➜</span>' : '') + '<div class="gd-flow-i"><span class="gd-flow-n">' + (i + 1) + '</span><div class="gd-flow-ic">' + c.icon + '</div><b>' + gdIn(c.title) + '</b><p>' + gdIn(c.text) + '</p></div>';
  }).join('') + '</div>' + (b.note ? '<p class="gd-flow-note">🔁 ' + gdIn(b.note) + '</p>' : ''));
};
// Generic table: head[], rows[][]
GD_R.table = function(b, q){
  var rows = gdItems(b.rows, q);
  if(!rows.length) return '';
  var head = b.head.map(gdT);
  return '<div class="gd-tw"><table class="gd-tbl"><thead><tr>' + head.map(function(h){ return '<th>' + gdEsc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function(r){
      return '<tr>' + head.map(function(h, i){ return '<td data-th="' + gdEsc(h) + '"' + (i === 0 ? ' class="gd-tk"' : '') + '>' + gdIn(r[i]) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
};
// Controller map: {left:[[keys,label]], right:[[keys,label]]}
GD_R.pad = function(b, q){
  function col(list){
    return '<div class="gd-pad-col">' + list.map(function(r){ return '<div class="gd-pad-r">' + gdComboOf(r[0]) + '<span>' + gdIn(r[1]) + '</span></div>'; }).join('') + '</div>';
  }
  return gdScalar(b, q, '<div class="gd-pad">' + col(b.left) + '<div class="gd-pad-fig">' + gdPadSvg() + '</div>' + col(b.right) + '</div>');
};
// Controls table: rows [action, ps, xbox]
GD_R.controls = function(b, q){
  var rows = gdItems(b.rows, q);
  if(!rows.length) return '';
  return '<div class="gd-ctl">' + (b.title ? '<div class="gd-ctl-t">' + gdIn(b.title) + '</div>' : '') +
    '<div class="gd-ctl-h"><span>' + gdL('Hành động', 'Action') + '</span><span class="gd-pf-b ps">PlayStation</span><span class="gd-pf-b xb">Xbox</span></div>' +
    rows.map(function(r){
      return '<div class="gd-ctl-r"><span class="gd-ctl-a">' + (r[3] ? '<i>' + r[3] + '</i>' : '') + gdIn(r[0]) + '</span><span>' + gdKeys(gdEsc(gdT(r[1])), 'ps') + '</span><span>' + gdKeys(gdEsc(gdT(r[2])), 'xb') + '</span></div>';
    }).join('') + '</div>';
};
// Move cards: {icon,name,k,text}
GD_R.moves = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-moves">' + items.map(function(m){
    return '<div class="gd-move"><div class="gd-move-h">' + (m.icon ? '<span>' + m.icon + '</span>' : '') + '<b>' + gdIn(m.name) + '</b></div>' +
      (m.k ? '<div class="gd-move-k">' + gdComboOf(m.k) + '</div>' : '') + '<p>' + gdIn(m.text) + '</p></div>';
  }).join('') + '</div>';
};
// Player skills: items [name, meaning, impact]
GD_R.skills = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-skg"><div class="gd-skg-h"><span class="gd-skg-ic">' + b.icon + '</span><b>' + gdIn(b.title) + '</b><span class="gd-count">' + b.items.length + '</span></div><div class="gd-skills">' +
    items.map(function(s){
      return '<div class="gd-skill"><b class="gd-skill-n">' + gdIn(s[0]) + '</b><p>' + gdIn(s[1]) + '</p><div class="gd-skill-i">⚡ ' + gdIn(s[2]) + '</div></div>';
    }).join('') + '</div></div>';
};
// Position-based cards (Playing Styles / glossary / stat priorities): items [name, 'CF,SS', text, chips?]
GD_R.posCards = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-pcs">' + items.map(function(s){
    var pills = gdPills(s[1]);
    var chips = s[3] ? '<div class="gd-chips">' + gdT(s[3]).split(/\s*,\s*/).map(function(c){ return '<span class="gd-chipx">' + gdEsc(c) + '</span>'; }).join('') + '</div>' : '';
    return '<div class="gd-pc">' + gdPosPitch(s[1]) + '<div class="gd-pc-b"><b>' + gdIn(s[0]) + '</b><div class="gd-pc-p">' + pills + '</div>' +
      (s[2] ? '<p>' + gdIn(s[2]) + '</p>' : '') + chips + '</div></div>';
  }).join('') + '</div>';
};
// Formations: {f, text, fit, tag}
GD_R.formations = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-forms">' + items.map(function(f){
    return '<div class="gd-form">' + gdFormPitch(f.f) + '<div class="gd-form-b"><div class="gd-form-h"><b>' + gdEsc(f.f) + '</b>' + (f.tag ? '<span class="gd-badge">' + gdIn(f.tag) + '</span>' : '') + '</div>' +
      '<p>' + gdIn(f.text) + '</p>' + (f.fit ? '<div class="gd-form-fit">🎯 ' + gdIn(f.fit) + '</div>' : '') + '</div></div>';
  }).join('') + '</div>';
};
// Option comparison: {title, items:[{name, icon, fig, text, fit, risk, note}]}
GD_R.options = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return (b.title ? '<h4 class="gd-h4">' + (b.icon ? '<span>' + b.icon + '</span>' : '') + gdIn(b.title) + '</h4>' : '') +
    '<div class="gd-opts' + (items.length === 2 ? ' gd-opts-vs' : '') + '">' + items.map(function(o, i){
      return '<div class="gd-opt gd-opt-' + (i % 2 ? 'b' : 'a') + '">' + (o.fig ? gdZonePitch(o.fig) : '') + '<div class="gd-opt-c"><div class="gd-opt-h">' + (o.icon ? '<span>' + o.icon + '</span>' : '') + '<b>' + gdIn(o.name) + '</b></div>' +
        '<p>' + gdIn(o.text) + '</p>' +
        (o.fit ? '<div class="gd-opt-l ok"><span>✅</span><div><small>' + gdL('Phù hợp khi', 'Best when') + '</small>' + gdIn(o.fit) + '</div></div>' : '') +
        (o.risk ? '<div class="gd-opt-l bad"><span>⚠️</span><div><small>' + gdL('Rủi ro', 'Risk') + '</small>' + gdIn(o.risk) + '</div></div>' : '') +
        (o.note ? '<div class="gd-opt-l"><span>📝</span><div>' + gdIn(o.note) + '</div></div>' : '') + '</div></div>';
    }).join('') + '</div>';
};
// 1–10 slider: {name, text, zones:[{a,b,label}], lo, hi, risk}
GD_R.slider = function(b, q){
  var cells = '', marks = '';
  for(var i = 1; i <= 10; i++){
    var z = 0;
    b.zones.forEach(function(zz, zi){ if(i >= zz.a && i <= zz.b) z = zi + 1; });
    cells += '<i class="gd-sl-z' + z + '">' + i + '</i>';
  }
  marks = b.zones.map(function(zz, zi){
    return '<span class="gd-sl-m gd-sl-z' + (zi + 1) + '" style="grid-column:' + zz.a + ' / ' + (zz.b + 1) + '">' + gdIn(zz.label) + '</span>';
  }).join('');
  return gdScalar(b, q, '<div class="gd-slider"><div class="gd-sl-top"><b>🎚️ ' + gdIn(b.name) + '</b><span>' + gdIn(b.text) + '</span></div>' +
    '<div class="gd-sl-bar">' + cells + '</div><div class="gd-sl-marks">' + marks + '</div>' +
    '<div class="gd-sl-ends"><div><b>⬇️ ' + gdIn(b.lo[0]) + '</b><p>' + gdIn(b.lo[1]) + '</p></div><div><b>⬆️ ' + gdIn(b.hi[0]) + '</b><p>' + gdIn(b.hi[1]) + '</p></div></div>' +
    (b.risk ? '<div class="gd-opt-l bad"><span>⚠️</span><div>' + gdIn(b.risk) + '</div></div>' : '') + '</div>');
};
// Team Instructions board: rows [{name, opts:[[opt,desc]]} | {name, range:[lo,hi], text}]
GD_R.board = function(b, q){
  var rows = gdItems(b.rows, q);
  if(!rows.length) return '';
  return '<div class="gd-board gd-board-' + (b.side || 'att') + '"><div class="gd-board-h">' + (b.icon || '') + ' ' + gdIn(b.title) + '</div>' + rows.map(function(r){
    var body = r.range
      ? '<div class="gd-scale"><span>' + gdIn(r.range[0]) + '</span><i class="gd-scale-bar"></i><span>' + gdIn(r.range[1]) + '</span></div>' + (r.text ? '<p class="gd-board-x">' + gdIn(r.text) + '</p>' : '')
      : '<div class="gd-seg">' + r.opts.map(function(o){ return '<div class="gd-seg-o"><b>' + gdIn(o[0]) + '</b><span>' + gdIn(o[1]) + '</span></div>'; }).join('') + '</div>';
    return '<div class="gd-board-r"><div class="gd-board-k">' + gdIn(r.name) + (r.range ? '<small>0–10</small>' : '') + '</div><div class="gd-board-v">' + body + '</div></div>';
  }).join('') + '</div>';
};
// Advanced Instructions: {side:'att'|'def', items:[{icon,name,how,when,note}]}
GD_R.instr = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  var side = b.side === 'def' ? 'def' : 'att';
  return '<div class="gd-ins-wrap"><div class="gd-ins-head gd-ins-' + side + '">' + (side === 'def' ? '🛡️ ' + gdL('Phòng ngự', 'Defensive') : '⚔️ ' + gdL('Tấn công', 'Attacking')) + '<span class="gd-count">' + b.items.length + '</span></div>' +
    '<div class="gd-inss">' + items.map(function(it){
      return '<div class="gd-ins gd-ins-' + side + '"><div class="gd-ins-h"><span class="gd-ins-ic">' + (it.icon || '•') + '</span><b>' + gdIn(it.name) + '</b></div>' +
        '<p>' + gdIn(it.how) + '</p>' +
        (it.when ? '<div class="gd-opt-l ok"><span>🎯</span><div><small>' + gdL('Dùng khi', 'Use when') + '</small>' + gdIn(it.when) + '</div></div>' : '') +
        (it.note ? '<div class="gd-opt-l bad"><span>⚠️</span><div><small>' + gdL('Lưu ý', 'Watch out') + '</small>' + gdIn(it.note) + '</div></div>' : '') + '</div>';
    }).join('') + '</div></div>';
};
// Situation → answer cards: {myth, items:[{icon,q,a}]}
GD_R.qa = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-qas' + (b.myth ? ' gd-myth' : '') + '">' + items.map(function(it){
    return '<div class="gd-qa"><div class="gd-qa-q"><span>' + (it.icon || (b.myth ? '❌' : '❓')) + '</span><b>' + gdIn(it.q) + '</b></div>' +
      '<div class="gd-qa-a"><span>' + (b.myth ? '✅' : '👉') + '</span><p>' + gdIn(it.a) + '</p></div></div>';
  }).join('') + '</div>';
};
// Setup recipe: {icon,title,by,groups:[{icon,title,kv:[[k,v]]}],note}
GD_R.recipe = function(b, q){
  return gdScalar(b, q, '<div class="gd-recipe"><div class="gd-recipe-h"><span>' + b.icon + '</span><div><b>' + gdIn(b.title) + '</b>' + (b.by ? '<small>' + gdIn(b.by) + '</small>' : '') + '</div></div>' +
    '<div class="gd-recipe-g">' + b.groups.map(function(g){
      return '<div class="gd-recipe-c"><div class="gd-recipe-t">' + g.icon + ' ' + gdIn(g.title) + '</div>' + g.kv.map(function(kv){
        return '<div class="gd-kv"><span>' + gdIn(kv[0]) + '</span><b>' + gdIn(kv[1]) + '</b></div>';
      }).join('') + '</div>';
    }).join('') + '</div>' + (b.note ? '<div class="gd-recipe-n">💡 ' + gdIn(b.note) + '</div>' : '') + '</div>');
};
// Preset comparison: {cols:[{icon,title}], rows:[[k,v1,v2,v3]]}
GD_R.compare = function(b, q){
  var rows = gdItems(b.rows, q);
  if(!rows.length) return '';
  return '<div class="gd-tw"><table class="gd-tbl gd-cmp"><thead><tr><th></th>' + b.cols.map(function(c, i){
    return '<th class="gd-cmp-' + i + '"><span>' + c.icon + '</span> ' + gdIn(c.title) + '</th>';
  }).join('') + '</tr></thead><tbody>' + rows.map(function(r){
    return '<tr><td class="gd-tk">' + gdIn(r[0]) + '</td>' + b.cols.map(function(c, i){
      return '<td class="gd-cmp-' + i + '" data-th="' + gdEsc(c.icon + ' ' + gdT(c.title)) + '">' + gdIn(r[i + 1]) + '</td>';
    }).join('') + '</tr>';
  }).join('') + '</tbody></table></div>';
};
// People / champions: {items:[{flag,name,tag,text}]}
GD_R.people = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-people">' + items.map(function(p){
    return '<div class="gd-person"><span class="gd-person-f">' + p.flag + '</span><div><b>' + gdEsc(p.name) + '</b><span class="gd-badge">' + gdIn(p.tag) + '</span>' + (p.text ? '<p>' + gdIn(p.text) + '</p>' : '') + '</div></div>';
  }).join('') + '</div>';
};
// Week timeline: {items:[{icon,title,text}]}
GD_R.weeks = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-weeks">' + items.map(function(w, i){
    return '<div class="gd-week"><div class="gd-week-n"><small>' + gdL('Tuần', 'Week') + '</small>' + (b.items.indexOf(w) + 1) + '</div><div class="gd-week-b"><div class="gd-week-t">' + w.icon + ' ' + gdIn(w.title) + '</div><p>' + gdIn(w.text) + '</p></div></div>';
  }).join('') + '</div>';
};
// Menu tree: nodes [label, go ('part:sub'), children]
function gdTreeHtml(nodes){
  return '<ul>' + nodes.map(function(n){
    var lbl = gdIn(n[0]);
    return '<li>' + (n[1] ? '<button type="button" class="gd-tn gd-tn-go" data-gd-go="' + gdEsc(n[1]) + '">' + lbl + '<i>↗</i></button>' : '<span class="gd-tn">' + lbl + '</span>') +
      (n[2] && n[2].length ? gdTreeHtml(n[2]) : '') + '</li>';
  }).join('') + '</ul>';
}
GD_R.tree = function(b, q){
  return gdScalar(b, q, '<div class="gd-tree"><div class="gd-tree-root">🗂️ ' + gdIn(b.root) + '</div>' + gdTreeHtml(b.nodes) + '</div>');
};
// D-pad maps: groups [{icon,title,up,down,left,right} | {icon,title,rows:[[keys,label]]}]
GD_R.dpad = function(b, q){
  return gdScalar(b, q, '<div class="gd-dpads">' + b.groups.map(function(g){
    var body = g.rows
      ? '<div class="gd-dp-list">' + g.rows.map(function(r){ return '<div class="gd-pad-r">' + gdComboOf(r[0]) + '<span>' + gdIn(r[1]) + '</span></div>'; }).join('') + '</div>'
      : '<div class="gd-dp"><div class="gd-dp-u"><kbd class="gd-k gd-dir">↑</kbd>' + gdIn(g.up) + '</div><div class="gd-dp-l"><kbd class="gd-k gd-dir">←</kbd>' + gdIn(g.left) + '</div>' +
        '<div class="gd-dp-c">✚</div><div class="gd-dp-r"><kbd class="gd-k gd-dir">→</kbd>' + gdIn(g.right) + '</div><div class="gd-dp-d"><kbd class="gd-k gd-dir">↓</kbd>' + gdIn(g.down) + '</div></div>';
    return '<div class="gd-dp-card"><div class="gd-dp-h">' + g.icon + ' ' + gdIn(g.title) + '</div>' + body + '</div>';
  }).join('') + '</div>');
};
// Numbered spots on a set-piece figure: {fig:'box'|'goal', from:[x,y] (delivery point), items:[{at:[x,y] | [[x,y],…], label, text, pw: 0–1 | [a,b], pwl}]}
function gdSpotSvg(b){
  var goal = b.fig === 'goal', h = goal ? 46 : 64, inner = '';
  b.items.forEach(function(it, i){
    var pts = Array.isArray(it.at[0]) ? it.at : [it.at];
    pts.forEach(function(p){
      if(b.from) inner += '<path class="gd-sp-tr" d="M' + b.from[0] + ' ' + b.from[1] + 'Q' + ((b.from[0] + p[0]) / 2).toFixed(1) + ' ' + (Math.max(b.from[1], p[1]) + 9) + ' ' + p[0] + ' ' + p[1] + '"/>';
    });
    pts.forEach(function(p){
      inner += '<g class="gd-sp-m gd-sp-c' + (i % 6) + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2"/><text x="' + p[0] + '" y="' + (p[1] + 1.7) + '">' + (i + 1) + '</text></g>';
    });
  });
  var bg = goal
    ? '<rect class="gd-sp-sky" width="100" height="46" rx="3"/><rect class="gd-pt-bg" y="40" width="100" height="6"/><g class="gd-sp-net">' +
      [20, 32, 44, 56, 68, 80].map(function(x){ return '<path d="M' + x + ' 5V40"/>'; }).join('') + [14, 23, 32].map(function(y){ return '<path d="M9 ' + y + 'H91"/>'; }).join('') +
      '</g><path class="gd-sp-post" d="M8 41V4.5H92V41"/>'
    : '<rect class="gd-pt-bg" width="100" height="64" rx="3"/><g class="gd-pt-ln"><path d="M2 6H98"/><rect x="44" y="2" width="12" height="4"/><rect x="36" y="6" width="28" height="8"/>' +
      '<rect x="20" y="6" width="60" height="26"/><path d="M42.1 32A12 12 0 0 0 57.9 32"/><path d="M2 9A3 3 0 0 0 5 6"/></g><circle class="gd-sp-dot" cx="50" cy="23" r=".8"/>' +
      (b.from ? '<path class="gd-sp-flag" d="M' + b.from[0] + ' ' + b.from[1] + 'V' + (b.from[1] - 5) + 'l3.5 1.3-3.5 1.3"/>' : '');
  return '<svg class="gd-sp-svg" viewBox="0 0 100 ' + h + '" aria-hidden="true">' + bg + inner + '</svg>';
}
GD_R.spots = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-spots"><div class="gd-sp-fig">' + gdSpotSvg(b) + '</div><div class="gd-sp-ls">' + items.map(function(it){
    var i = b.items.indexOf(it), pw = it.pw == null ? null : Array.isArray(it.pw) ? it.pw : [0, it.pw];
    return '<div class="gd-sp-l"><span class="gd-sp-n gd-sp-c' + (i % 6) + '">' + (i + 1) + '</span><div><b>' + gdIn(it.label) + '</b>' + (it.text ? '<p>' + gdIn(it.text) + '</p>' : '') +
      (pw ? '<div class="gd-sp-pw"><i><u style="margin-left:' + (pw[0] * 100).toFixed(0) + '%;width:' + ((pw[1] - pw[0]) * 100).toFixed(0) + '%"></u></i><small>🔋 ' + gdIn(it.pwl) + '</small></div>' : '') + '</div></div>';
  }).join('') + '</div></div>';
};
// ---------- Attack / Defence Level (5 bars: 1 deep blue … 3 grey … 5 deep red) ----------
var GD_LVN = { 1: 'All-out Defence', 2: 'Defensive', 3: 'Balanced', 4: 'Attacking', 5: 'All-out Attack' };
function gdLvBar(a, b){
  var h = '', t = [];
  b = b || a;
  for(var i = 1; i <= 5; i++){
    h += '<i class="gd-lv-c' + i + (i >= a && i <= b ? ' on' : '') + '"></i>';
    if(i >= a && i <= b) t.push(GD_LVN[i]);
  }
  return '<span class="gd-lvb" title="' + gdEsc(t.join(' – ')) + '">' + h + '</span>';
}
// Team shape (4-3-3, attack upwards) at a level; dashed line = back line at Balanced, yellow = back line now.
function gdLvPitch(lv){
  var s = 3 - lv, dots = '<circle class="gd-pt-on gd-pt-gk" cx="34" cy="93" r="3.6"/>';
  function dot(g, x, y){ dots += '<circle class="gd-pt-on gd-pt-' + g + '" cx="' + x + '" cy="' + Math.max(9, Math.min(88, y)) + '" r="3.6"/>'; }
  var dl = 77 + s * 4;
  [[9, lv === 5 ? dl - 6 : dl], [26, lv === 5 ? 47 : dl], [42, dl], [59, lv === 5 ? dl - 6 : dl]].forEach(function(p){ dot('df', p[0], p[1]); });
  [16, 34, 52].forEach(function(x){ dot('mf', x, 55 + s * 7 + (lv === 2 && x !== 34 ? 4 : 0)); });
  [12, 34, 56].forEach(function(x){ dot('fw', x, lv === 1 ? 50 + (x === 34 ? 0 : 3) : 27 + s * 7 + (lv === 2 && x !== 34 ? 6 : 0)); });
  return gdPitch('<path class="gd-lv-ref" d="M3 77H65"/>' + (lv !== 3 ? '<path class="gd-lv-ln" d="M3 ' + dl + 'H65"/>' : '') + dots, 'gd-pitch-lv');
}
// Indicator: {on (lit bar), items:[{name, text}] ×5, lo, hi (text at the blue / red end)}
GD_R.meter = function(b, q){
  return gdScalar(b, q, '<div class="gd-lvm">' + (b.lo ? '<div class="gd-lvm-e gd-lvm-lo">' + gdIn(b.lo) + '</div>' : '') + '<div class="gd-lvm-bar">' + b.items.map(function(it, i){
    return '<div class="gd-lvm-s gd-lv-c' + (i + 1) + (b.on === i + 1 ? ' on' : '') + '"><i></i><b>' + gdIn(it.name) + '</b>' + (it.text ? '<small>' + gdIn(it.text) + '</small>' : '') + '</div>';
  }).join('') + '</div>' + (b.hi ? '<div class="gd-lvm-e gd-lvm-hi">' + gdIn(b.hi) + '</div>' : '') + '</div>');
};
// Level cards with the team shape: items [{lv, name, alias, text, note}]
GD_R.levels = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-lvs">' + items.map(function(it){
    return '<div class="gd-lv gd-lv-c' + it.lv + '">' + gdLvPitch(it.lv) + '<div class="gd-lv-b"><div class="gd-lv-h">' + gdLvBar(it.lv) + '<b>' + gdIn(it.name) + '</b>' +
      (it.alias ? '<span class="gd-badge">' + gdIn(it.alias) + '</span>' : '') + '</div><p>' + gdIn(it.text) + '</p>' + gdLine('', '📝', '', it.note) + '</div></div>';
  }).join('') + '</div>';
};
// Situation → suggested level: items [{icon, q, lv:[a,b], pick, a, by}]
GD_R.lvuse = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-lvus">' + items.map(function(it){
    return '<div class="gd-lvu"><div class="gd-lvu-q"><span>' + (it.icon || '❓') + '</span><b>' + gdIn(it.q) + '</b></div><div class="gd-lvu-l">' + gdLvBar(it.lv[0], it.lv[1]) + '<span>' + gdIn(it.pick) + '</span></div>' +
      '<p>' + gdIn(it.a) + '</p>' + (it.by ? '<small class="gd-lvu-by">📎 ' + gdIn(it.by) + '</small>' : '') + '</div>';
  }).join('') + '</div>';
};
// ---------- Player attributes ----------
function gdPills(codes){
  return String(codes).split(/\s*,\s*/).map(function(p){ return '<span class="gd-pos gd-pos-' + (GD_PG[p] || 'x') + '">' + gdEsc(p) + '</span>'; }).join('');
}
// Rating colour tier (community colour scale): r <75, o 75–84, g 85–94, t 95+
function gdTier(v){ return v >= 95 ? 't' : v >= 85 ? 'g' : v >= 75 ? 'o' : 'r'; }
function gdDots(v, max){
  var d = '';
  for(var i = 1; i <= max; i++) d += '<i' + (i <= v ? ' class="on"' : '') + '></i>';
  return '<span class="gd-dots" style="--lv:' + (v / max).toFixed(2) + '">' + d + '</span>';
}
function gdLine(cls, ic, label, x){
  return x ? '<div class="gd-opt-l' + (cls ? ' ' + cls : '') + '"><span>' + ic + '</span><div>' + (label ? '<small>' + label + '</small>' : '') + gdIn(x) + '</div></div>' : '';
}
// Colour scale: items [{r:'75–84', w (bar share), c:'r'|'o'|'g'|'t', label, text}]
GD_R.tiers = function(b, q){
  return gdScalar(b, q, '<div class="gd-tiers"><div class="gd-tier-bar">' + b.items.map(function(t){
    return '<span class="gd-tc-' + t.c + '" style="flex:' + t.w + '">' + gdEsc(t.r) + '</span>';
  }).join('') + '</div><div class="gd-tier-ls">' + b.items.map(function(t){
    return '<div class="gd-tier-l gd-tc-' + t.c + '"><div><b>' + gdIn(t.label) + '</b><small>' + gdEsc(t.r) + '</small></div>' + (t.text ? '<p>' + gdIn(t.text) + '</p>' : '') + '</div>';
  }).join('') + '</div></div>');
};
// Attribute cards: items [{icon, name, alias, off (in-game text), real, myth, tip, pos:'CF,SS', w (Overall weight)}]
GD_R.attrs = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-attrs">' + items.map(function(a){
    return '<div class="gd-attr"><div class="gd-attr-h"><span class="gd-attr-ic">' + (a.icon || '📊') + '</span><div class="gd-attr-n"><b>' + gdIn(a.name) + '</b>' +
      (a.alias ? '<small>' + gdIn(a.alias) + '</small>' : '') + '</div>' + (a.pos ? gdPosPitch(a.pos) : '') + '</div>' +
      (a.off ? '<div class="gd-attr-off"><small>📜 ' + gdL('Mô tả trong game', 'In-game description') + '</small>' + gdIn(a.off) + '</div>' : '') +
      '<p>' + gdIn(a.real) + '</p>' + gdLine('bad', '❌', gdL('Hiểu lầm', 'Myth'), a.myth) + gdLine('ok', '💡', '', a.tip) +
      (a.pos || a.w ? '<div class="gd-attr-f">' + (a.pos ? '<span class="gd-pc-p">' + gdPills(a.pos) + '</span>' : '') + (a.w ? '<span class="gd-attr-w">⚖️ ' + gdIn(a.w) + '</span>' : '') + '</div>' : '') +
      '</div>';
  }).join('') + '</div>';
};
// Overall weights by position: items [{pos:'CB', w:[[stat, pct, label?]], more}]
GD_R.weights = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  var max = b.max || 21;
  return '<div class="gd-wts">' + items.map(function(it){
    return '<div class="gd-wt"><div class="gd-wt-h">' + gdPosPitch(it.pos) + '<span class="gd-pc-p">' + gdPills(it.pos) + '</span></div>' + it.w.map(function(r){
      return '<div class="gd-wt-r"><span>' + gdIn(r[0]) + '</span><i><em style="width:' + Math.min(100, r[1] / max * 100).toFixed(0) + '%"></em></i><b>' + gdEsc(r[2] || r[1] + '%') + '</b></div>';
    }).join('') + (it.more ? '<div class="gd-wt-m">+ ' + gdIn(it.more) + '</div>' : '') + '</div>';
  }).join('') + '</div>';
};
// Small scales: items [{icon, name, max, text, rows:[[value, meaning]], note}]
GD_R.scale = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-scs">' + items.map(function(s){
    return '<div class="gd-sc"><div class="gd-sc-h"><span>' + (s.icon || '🎚️') + '</span><b>' + gdIn(s.name) + '</b><span class="gd-badge">1–' + s.max + '</span></div>' +
      (s.text ? '<p>' + gdIn(s.text) + '</p>' : '') + (s.rows || []).map(function(r){
        return '<div class="gd-sc-r">' + gdDots(r[0], s.max) + '<b>' + r[0] + '</b><span>' + gdIn(r[1]) + '</span></div>';
      }).join('') + (s.note ? '<div class="gd-c-tip">💡 ' + gdIn(s.note) + '</div>' : '') + '</div>';
  }).join('') + '</div>';
};
// Condition arrows: items [{lv:5 (Top) … 1 (Terrible), name, text}]
GD_R.arrows = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-arws">' + items.map(function(a){
    return '<div class="gd-arw gd-arw-' + a.lv + '"><span class="gd-arw-i">' + gdArrow(a.lv) + '</span><b>' + gdIn(a.name) + '</b>' + (a.text ? '<small>' + gdIn(a.text) + '</small>' : '') + '</div>';
  }).join('') + '</div>';
};
// Player card: {name, pos, ovr, style, meta:[], groups:[{icon,title,stats:[[name,val]]}], small:[[name,val,max]], good, bad, notes:[], fit, foot}
GD_R.pcard = function(b, q){
  return gdScalar(b, q, '<div class="gd-pcard"><div class="gd-pcard-h"><div class="gd-pcard-o"><b>' + b.ovr + '</b><span class="gd-pc-p">' + gdPills(b.pos) + '</span></div>' +
    '<div class="gd-pcard-id"><b>' + gdEsc(b.name) + '</b><small>🎭 ' + gdIn(b.style) + '</small><div class="gd-chips">' + (b.meta || []).map(function(m){ return '<span class="gd-chipx">' + gdIn(m) + '</span>'; }).join('') + '</div></div>' +
    gdPosPitch(b.pos) + '</div><div class="gd-pcard-g">' + b.groups.map(function(g){
      return '<div class="gd-sbars"><h6>' + g.icon + ' ' + gdIn(g.title) + '</h6>' + g.stats.map(function(s){
        return '<div class="gd-sbar gd-tc-' + gdTier(s[1]) + '"><span>' + gdIn(s[0]) + '</span><i><em style="width:' + s[1] + '%"></em></i><b>' + s[1] + '</b></div>';
      }).join('') + '</div>';
    }).join('') + '</div>' +
    (b.small ? '<div class="gd-pcard-s">' + b.small.map(function(s){
      return '<div class="gd-pcard-sm"><small>' + gdIn(s[0]) + '</small>' + gdDots(s[1], s[2]) + '<b>' + s[1] + '/' + s[2] + '</b></div>';
    }).join('') + '</div>' : '') +
    '<div class="gd-pcard-r">' + gdLine('ok', '✅', gdL('Điểm mạnh', 'Strengths'), b.good) + gdLine('bad', '⚠️', gdL('Điểm yếu', 'Weaknesses'), b.bad) +
    (b.notes || []).map(function(n){ return gdLine('', '📝', '', n); }).join('') + gdLine('ok', '🎯', gdL('Phù hợp', 'Best fit'), b.fit) + '</div>' +
    (b.foot ? '<p class="gd-pcard-ft">' + gdIn(b.foot) + '</p>' : '') + '</div>');
};

// ---------- Player form ----------
// [rotation, name] per arrow level (5 = Top … 1 = Terrible).
var GD_ARW = { 5: [-90, 'Top'], 4: [-45, 'Good'], 3: [0, 'Normal'], 2: [45, 'Poor'], 1: [90, 'Terrible'] };
// Condition arrow as drawn in the game: block arrow turned by level. set 'e' = engine colour names (red → purple), else in-game colours (cyan → red).
function gdArrow(lv, set){
  var a = GD_ARW[lv] || GD_ARW[3];
  return '<svg class="gd-ga gd-ga-' + (set === 'e' ? 'e' : 'g') + lv + '" viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(' + a[0] + ' 12 12)">' +
    '<path class="gd-ga-b" d="M2.5 8.5h9V3.5L21.5 12l-10 8.5v-5h-9z"/><path class="gd-ga-h" d="M3.6 9.6h9V6.1l6.9 5.9H3.6z"/></g></svg>';
}
function gdNum(x){ return String(x).replace('.', gdL(',', '.')); }
function gdPct(m){
  var p = Math.round((m - 1) * 1000) / 10;
  return (p > 0 ? '+' : p < 0 ? '−' : '±') + gdNum(Math.abs(p)) + '%';
}
// In-match value: rounded down, capped 40–99 (engine research).
function gdMulV(base, m){ return Math.max(40, Math.min(99, Math.floor(base * m + 1e-9))); }
function gdSign(d){ return (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d); }
// Multiplier matrix (attribute × arrow / proficiency level):
// {cols:[{lv} | {k, c (tier colour), name}], groups:[{n, label, text, mul:[per col], stats:[names]}], first (1st column title),
//  base (slider start: cells show % + in-match value) | rows:[[name, group n, base]] (fixed player values), compact (one row per group)}
GD_R.amatrix = function(b, q){
  var grp = {}, nc = b.cols.length + (b.rows ? 2 : 1), body = '';
  b.groups.forEach(function(g){ grp[g.n] = g; });
  function cells(mul, base){
    return mul.map(function(m){
      var p = (m - 1) * 100, a = (0.1 + 0.45 * Math.min(1, Math.abs(p) / 20)).toFixed(2);
      var bg = p > 0.01 ? 'rgba(34,197,94,' + a + ')' : p < -0.01 ? 'rgba(239,68,68,' + a + ')' : '';
      var v = base != null ? gdMulV(base, m) : null, inner;
      if(b.rows) inner = '<b class="gd-amx-v gd-tc-' + gdTier(v) + '">' + v + '</b><small>' + gdSign(v - base) + '</small>';
      else inner = '<b>' + gdPct(m) + '</b>' + (base != null ? '<small data-m="' + m + '">→ ' + v + '</small>' : '');
      return '<td class="gd-amx-c"' + (bg ? ' style="background:' + bg + '"' : '') + '>' + inner + '</td>';
    }).join('');
  }
  if(b.rows){
    gdItems(b.rows, q).forEach(function(r){
      body += '<tr><td class="gd-tk">' + gdIn(r[0]) + ' <span class="gd-amx-n" title="' + gdEsc(gdT(grp[r[1]].label)) + '">' + r[1] + '</span></td>' +
        '<td class="gd-amx-c gd-amx-base"><b class="gd-amx-v gd-tc-' + gdTier(r[2]) + '">' + r[2] + '</b></td>' + cells(grp[r[1]].mul, r[2]) + '</tr>';
    });
  } else if(b.compact){
    b.groups.forEach(function(g){
      if(q && !gdHitX([g.label, g.text, g.stats], q)) return;
      body += '<tr><td class="gd-tk"><span class="gd-amx-n">' + g.n + '</span><b>' + gdIn(g.label) + '</b><div class="gd-amx-st">' + g.stats.map(function(s){ return gdIn(s); }).join(' · ') + '</div></td>' + cells(g.mul, b.base) + '</tr>';
    });
  } else {
    b.groups.forEach(function(g){
      var st = q && gdHitX([g.label, g.text], q) ? g.stats : gdItems(g.stats, q);
      if(!st.length) return;
      body += '<tr class="gd-amx-g"><td colspan="' + nc + '"><span class="gd-amx-n">' + g.n + '</span><b>' + gdIn(g.label) + '</b>' + (g.text ? '<small>' + gdIn(g.text) + '</small>' : '') + '</td></tr>' +
        st.map(function(s){ return '<tr><td class="gd-tk">' + gdIn(s) + '</td>' + cells(g.mul, b.base) + '</tr>'; }).join('');
    });
  }
  if(!body) return '';
  var head = '<thead><tr><th>' + gdIn(b.first || gdL('Chỉ số', 'Attribute')) + '</th>' + (b.rows ? '<th class="gd-amx-c">' + gdL('Gốc', 'Base') + '</th>' : '') +
    b.cols.map(function(c){
      return '<th class="gd-amx-c"><span class="gd-amx-hd">' + (c.lv ? gdArrow(c.lv) : '<i class="gd-amx-k gd-tc-' + c.c + '">' + gdEsc(c.k) + '</i>') +
        '<small>' + (c.lv ? GD_ARW[c.lv][1] : gdIn(c.name || c.k)) + '</small></span></th>';
    }).join('') + '</tr></thead>';
  var sl = b.base != null && !b.rows;
  var ctl = sl ? '<div class="gd-amx-ctl"><label class="gd-amx-on"><input type="checkbox" data-gd-amx-on' + (gdAmxOn ? ' checked' : '') + '>🧮 ' + gdL('Tính thử chỉ số trong trận', 'Try in-match values') + '</label>' +
    '<label class="gd-amx-sl">🎚️ ' + gdL('Chỉ số gốc', 'Base value') + ' <input type="range" min="40" max="99" value="' + b.base + '" data-gd-amx><b class="gd-amx-bv">' + b.base + '</b></label>' +
    '<span class="gd-amx-sl">' + gdL('Kéo để xem chỉ số trong trận (→, làm tròn xuống, chặn 40–99).', 'Drag to see the in-match value (→, rounded down, capped 40–99).') + '</span></div>' : '';
  return '<div class="gd-amx-box' + (b.cols.length < 3 ? ' gd-amx-s' : '') + (sl && !gdAmxOn ? ' gd-amx-off' : '') + '">' + ctl + '<div class="gd-amx-w"><table class="gd-amx' + (b.rows ? ' gd-amx-p' : '') + (b.compact ? ' gd-amx-cp' : '') + '">' + head + '<tbody>' + body + '</tbody></table></div></div>';
};
var gdAmxOn = false;
function gdAmxToggle(inp){
  gdAmxOn = inp.checked;
  document.querySelectorAll('#guidePage [data-gd-amx-on]').forEach(function(c){
    c.checked = gdAmxOn;
    var box = c.closest('.gd-amx-box');
    if(box) box.classList.toggle('gd-amx-off', !gdAmxOn);
  });
}
function gdAmxSlide(inp){
  var box = inp.closest('.gd-amx-box'), base = +inp.value;
  if(!box) return;
  box.querySelector('.gd-amx-bv').textContent = base;
  box.querySelectorAll('[data-m]').forEach(function(el){ el.textContent = '→ ' + gdMulV(base, +el.getAttribute('data-m')); });
}
// The five arrows with both colour schemes: items [{lv, name, text, pct, mc (myClub look), eng (engine colour name)}]
GD_R.arrowSets = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-asets">' + items.map(function(a){
    return '<div class="gd-aset gd-arw-' + a.lv + '"><div class="gd-aset-h"><span class="gd-arw-i">' + gdArrow(a.lv) + '</span><div><b>' + gdIn(a.name) + '</b><small>' + gdIn(a.text) + '</small></div></div>' +
      (a.pct ? '<div class="gd-aset-p">' + gdIn(a.pct) + '</div>' : '') +
      '<div class="gd-aset-r">' + gdArrow(a.lv) + '<div><small>🌐 myClub</small>' + gdIn(a.mc) + '</div></div>' +
      '<div class="gd-aset-r">' + gdArrow(a.lv, 'e') + '<div><small>🖥️ ' + gdL('Engine (offline)', 'Engine (offline)') + '</small>' + gdIn(a.eng) + '</div></div></div>';
  }).join('') + '</div>';
};
// Condition grade → arrows it allows: items [{g:'A', on:[levels], best (most likely level), text}]
GD_R.grades = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-grades">' + items.map(function(it){
    return '<div class="gd-grade"><span class="gd-grade-g gd-grade-' + it.g + '">' + it.g + '</span><div class="gd-grade-a">' + [5, 4, 3, 2, 1].map(function(lv){
      return '<span class="gd-grade-i' + (it.on.indexOf(lv) === -1 ? ' off' : '') + (it.best === lv ? ' hi' : '') + '" title="' + GD_ARW[lv][1] + '">' + gdArrow(lv) + '</span>';
    }).join('') + '</div><p>' + gdIn(it.text) + '</p></div>';
  }).join('') + '</div>';
};
// Ranking chips, best first: {items:['7','6',…], top, bot}
GD_R.order = function(b, q){
  var n = Math.max(1, b.items.length - 1);
  return gdScalar(b, q, '<div class="gd-order">' + (b.top ? '<small>⬆️ ' + gdIn(b.top) + '</small>' : '') + '<div class="gd-order-r">' + b.items.map(function(x, i){
    return (i ? '<i>›</i>' : '') + '<span style="--lv:' + (1 - i / n).toFixed(2) + '">' + gdIn(x) + '</span>';
  }).join('') + '</div>' + (b.bot ? '<small>⬇️ ' + gdIn(b.bot) + '</small>' : '') + '</div>');
};
// Stat formula: {result, base, layers:[{k, icon, name, text, dim, hl}], note}
GD_R.formula = function(b, q){
  function cls(l){ return (l.dim ? ' dim' : '') + (l.hl ? ' hl' : ''); }
  return gdScalar(b, q, '<div class="gd-fx"><div class="gd-fx-eq"><span class="gd-fx-t">' + gdIn(b.result) + '</span><i>=</i><span class="gd-fx-t gd-fx-base">' + gdIn(b.base) + '</span>' +
    b.layers.map(function(l){ return '<i>×</i><span class="gd-fx-k' + cls(l) + '">' + l.k + '</span>'; }).join('') + '</div><div class="gd-fx-ls">' + b.layers.map(function(l){
      return '<div class="gd-fx-l' + cls(l) + '"><span class="gd-fx-k' + cls(l) + '">' + l.k + '</span><span class="gd-fx-ic">' + l.icon + '</span><div><b>' + gdIn(l.name) + '</b>' + (l.text ? '<small>' + gdIn(l.text) + '</small>' : '') + '</div></div>';
    }).join('') + '</div>' + (b.note ? '<div class="gd-c-tip">📐 ' + gdIn(b.note) + '</div>' : '') + '</div>');
};
// Percentage bars: items [{icon, label, v (0–100), text}]
GD_R.bars = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-bars">' + items.map(function(it){
    return '<div class="gd-bar"><div class="gd-bar-h"><span>' + (it.icon || '') + '</span><b>' + gdIn(it.label) + '</b><em>' + it.v + '%</em></div><i><u style="width:' + it.v + '%"></u></i>' + (it.text ? '<small>' + gdIn(it.text) + '</small>' : '') + '</div>';
  }).join('') + '</div>';
};
// Worked multiplications: items [{icon, label, base, parts:[[label, multiplier]], note}]
GD_R.calc = function(b, q){
  var items = gdItems(b.items, q);
  if(!items.length) return '';
  return '<div class="gd-calcs">' + items.map(function(it){
    var v = it.base;
    it.parts.forEach(function(p){ v *= p[1]; });
    v = gdMulV(v, 1);
    return '<div class="gd-calc"><div class="gd-calc-h">' + (it.icon || '') + ' <b>' + gdIn(it.label) + '</b></div><div class="gd-calc-r">' +
      '<span class="gd-calc-n gd-tc-' + gdTier(it.base) + '"><small>' + gdL('Gốc', 'Base') + '</small><b>' + it.base + '</b></span>' + it.parts.map(function(p){
        return '<i>×</i><span class="gd-calc-m' + (p[1] < 1 ? ' dn' : p[1] > 1 ? ' up' : '') + '"><small>' + gdIn(p[0]) + '</small><b>' + gdNum(p[1]) + '</b></span>';
      }).join('') + '<i>=</i><span class="gd-calc-n gd-tc-' + gdTier(v) + '"><small>' + gdL('Trong trận', 'In match') + '</small><b>≈ ' + v + '</b></span></div>' +
      (it.note ? '<small class="gd-calc-x">' + gdIn(it.note) + '</small>' : '') + '</div>';
  }).join('') + '</div>';
};

// Source groups: {groups:[{icon,title,level:'hi'|'mid'|'lo',text,k:[keys]}]}
GD_R.links = function(b){
  return '<div class="gd-links">' + b.groups.map(function(g){
    return '<div class="gd-lk gd-lk-' + (g.level || 'mid') + '"><div class="gd-lk-h"><span>' + g.icon + '</span><b>' + gdIn(g.title) + '</b></div>' + (g.text ? '<p>' + gdIn(g.text) + '</p>' : '') +
      '<div class="gd-lk-l">' + g.k.map(function(k){
        var s = GD_SRC[k];
        return s ? '<a class="gd-src" href="' + gdEsc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + gdEsc(s[0]) + ' ↗</a>' : '';
      }).join('') + '</div></div>';
  }).join('') + '</div>';
};

// ---------- Parts ----------
function gdPart(id){ return window.GD_DATA[id]; }
function gdSubs(p){ return (p.subs || []).map(function(k){ return window.GD_DATA[k]; }); }
function gdSubIdx(id){
  var n = (gdPart(id).subs || []).length, i = +gdSub[id] || 0;
  return i >= 0 && i < n ? i : 0;
}
function gdData(){
  var d = window.GD_DATA;
  if(!d) return null;
  for(var i = 0; i < GD_ORDER.length; i++){
    var p = d[GD_ORDER[i]];
    if(!p) return null;
    for(var j = 0; p.subs && j < p.subs.length; j++) if(!d[p.subs[j]]) return null;
  }
  return d;
}
function gdLoad(){
  if(gdData()) return Promise.resolve();
  if(gdLoading) return gdLoading;
  var v = window.__pesAssetV || Math.floor(Date.now() / 60000);
  gdLoading = Promise.all(GD_FILES.map(function(f){
    return new Promise(function(res, rej){
      var s = document.createElement('script');
      s.src = 'assets/js/features/guide-data/' + f + '.js?v=' + v;
      s.onload = res;
      s.onerror = function(){ s.remove(); rej(new Error(f + '.js')); };
      document.head.appendChild(s);
    });
  })).then(function(){ if(!gdData()) throw new Error('GD_DATA'); })
    .then(function(){ gdLoading = null; gdErr = ''; }, function(e){ gdLoading = null; gdErr = String(e && e.message || e); throw e; });
  return gdLoading;
}

// Numbering: pre = part number ("3" → 3.1, 3.2…), '' (tab without parts → 1, 2…) or null (no numbers).
function gdSecNo(pre, si){ return pre == null ? '' : (pre ? pre + '.' : '') + (si + 1); }
function gdTabPre(id){ return id === 'sources' ? null : ''; }
function gdPartNo(subs, i){ return subs[i].ref ? null : String(i + 1); }
function gdTabKick(id){ return id === 'sources' ? gdL('Tham khảo', 'References') : gdL('Chương', 'Chapter') + ' ' + (GD_ORDER.indexOf(id) + 1); }
function gdPartKick(n){ return n ? gdL('Phần', 'Part') + ' ' + n : gdL('Tham khảo', 'References'); }

function gdSecsHtml(secs, idp, q, pre){
  var out = '';
  (secs || []).forEach(function(s, si){
    var no = gdSecNo(pre, si), whole = q && gdHitX([no, s.title], q);
    var body = gdBlocksHtml(s.blocks, whole ? '' : q);
    if(q && !whole && !body) return;
    out += '<section class="gd-card gd-sec" id="gd-' + idp + '-' + si + '"><h3 class="gd-sec-h">' + (s.icon ? '<span class="gd-sec-ic">' + s.icon + '</span>' : '') +
      (no ? '<span class="gd-num">' + no + '</span>' : '') + '<span class="gd-sec-t">' + gdIn(s.title) + '</span></h3>' + body + gdSrcHtml(s.src) + '</section>';
  });
  return out;
}
function gdToc(secs, idp, pre){
  if(!secs || secs.length < 2) return '';
  return '<nav class="gd-toc">' + secs.map(function(s, si){
    var no = gdSecNo(pre, si);
    return '<button type="button" class="gd-chip" data-gd-jump="gd-' + idp + '-' + si + '">' + (s.icon ? s.icon + ' ' : '') + (no ? '<b>' + no + '</b> ' : '') + gdIn(s.title) + '</button>';
  }).join('') + '</nav>';
}
function gdHead(o, cls){
  return '<div class="gd-ph' + (cls ? ' ' + cls : '') + '"><span class="gd-ph-ic">' + o.icon + '</span><div class="gd-ph-b">' +
    (o.kicker ? '<small>' + gdIn(o.kicker) + '</small>' : '') + '<h2>' + gdIn(o.title) + '</h2>' + (o.lead ? '<p>' + gdIn(o.lead) + '</p>' : '') + '</div></div>';
}
// prev / next: { a: 'data-gd-tab' | 'data-gd-sub', v, icon, title } or null
function gdPager(prev, next){
  function btn(o, dir){
    if(!o) return '<span></span>';
    return '<button type="button" class="gd-pg gd-pg-' + dir + '" ' + o.a + '="' + o.v + '"><small>' + (dir === 'p' ? '← ' + gdL('Trước', 'Previous') : gdL('Tiếp theo', 'Next') + ' →') + '</small><b>' + o.icon + ' ' + gdIn(o.title) + '</b></button>';
  }
  return '<nav class="gd-pager">' + btn(prev, 'p') + btn(next, 'n') + '</nav>';
}
function gdTabTitle(id){ var p = gdPart(id); return { a: 'data-gd-tab', v: id, icon: p.icon, title: p.tab }; }
function gdSubTitle(s, i){ return { a: 'data-gd-sub', v: i, icon: s.icon, title: s.short || s.title }; }

function gdPartHtml(id){
  var p = gdPart(id), oi = GD_ORDER.indexOf(id), html = gdHead({ icon: p.icon, kicker: gdTabKick(id), title: p.title, lead: p.lead });
  var prev = oi > 0 ? gdTabTitle(GD_ORDER[oi - 1]) : null, next = oi < GD_ORDER.length - 1 ? gdTabTitle(GD_ORDER[oi + 1]) : null;
  if(p.subs){
    var subs = gdSubs(p), si = gdSubIdx(id), s = subs[si], idp = id + '-' + si, pre = gdPartNo(subs, si);
    html += '<nav class="gd-subs">' + subs.map(function(x, i){
      return '<button type="button" class="gd-subb' + (i === si ? ' active' : '') + '" data-gd-sub="' + i + '"><span class="gd-subb-ic">' + x.icon + '</span><span class="gd-subb-t">' +
        '<small>' + gdPartKick(gdPartNo(subs, i)) + '</small>' + gdIn(x.short || x.title) + '</span></button>';
    }).join('') + '</nav>';
    if(si === 0 && p.intro) html += '<div class="gd-card gd-intro">' + gdBlocksHtml(p.intro, '') + '</div>';
    html += '<div class="gd-sub-body">' + gdHead({ icon: s.icon, kicker: gdPartKick(pre), title: s.title, lead: s.lead }, 'gd-ph-sub') +
      (s.intro ? '<div class="gd-card gd-intro">' + gdBlocksHtml(s.intro, '') + '</div>' : '') + gdToc(s.secs, idp, pre) + gdSecsHtml(s.secs, idp, '', pre) + '</div>';
    return html + gdPager(si > 0 ? gdSubTitle(subs[si - 1], si - 1) : prev, si < subs.length - 1 ? gdSubTitle(subs[si + 1], si + 1) : next);
  }
  html += (p.intro ? '<div class="gd-card gd-intro">' + gdBlocksHtml(p.intro, '') + '</div>' : '') + gdToc(p.secs, id, gdTabPre(id)) + gdSecsHtml(p.secs, id, '', gdTabPre(id));
  return html + gdPager(prev, next);
}

function gdSearchHtml(q){
  var html = '', n = 0;
  GD_ORDER.forEach(function(id){
    var p = gdPart(id);
    var subs = p.subs ? gdSubs(p) : null;
    var groups = subs
      ? subs.map(function(s, i){ var n = gdPartNo(subs, i); return { s: s, idp: id + '-' + i, pre: n, icon: s.icon, label: gdIn(p.tab) + ' · ' + gdPartKick(n) + ': ' + gdIn(s.title) }; })
      : [{ s: p, idp: id, pre: gdTabPre(id), icon: p.icon, label: gdIn(p.tab) + ' · ' + gdIn(p.title) }];
    groups.forEach(function(g){
      var body = gdSecsHtml(g.s.secs, g.idp, q, g.pre);
      if(!body) return;
      n += body.split('class="gd-card gd-sec"').length - 1;
      html += '<h2 class="gd-res-h"><span>' + g.icon + '</span>' + g.label + '</h2>' + body;
    });
  });
  return '<p class="gd-found">🔎 ' + (n ? n + gdL(' mục có kết quả', ' matching sections') : gdL('Không tìm thấy nội dung phù hợp.', 'Nothing found.')) + '</p>' + html;
}

// Highlight query matches in text nodes (diacritic-insensitive; per-char normalisation keeps indexes aligned).
function gdMark(root, q){
  if(!q || !root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], t;
  while((t = w.nextNode())) if(t.parentNode && !t.parentNode.closest('svg,kbd,.gd-found,.gd-res-h')) nodes.push(t);
  nodes.forEach(function(node){
    var s = node.nodeValue, norm = '';
    for(var i = 0; i < s.length; i++){ var c = gdNorm(s[i]); norm += c.length === 1 ? c : '\u0000'; }
    var idx = norm.indexOf(q);
    if(idx === -1) return;
    var frag = document.createDocumentFragment(), last = 0;
    while(idx !== -1){
      frag.appendChild(document.createTextNode(s.slice(last, idx)));
      var m = document.createElement('mark');
      m.className = 'gd-hl';
      m.textContent = s.slice(idx, idx + q.length);
      frag.appendChild(m);
      last = idx + q.length;
      idx = norm.indexOf(q, last);
    }
    frag.appendChild(document.createTextNode(s.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
}

// ---------- Page ----------
function gdTabsHtml(){
  var searching = !!gdQuery.trim();
  return '<div class="view-tabs sp-tabs gd-tabs">' + GD_ORDER.map(function(id){
    var p = gdPart(id);
    return '<button type="button" class="view-tab' + (id === gdTab && !searching ? ' active' : '') + '" data-gd-tab="' + id + '">' + p.icon + ' ' + gdIn(p.tab) + '</button>';
  }).join('') + gdBackHtml() + '</div>';
}
function gdBackHtml(){ return '<button type="button" class="view-tab sp-back" id="gdBack">← ' + gdL('Về mùa giải', 'Back to season') + '</button>'; }

function gdBodyHtml(){
  var q = gdNorm(gdQuery.trim());
  return q ? gdSearchHtml(q) : gdPartHtml(gdTab);
}

function gdRender(){
  var host = $('guidePage');
  if(!host || host.hidden) return;
  if(!gdData()){
    host.innerHTML = '<div class="view-tabs sp-tabs gd-tabs">' + gdBackHtml() + '</div><div class="gd-card gd-msg">' + (gdErr
      ? '❌ ' + gdEsc(gdL('Không tải được cẩm nang', 'Could not load the guide')) + ' (' + gdEsc(gdErr) + '). <button type="button" class="ghost" id="gdRetry">↻ ' + gdL('Thử lại', 'Retry') + '</button>'
      : '<span class="gd-spin">⚽</span> ' + gdL('Đang tải cẩm nang…', 'Loading the guide…')) + '</div>';
    if(!gdErr) gdLoad().then(gdRender, gdRender);
    return;
  }
  host.innerHTML = gdTabsHtml() +
    '<div class="sp-tools gd-tools"><input type="search" id="gdSearch" class="sp-search" placeholder="' + gdEsc(gdL('🔎 Tìm trong cẩm nang… (VD: jockey, 4-2-1-3, Gegenpress)', '🔎 Search the guide… (e.g. jockey, 4-2-1-3, Gegenpress)')) + '" value="' + gdEsc(gdQuery) + '"></div>' +
    '<div id="gdBody" class="gd-body">' + gdBodyHtml() + '</div>';
  gdMark($('gdBody'), gdNorm(gdQuery.trim()));
}

function gdRenderBody(){
  var body = $('gdBody');
  if(!body || !gdData()) return gdRender();
  body.innerHTML = gdBodyHtml();
  gdMark(body, gdNorm(gdQuery.trim()));
  var searching = !!gdQuery.trim();
  document.querySelectorAll('#guidePage [data-gd-tab]').forEach(function(b){
    if(b.closest('.gd-tabs')) b.classList.toggle('active', !searching && b.getAttribute('data-gd-tab') === gdTab);
  });
}

// New tab / sub-tab content starts at the top of the page.
function gdScrollTop(){
  if(window.scrollY > 0) window.scrollTo(0, 0);
}
function gdSetTab(id, sub){
  if(GD_ORDER.indexOf(id) === -1) return;
  gdTab = id;
  try { localStorage.setItem(GD_TAB_KEY, id); } catch(e){}
  if(sub != null){
    gdSub[id] = sub;
    try { localStorage.setItem(GD_SUB_KEY, JSON.stringify(gdSub)); } catch(e){}
  }
  gdQuery = '';
  var s = $('gdSearch');
  if(s) s.value = '';
  gdRenderBody();
  gdScrollTop();
}

function gdClick(e){
  var t = e.target;
  if(!t || !t.closest) return;
  var b;
  if((b = t.closest('[data-gd-tab]'))){ gdSetTab(b.getAttribute('data-gd-tab')); return; }
  if((b = t.closest('[data-gd-sub]'))){ gdSetTab(gdTab, +b.getAttribute('data-gd-sub') || 0); return; }
  if((b = t.closest('[data-gd-go]'))){
    var g = b.getAttribute('data-gd-go').split(':');
    gdSetTab(g[0], g[1] != null ? +g[1] : null);
    return;
  }
  if((b = t.closest('[data-gd-jump]'))){
    var el = document.getElementById(b.getAttribute('data-gd-jump'));
    if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if((b = t.closest('[data-gd-chk]'))){ b.classList.toggle('done'); return; }
  if(t.closest('#gdBack')){ closeGuidePage(); window.scrollTo(0, 0); return; }
  if(t.closest('#gdRetry')){ gdErr = ''; gdRender(); }
}

function openGuidePage(){
  var host = $('guidePage');
  if(!host) return;
  document.querySelectorAll('dialog[open]').forEach(function(d){ try { d.close(); } catch(e){} });
  if(typeof closeStatsPage === 'function') closeStatsPage(true);
  if(typeof closeAutoPage === 'function') closeAutoPage(true);
  if(!host._gdWired){
    host._gdWired = true;
    host.addEventListener('click', gdClick);
    host.addEventListener('keydown', function(e){ if(e.key === 'Enter' && e.target && e.target.hasAttribute && e.target.hasAttribute('data-gd-chk')) e.target.classList.toggle('done'); });
    host.addEventListener('input', function(e){
      if(e.target && e.target.id === 'gdSearch'){ gdQuery = e.target.value; gdRenderBody(); }
      else if(e.target && e.target.hasAttribute && e.target.hasAttribute('data-gd-amx')) gdAmxSlide(e.target);
      else if(e.target && e.target.hasAttribute && e.target.hasAttribute('data-gd-amx-on')) gdAmxToggle(e.target);
    });
  }
  host.hidden = false;
  document.body.classList.add('page-guide');
  if(typeof pesSeasonSelSync === 'function') pesSeasonSelSync();
  gdRender();
  window.scrollTo(0, 0);
}

// noSync: the caller refreshes the season UI itself (seasonSel change → refreshAll).
function closeGuidePage(noSync){
  var host = $('guidePage'), was = document.body.classList.contains('page-guide');
  if(host){ host.hidden = true; host.innerHTML = ''; }
  document.body.classList.remove('page-guide');
  if(was && !noSync && typeof pesSeasonSelSync === 'function') pesSeasonSelSync();
}

document.addEventListener('click', function(e){
  if(!e.target || !e.target.closest || !e.target.closest('#btnGuide')) return;
  if(document.body.classList.contains('page-guide')){ closeGuidePage(); window.scrollTo(0, 0); }
  else openGuidePage();
});

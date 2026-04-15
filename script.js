const FONTS = [
  // Sans Serif
  { name: "Roboto", family: "'Roboto', sans-serif", hint: "Neo-grotesque · 2011", cat: "sans-serif" },
  { name: "Open Sans", family: "'Open Sans', sans-serif", hint: "Humanist sans · 2011", cat: "sans-serif" },
  { name: "Lato", family: "'Lato', sans-serif", hint: "Humanist sans · 2010", cat: "sans-serif" },
  { name: "Montserrat", family: "'Montserrat', sans-serif", hint: "Geometric sans · 2011", cat: "sans-serif" },
  { name: "Oswald", family: "'Oswald', sans-serif", hint: "Alternate Gothic · 2011", cat: "sans-serif" },
  { name: "Source Sans 3", family: "'Source Sans 3', sans-serif", hint: "Realist sans · 2012", cat: "sans-serif" },
  { name: "Inter", family: "'Inter', sans-serif", hint: "Screen sans · 2017", cat: "sans-serif" },
  { name: "Poppins", family: "'Poppins', sans-serif", hint: "Geometric sans · 2014", cat: "sans-serif" },
  { name: "Work Sans", family: "'Work Sans', sans-serif", hint: "Grotesque · 2015", cat: "sans-serif" },
  { name: "Rubik", family: "'Rubik', sans-serif", hint: "Rounded solid · 2015", cat: "sans-serif" },
  // Serif (including Slab/Didone/etc for simplicity mapping to "serif")
  { name: "Merriweather", family: "'Merriweather', serif", hint: "Transitional serif · 2011", cat: "serif" },
  { name: "Playfair Display", family: "'Playfair Display', serif", hint: "Transitional display · 2011", cat: "serif" },
  { name: "Lora", family: "'Lora', serif", hint: "Contemporary serif · 2011", cat: "serif" },
  { name: "PT Serif", family: "'PT Serif', serif", hint: "Transitional serif · 2010", cat: "serif" },
  { name: "Noto Serif", family: "'Noto Serif', serif", hint: "Global serif · 2012", cat: "serif" },
  { name: "Crimson Text", family: "'Crimson Text', serif", hint: "Old-style serif · 2010", cat: "serif" },
  { name: "EB Garamond", family: "'EB Garamond', serif", hint: "Old-style serif · 2011", cat: "serif" },
  { name: "Libre Baskerville", family: "'Libre Baskerville', serif", hint: "Transitional serif · 2012", cat: "serif" },
  { name: "Bitter", family: "'Bitter', serif", hint: "Slab serif · 2011", cat: "serif" },
  { name: "Zilla Slab", family: "'Zilla Slab', serif", hint: "Slab serif · 2017", cat: "serif" },
  // Display
  { name: "Bebas Neue", family: "'Bebas Neue', display", hint: "All-caps display · 2010", cat: "display" },
  { name: "Lobster", family: "'Lobster', display", hint: "Script-like display · 2010", cat: "display" },
  { name: "Abril Fatface", family: "'Abril Fatface', display", hint: "Heavy titling · 2011", cat: "display" },
  { name: "Righteous", family: "'Righteous', display", hint: "Grid-based modular · 2011", cat: "display" },
  { name: "Carter One", family: "'Carter One', display", hint: "Casual display · 2011", cat: "display" },
  { name: "Russo One", family: "'Russo One', display", hint: "Constructivist display · 2011", cat: "display" },
  { name: "Fredoka", family: "'Fredoka', display", hint: "Rounded display · 2011", cat: "display" },
  { name: "Oleo Script", family: "'Oleo Script', display", hint: "Flowing display · 2012", cat: "display" },
  // Handwriting
  { name: "Pacifico", family: "'Pacifico', cursive", hint: "Brush script · 2011", cat: "handwriting" },
  { name: "Dancing Script", family: "'Dancing Script', cursive", hint: "Lively script · 2011", cat: "handwriting" },
  { name: "Caveat", family: "'Caveat', cursive", hint: "Handwritten · 2015", cat: "handwriting" },
  { name: "Satisfy", family: "'Satisfy', cursive", hint: "Brush script · 2011", cat: "handwriting" },
  { name: "Great Vibes", family: "'Great Vibes', cursive", hint: "Formal script · 2012", cat: "handwriting" },
  { name: "Kalam", family: "'Kalam', cursive", hint: "Handwritten · 2014", cat: "handwriting" },
  { name: "Sacramento", family: "'Sacramento', cursive", hint: "Mono-line script · 2012", cat: "handwriting" },
  { name: "Shadows Into Light", family: "'Shadows Into Light', cursive", hint: "Neat handwriting · 2011", cat: "handwriting" },
  // Monospace
  { name: "Roboto Mono", family: "'Roboto Mono', monospace", hint: "Neo-grotesque mono · 2015", cat: "monospace" },
  { name: "Space Mono", family: "'Space Mono', monospace", hint: "Geometric mono · 2016", cat: "monospace" },
  { name: "Fira Code", family: "'Fira Code', monospace", hint: "Programming mono · 2014", cat: "monospace" },
  { name: "Inconsolata", family: "'Inconsolata', monospace", hint: "Humanist mono · 2006", cat: "monospace" },
  { name: "Source Code Pro", family: "'Source Code Pro', monospace", hint: "Realist mono · 2012", cat: "monospace" },
  { name: "IBM Plex Mono", family: "'IBM Plex Mono', monospace", hint: "Corporate mono · 2017", cat: "monospace" },
  { name: "JetBrains Mono", family: "'JetBrains Mono', monospace", hint: "Developer mono · 2020", cat: "monospace" }
];

const WORDS = ["Sphinx","Glyphs","Quartz","Woven","Fjord","Epoch","Prism","Axiom","Nexus","Blend","Curve","Inkjet","Kerned","Layout","Origin","Weight","Ascend","Ligature","Modular","Stroke"];

const DIFF = {
  easy:   { time: 8000, choices: 4, label: "Easy", rounds: 10 },
  medium: { time: 6000, choices: 4, label: "Medium", rounds: 10 },
  hard:   { time: 4000, choices: 6, label: "Hard", rounds: 10 },
};

const THEME_KEY = 'font-duel-theme';
const MUTE_KEY = 'font-duel-mute';
const SFX_MASTER = 0.17;
const CHOICE_HOVER_MIN_MS = 100;

let diff = 'easy';
let state = {};
let lastChoiceHoverSfx = 0;
let isMuted = false;

let sfxCtx = null;
let sfxMaster = null;

function initMute() {
  const stored = localStorage.getItem(MUTE_KEY);
  isMuted = stored === 'true';
  updateMuteUI();
}

function updateMuteUI() {
  const btn = document.getElementById('sound-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', !isMuted ? 'true' : 'false');
    btn.setAttribute('aria-label', isMuted ? 'Unmute sound' : 'Mute sound');
    const vis = btn.querySelector('[aria-hidden="true"]');
    if (vis) vis.textContent = isMuted ? 'Sound OFF' : 'Sound ON';
  }
  if (sfxMaster) {
    sfxMaster.gain.value = isMuted ? 0 : SFX_MASTER;
  }
}

function toggleMute() {
  isMuted = !isMuted;
  localStorage.setItem(MUTE_KEY, isMuted ? 'true' : 'false');
  updateMuteUI();
}

function sfxEnsure() {
  if (!sfxCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    sfxCtx = new AC();
    sfxMaster = sfxCtx.createGain();
    sfxMaster.gain.value = isMuted ? 0 : SFX_MASTER;
    sfxMaster.connect(sfxCtx.destination);
  }
  return sfxCtx;
}

function sfxResume() {
  const ctx = sfxEnsure();
  return ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
}

function sfxEnv(gain, peak, attack, hold, decay, when) {
  const t = when ?? gain.context.currentTime;
  const min = 0.0001;
  const p = Math.max(peak, min * 2);
  gain.gain.cancelScheduledValues(t);
  gain.gain.setValueAtTime(min, t);
  gain.gain.exponentialRampToValueAtTime(p, t + attack);
  if (hold > 0) gain.gain.setValueAtTime(p, t + attack + hold);
  gain.gain.exponentialRampToValueAtTime(min, t + attack + hold + decay);
}

function sfxChoiceHover() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(920, t0);
    osc.frequency.exponentialRampToValueAtTime(640, t0 + 0.042);
    osc.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.32, 0.003, 0, 0.052, t0);
    osc.start(t0);
    osc.stop(t0 + 0.095);
  } catch (_) { /* noop */ }
}

function sfxDifficultyKey() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(255, t0);
    osc.frequency.exponentialRampToValueAtTime(168, t0 + 0.038);
    osc.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.2, 0.002, 0, 0.042, t0);
    osc.start(t0);
    osc.stop(t0 + 0.085);
  } catch (_) { /* noop */ }
}

function sfxLineFeed() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const o1 = sfxCtx.createOscillator();
    const g1 = sfxCtx.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(88, t0);
    o1.frequency.exponentialRampToValueAtTime(52, t0 + 0.11);
    o1.connect(g1);
    g1.connect(sfxMaster);
    sfxEnv(g1, 0.42, 0.006, 0, 0.13, t0);
    o1.start(t0);
    o1.stop(t0 + 0.19);

    const o2 = sfxCtx.createOscillator();
    const g2 = sfxCtx.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(300, t0 + 0.035);
    o2.frequency.exponentialRampToValueAtTime(455, t0 + 0.1);
    o2.connect(g2);
    g2.connect(sfxMaster);
    sfxEnv(g2, 0.14, 0.018, 0, 0.075, t0 + 0.035);
    o2.start(t0 + 0.035);
    o2.stop(t0 + 0.19);
  } catch (_) { /* noop */ }
}

function sfxRoundStart() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(350, t0);
    osc.frequency.exponentialRampToValueAtTime(600, t0 + 0.05);
    osc.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.12, 0.005, 0.02, 0.05, t0);
    osc.start(t0);
    osc.stop(t0 + 0.1);
  } catch (_) { /* noop */ }
}

function sfxCorrect() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const o1 = sfxCtx.createOscillator();
    const g1 = sfxCtx.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(523.25, t0);
    o1.connect(g1);
    g1.connect(sfxMaster);
    sfxEnv(g1, 0.3, 0.004, 0.012, 0.058, t0);
    o1.start(t0);
    o1.stop(t0 + 0.11);

    const o2 = sfxCtx.createOscillator();
    const g2 = sfxCtx.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(659.25, t0 + 0.05);
    o2.connect(g2);
    g2.connect(sfxMaster);
    sfxEnv(g2, 0.2, 0.004, 0.018, 0.068, t0 + 0.05);
    o2.start(t0 + 0.05);
    o2.stop(t0 + 0.19);
  } catch (_) { /* noop */ }
}

function sfxWrong() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const o = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(215, t0);
    o.frequency.exponentialRampToValueAtTime(125, t0 + 0.095);
    o.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.26, 0.005, 0, 0.095, t0);
    o.start(t0);
    o.stop(t0 + 0.14);
  } catch (_) { /* noop */ }
}

function sfxGameEnd() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    // Major chord: C, E, G, C
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      const osc = sfxCtx.createOscillator();
      const g = sfxCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(g);
      g.connect(sfxMaster);
      const tStart = t0 + i * 0.1;
      sfxEnv(g, 0.2, 0.02, 0.1, 0.4, tStart);
      osc.start(tStart);
      osc.stop(tStart + 0.6);
    });
  } catch (_) {}
}

function sfxToggleTheme() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, t0);
    osc.frequency.exponentialRampToValueAtTime(300, t0 + 0.05);
    osc.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.2, 0.005, 0.01, 0.05, t0);
    osc.start(t0);
    osc.stop(t0 + 0.1);
  } catch (_) {}
}

function sfxSoundOn() {
  if (isMuted) return;
  try {
    sfxEnsure();
    const t0 = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t0);
    osc.frequency.exponentialRampToValueAtTime(1200, t0 + 0.1);
    osc.connect(g);
    g.connect(sfxMaster);
    sfxEnv(g, 0.2, 0.02, 0.05, 0.1, t0);
    osc.start(t0);
    osc.stop(t0 + 0.2);
  } catch (_) {}
}

function animateNumber(element, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - (1 - progress) * (1 - progress);
    element.textContent = Math.floor(start + range * easeProgress);
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end;
    }
  }
  requestAnimationFrame(update);
}

function initTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  const theme = (stored === 'light' || stored === 'dark')
    ? stored
    : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.dataset.theme = theme;
  updateThemeToggleUi();
}

function persistTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.dataset.theme = theme;
  updateThemeToggleUi();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  persistTheme(next);
}

function updateThemeToggleUi() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isLight = document.documentElement.dataset.theme === 'light';
  btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  btn.setAttribute('aria-label', isLight ? 'Use dark theme' : 'Use light theme');
  const vis = btn.querySelector('[aria-hidden="true"]');
  if (vis) vis.textContent = isLight ? 'Dark' : 'Light';
}

function setDiff(btn, d) {
  diff = d;
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function shuffle(a) { return [...a].sort(() => Math.random() - 0.5); }

function show(id) {
  document.querySelectorAll('.screen').forEach(s => { s.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
}

function loadFonts(fontList) {
  const chunks = [];
  for (let i = 0; i < fontList.length; i += 15) {
    chunks.push(fontList.slice(i, i + 15));
  }
  chunks.forEach(chunk => {
    const families = chunk.map(f => `family=${f.name.replace(/ /g, '+')}`).join('&');
    const url = `https://fonts.googleapis.com/css2?${families}&display=swap`;
    if (!document.querySelector(`link[href="${url}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
    }
  });
}

function startGame(customDeck = null, customConfig = null) {
  void sfxResume().then(() => sfxLineFeed());
  const cfg = customConfig || DIFF[diff];
  const allFontsToLoad = customDeck || FONTS;
  
  loadFonts(allFontsToLoad);
  
  const deck = shuffle(allFontsToLoad).slice(0, cfg.rounds);
  
  state = { deck, wrongPoolList: allFontsToLoad, cfg, round: 0, score: 0, streak: 0, bestStreak: 0, history: [], timerInterval: null, startTime: null };
  show('game');
  nextRound(true);
}

function setTimerPhase(fill, pct) {
  fill.classList.remove('timer-ok', 'timer-warn', 'timer-danger');
  if (pct < 0.3) fill.classList.add('timer-danger');
  else if (pct < 0.55) fill.classList.add('timer-warn');
  else fill.classList.add('timer-ok');
}

function nextRound(isFirst = false) {
  if (state.round >= state.deck.length) { endGame(); return; }

  if (!isFirst) {
    void sfxResume().then(() => sfxRoundStart());
  }

  const font = state.deck[state.round];
  const word = WORDS[state.round % WORDS.length];

  const wrongPool = shuffle(state.wrongPoolList.filter(f => f.name !== font.name));
  const options = shuffle([font, ...wrongPool.slice(0, state.cfg.choices - 1)]);

  const cols = state.cfg.choices > 4 ? 3 : 2;
  document.getElementById('choices').style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  document.getElementById('hud-score').textContent = state.score;
  document.getElementById('hud-streak').textContent = state.streak;
  document.getElementById('round-badge').textContent = (state.round + 1) + ' / ' + state.deck.length;
  document.getElementById('specimen-word').textContent = word;
  
  // Apply family with a fallback
  document.getElementById('specimen-word').style.fontFamily = `"${font.name}", ${font.family}`;
  document.getElementById('specimen-meta').textContent = font.cat.toUpperCase();
  document.getElementById('feedback').textContent = '';
  document.getElementById('feedback').className = 'feedback-line';

  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  options.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.innerHTML = `<span class="c-name">${f.name}</span><span class="c-preview" style="font-family: '${f.name}', ${f.family}">${f.name}</span>`;
    btn.onclick = () => pick(f.name, font, btn);
    choicesEl.appendChild(btn);
  });

  clearInterval(state.timerInterval);
  const fill = document.getElementById('timer-fill');
  fill.style.transition = 'none';
  fill.style.width = '100%';
  fill.className = 'timer-fill timer-ok';
  state.startTime = Date.now();
  const dur = state.cfg.time;

  setTimeout(() => {
    fill.style.transition = `width ${dur}ms linear`;
    fill.style.width = '0%';
  }, 30);

  state.timerInterval = setInterval(() => {
    const elapsed = Date.now() - state.startTime;
    const pct = 1 - elapsed / dur;
    setTimerPhase(fill, pct);
    if (elapsed >= dur) { timeUp(font); }
  }, 80);
}

function pick(chosen, font, btn) {
  clearInterval(state.timerInterval);
  const elapsed = Date.now() - state.startTime;
  const correct = chosen === font.name;
  document.querySelectorAll('.choice').forEach(b => { b.disabled = true; });

  if (correct) {
    void sfxResume().then(() => sfxCorrect());
    btn.classList.add('correct');
    const speedBonus = Math.round(Math.max(0, 50 * (1 - elapsed / state.cfg.time)));
    const streakBonus = state.streak >= 2 ? (state.streak + 1) * 10 : 0;
    const pts = 100 + speedBonus + streakBonus;
    state.score += pts;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    const fb = document.getElementById('feedback');
    fb.className = 'feedback-line good';
    let msg = `+${pts} pts`;
    if (speedBonus > 0) msg += ` (speed +${speedBonus})`;
    if (streakBonus > 0) msg += ` (streak +${streakBonus})`;
    fb.textContent = msg;
    state.history.push({ font: font.name, correct: true, time: elapsed, pts });
  } else {
    void sfxResume().then(() => sfxWrong());
    btn.classList.add('wrong');
    document.querySelectorAll('.choice').forEach(b => {
      if (b.querySelector('.c-name').textContent === font.name) b.classList.add('reveal');
    });
    state.streak = 0;
    const fb = document.getElementById('feedback');
    fb.className = 'feedback-line bad';
    fb.textContent = `That was ${font.name} — ${font.hint}`;
    state.history.push({ font: font.name, correct: false, time: elapsed, pts: 0 });
  }

  document.getElementById('hud-score').textContent = state.score;
  document.getElementById('hud-streak').textContent = state.streak;
  state.round++;
  setTimeout(nextRound, 1500);
}

function timeUp(font) {
  clearInterval(state.timerInterval);
  void sfxResume().then(() => sfxWrong());
  document.querySelectorAll('.choice').forEach(b => {
    b.disabled = true;
    if (b.querySelector('.c-name').textContent === font.name) b.classList.add('reveal');
  });
  state.streak = 0;
  document.getElementById('hud-streak').textContent = 0;
  const fb = document.getElementById('feedback');
  fb.className = 'feedback-line bad';
  fb.textContent = `Time — it was ${font.name}`;
  state.history.push({ font: font.name, correct: false, time: state.cfg.time, pts: 0 });
  state.round++;
  setTimeout(nextRound, 1500);
}

function endGame() {
  const correct = state.history.filter(h => h.correct).length;
  const ranks = ['Needs practice', 'Getting sharper', 'Decent eye', 'Sharp eye', 'Type savant', 'Fontographer'];
  const rank = ranks[Math.min(Math.floor(correct / 2), ranks.length - 1)];

  const scoreEl = document.getElementById('final-score');
  scoreEl.textContent = '0';
  animateNumber(scoreEl, 0, state.score, 1800);

  if (!isMuted) {
    void sfxResume().then(() => sfxGameEnd());
  }

  document.getElementById('final-correct').textContent = correct + ' / ' + state.deck.length + ' correct';

  document.getElementById('final-rank').innerHTML = `<strong>${rank}</strong> · ${state.cfg.label} mode · best streak ${state.bestStreak}`;

  const bd = document.getElementById('breakdown');
  bd.innerHTML = '';
  state.history.forEach(h => {
    const row = document.createElement('div');
    row.className = 'b-row';
    const secs = (h.time / 1000).toFixed(1);
    row.innerHTML = `<div class="b-dot ${h.correct ? 'ok' : 'bad'}"></div><div class="b-font">${h.font}</div><div class="b-time">${secs}s</div><div class="b-pts">${h.correct ? '+' + h.pts : '—'}</div>`;
    bd.appendChild(row);
  });

  document.getElementById('sc-score-val').textContent = state.score;
  document.getElementById('sc-diff-label').textContent = state.cfg.label + ' mode';

  const dots = document.getElementById('sc-dots');
  dots.innerHTML = '';
  state.history.forEach(h => {
    const d = document.createElement('div');
    d.className = 'sc-dot ' + (h.correct ? 'ok' : 'bad');
    dots.appendChild(d);
  });

  const taglines = [
    `${correct}/${state.deck.length} correct. ${state.bestStreak > 3 ? state.bestStreak + '-streak achieved' : 'keep practicing'}.`,
    `scored ${state.score} pts on ${state.cfg.label.toLowerCase()}. can you beat it?`,
    `${correct} fonts identified. ${state.deck.length - correct} mysteries remain.`,
  ];
  document.getElementById('sc-tagline').innerHTML = taglines[correct % taglines.length].replace(/(\d+)/g, `<span class="sc-tag-accent">$1</span>`);

  document.getElementById('copy-btn').textContent = 'Copy score card';
  document.getElementById('copy-btn').classList.remove('copied');

  show('results');
}

function copyScore() {
  const correct = state.history.filter(h => h.correct).length;
  const dots = state.history.map(h => h.correct ? '🟩' : '⬛').join('');
  const text = `Font Duel — ${state.cfg.label} mode\n${state.score} pts · ${correct}/${state.deck.length} correct\n${dots}\nfont-duel.app`;

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-btn');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy score card';
      btn.classList.remove('copied');
    }, 2000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMute();

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    void sfxResume().then(() => sfxToggleTheme());
    toggleTheme();
  });
  
  document.getElementById('sound-toggle')?.addEventListener('click', () => {
    void sfxResume();
    toggleMute();
    if (!isMuted) {
      sfxSoundOn();
    }
  });

  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.diff;
      if (!d) return;
      if (d !== diff) {
        void sfxResume().then(() => sfxDifficultyKey());
      }
      setDiff(btn, d);
    });
  });

  document.getElementById('choices')?.addEventListener('pointerenter', (e) => {
    const target = e.target;
    const btn = target && typeof target.closest === 'function' ? target.closest('button.choice') : null;
    if (!btn || btn.disabled) return;
    const now = Date.now();
    if (now - lastChoiceHoverSfx < CHOICE_HOVER_MIN_MS) return;
    lastChoiceHoverSfx = now;
    void sfxResume().then(() => sfxChoiceHover());
  }, true);

  document.getElementById('btn-start')?.addEventListener('click', () => startGame());
  document.getElementById('btn-play-again')?.addEventListener('click', () => {
    if(state.cfg && state.cfg.label === "Custom") {
      startGame(state.wrongPoolList, state.cfg);
    } else {
      startGame();
    }
  });
  
  document.getElementById('btn-change-diff')?.addEventListener('click', () => show('start'));
  document.getElementById('copy-btn')?.addEventListener('click', copyScore);
  
  // Custom Game logic
  document.getElementById('btn-custom-game')?.addEventListener('click', () => {
    show('custom');
  });
  
  document.getElementById('custom-rounds')?.addEventListener('input', (e) => {
    document.getElementById('custom-rounds-val').textContent = e.target.value;
  });
  
  document.getElementById('btn-start-custom')?.addEventListener('click', () => {
    const checkedBoxes = Array.from(document.querySelectorAll('#chk-group-cat input:checked'));
    if (checkedBoxes.length === 0) {
      alert("Please select at least one font category.");
      return;
    }
    const cats = checkedBoxes.map(el => el.value);
    const pool = FONTS.filter(f => cats.includes(f.cat));
    const customChoicesCount = Math.max(2, Math.min(6, pool.length));
    
    if (pool.length < customChoicesCount) {
      alert("Not enough fonts in the selected categories. Please select more.");
      return;
    }
    
    const maxRounds = parseInt(document.getElementById('custom-rounds').value, 10);
    const resolvedRounds = Math.min(maxRounds, pool.length);
    
    startGame(pool, { time: 8000, choices: customChoicesCount, label: "Custom", rounds: resolvedRounds });
  });
});

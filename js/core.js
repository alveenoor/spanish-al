/* Storage, scheduling, answer checking and speech. No page rendering here. */
const Core = (() => {
  const KEY = 'spanish-a1';
  const HOURS = 119;
  const fresh = () => ({ v: 1, settings: { minutes: 60, variant: 'es', rate: 0.85, newPerDay: 18, voice: '' }, days: {}, cards: {}, custom: [], writing: {}, checks: {}, misses: {}, newLog: { day: 0, n: 0 }, log: {}, reads: {}, saved: 0 });
  let storageOk = true;

  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  /* Accepts only known fields of the right type, so a damaged file can't break the app. */
  function clean(raw) {
    if (!isObj(raw) || raw.v !== 1 || !isObj(raw.cards) || !isObj(raw.days)) return null;
    const s = fresh();
    for (const k of ['days', 'writing', 'checks', 'misses', 'log', 'reads']) if (isObj(raw[k])) s[k] = raw[k];
    for (const [id, c] of Object.entries(raw.cards)) if (isObj(c) && [c.due, c.ivl, c.ease].every(Number.isFinite)) s.cards[id] = c;
    if (Array.isArray(raw.custom)) s.custom = raw.custom.filter(c => isObj(c) && ['id', 'es', 'en'].every(k => typeof c[k] === 'string'));
    if (isObj(raw.newLog) && Number.isFinite(raw.newLog.day) && Number.isFinite(raw.newLog.n)) s.newLog = raw.newLog;
    const r = isObj(raw.settings) ? raw.settings : {}, num = (k, lo, hi) => { if (Number.isFinite(r[k])) s.settings[k] = Math.min(hi, Math.max(lo, r[k])); };
    num('minutes', 15, 240); num('rate', 0.5, 1.2); num('newPerDay', 0, 100);
    if (r.variant === 'la') s.settings.variant = 'la';
    if (typeof r.voice === 'string') s.settings.voice = r.voice;
    s.saved = Number.isFinite(raw.saved) ? raw.saved : 0;
    return s;
  }
  let S = fresh();
  try {
    const t = localStorage.getItem(KEY);
    if (t) { const c = clean(JSON.parse(t)); if (c) S = c; else localStorage.setItem(KEY + '-damaged', t); }
  } catch (e) {
    try { const t = localStorage.getItem(KEY); if (t) localStorage.setItem(KEY + '-damaged', t); } catch (_) { storageOk = false; }
  }
  function save() {
    S.saved = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch (e) { storageOk = false; }
    return storageOk;
  }

  /* Local calendar day as a number, so "tomorrow" starts at local midnight. */
  const today = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const V = s => String(s).replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)\]\]/g, (_, a, b) => S.settings.variant === 'la' ? b : a);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ---- spaced repetition ---- grade: 0 again, 1 hard, 2 good, 3 easy */
  function schedule(c, grade, day) {
    c = c ? { ...c } : { ivl: 0, ease: 2.3, reps: 0, lapses: 0 };
    if (grade === 0) { if (c.ivl > 0) c.lapses = (c.lapses || 0) + 1; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 0; c.due = day; }
    else {
      if (c.ivl < 1) c.ivl = grade === 3 ? 4 : 1;
      else {
        const mult = grade === 1 ? 1.2 : grade === 2 ? c.ease : c.ease * 1.3;
        c.ivl = Math.min(365, Math.max(c.ivl + 1, Math.round(c.ivl * mult)));
        c.ease = Math.max(1.3, c.ease + (grade === 1 ? -0.15 : grade === 3 ? 0.1 : 0));
      }
      c.due = day + c.ivl;
    }
    c.reps = (c.reps || 0) + 1; c.last = day;
    return c;
  }
  const lessonDone = id => !!(S.days[id] && (S.days[id].lesson || S.days[id].tested));
  function items() {
    const out = [];
    for (const l of COURSE.lessons) if (lessonDone(l.id)) l.cards.forEach((c, i) => out.push({ id: `${l.id}.${i}`, es: V(c[0]), en: V(c[1]) }));
    return out.concat(S.custom);
  }
  function queue(day = today()) {
    const due = [], recog = [], prod = [];
    for (const it of items()) for (const dir of ['r', 'p']) {
      const id = `${it.id}:${dir}`, c = S.cards[id], x = { ...it, card: id, dir };
      if (c) { if (c.due <= day) due.push(x); }
      else if (dir === 'r') recog.push(x);
      else { const r = S.cards[`${it.id}:r`]; if (r && r.ivl >= 1 && r.last < day) prod.push(x); }
    }
    due.sort((a, b) => S.cards[a.card].due - S.cards[b.card].due);
    const waiting = recog.length + prod.length, used = S.newLog.day === day ? S.newLog.n : 0;
    const news = prod.concat(recog).slice(0, Math.max(0, S.settings.newPerDay - used));
    return { due, news, all: due.concat(news), waiting };
  }
  function grade(card, g, day = today()) {
    if (!S.cards[card]) { if (S.newLog.day !== day) S.newLog = { day, n: 0 }; S.newLog.n++; }
    S.cards[card] = schedule(S.cards[card], g, day);
    S.log[day] = (S.log[day] || 0) + 1;
    save();
  }

  /* ---- pace ---- */
  const isDone = l => !!(S.days[l.id] && (S.days[l.id].finished || S.days[l.id].tested));
  const doneCount = () => COURSE.lessons.filter(l => l.week && isDone(l)).length; /* First steps (week 0) comes on top of the course days */
  function finishDate(from = new Date()) {
    const hours = HOURS * (1 - doneCount() / COURSE.totalDays), days = Math.ceil(hours * 60 / S.settings.minutes) + COURSE.lessons.filter(l => !l.week && !isDone(l)).length;
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
    return { days, date: d };
  }

  /* ---- answers ---- */
  const norm = s => String(s).normalize('NFC').toLowerCase().replace(/[¿?¡!.,;:"“”'’…]/g, ' ').replace(/\s+/g, ' ').trim();
  const bare = s => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function check(input, answers) {
    const list = answers.map(V);
    if (!norm(input)) return { ok: false };
    if (list.some(a => norm(a) === norm(input))) return { ok: true };
    const near = list.find(a => bare(a) === bare(input));
    return near ? { ok: true, accent: near } : { ok: false };
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---- speech ---- */
  const synth = window.speechSynthesis;
  let turn = 0;
  const voices = () => synth ? synth.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang)) : [];
  function voice() {
    const vs = voices(), chosen = vs.find(v => v.voiceURI === S.settings.voice);
    if (chosen) return chosen;
    const pref = S.settings.variant === 'la' ? ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR'] : ['es-ES'];
    const code = v => v.lang.replace('_', '-');
    for (const p of pref) { const m = vs.filter(v => code(v) === p); if (m.length) return m.find(v => /natural/i.test(v.name)) || m[0]; }
    return vs[0] || null;
  }
  /* 'none' = this device has voices but no Spanish one; never read Spanish with an English voice. */
  const speechState = () => !synth ? 'none' : voices().length ? 'ok' : synth.getVoices().length ? 'none' : 'unknown';
  function stop() { turn++; if (synth) synth.cancel(); }
  function say(list, onLine) {
    if (speechState() === 'none') return Promise.resolve(false);
    stop();
    const mine = turn, lines = Array.isArray(list) ? list : [list];
    return new Promise(done => {
      const next = i => {
        if (mine !== turn) return done(true);
        if (i >= lines.length) { if (onLine) onLine(-1); return done(true); }
        const l = typeof lines[i] === 'string' ? { text: lines[i] } : lines[i];
        const u = new SpeechSynthesisUtterance(l.text.replace(/\s\/\s/g, '. ')), v = voice();
        if (v) u.voice = v;
        u.lang = v ? v.lang.replace('_', '-') : S.settings.variant === 'la' ? 'es-MX' : 'es-ES';
        u.rate = l.rate || S.settings.rate; u.pitch = l.pitch || 1;
        u.onend = () => next(i + 1);
        u.onerror = e => done(e.error === 'canceled' || e.error === 'interrupted');
        window.__utterance = u; /* keep a reference: some browsers drop onend without it */
        if (onLine) onLine(i);
        synth.speak(u);
      };
      next(0);
    });
  }
  return { get S() { return S; }, set S(x) { S = x; }, get storageOk() { return storageOk; }, fresh, clean, save, today, V, esc, schedule, queue, grade, items, lessonDone, isDone, doneCount, finishDate, norm, check, shuffle, voices, voice, speechState, say, stop };
})();

{
const { V, esc, today, say } = Core;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const lesson = id => COURSE.lessons.find(l => l.id === id);
const S = () => Core.S;
let cleanup = null, keys = null, toastTimer, installEvent = null;

/* ---- helpers ---- */
function toast(html, ms = 3500) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), ms); }
const plain = s => V(s).replace(/\*/g, '').replace(/<[^>]+>/g, '');
/* Course markup to HTML. Only for the app's own content, never for user text. */
const md = s => V(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, (_, t) => `<span role="button" tabindex="0" class="es" lang="es" data-say="${esc(t)}">${t}</span>`);
const mdq = s => V(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i lang="es">$1</i>');
async function speak(x, cb) {
  const ok = await say(x, cb);
  if (!ok) toast(Core.speechState() === 'none' ? 'No Spanish voice on this device. See <a href="#/more">More</a> for how to add one.' : 'The audio didn’t play. Check your connection or voice settings.', 6000);
  return ok;
}
const back = (href, label) => `<a class="back" href="${href}">← ${label}</a>`;
const accents = '<div class="accents">' + 'á é í ó ú ü ñ ¿ ¡'.split(' ').map(c => `<button type="button" data-char="${c}" aria-label="Insert ${c}">${c}</button>`).join('') + '</div>';
const current = () => COURSE.lessons.find(l => l.first && !Core.isDone(l));
const unitName = n => n ? `Unit ${n}` : 'First steps';
const lastUnit = () => COURSE.weeks.at(-1).n;
/* The optional mock test that belongs to a unit, offered once its last day is reached. */
const mockLink = n => COURSE.mocks[n] ? `<p class="tip"><b>Optional:</b> <a href="#/mock/${n}">${COURSE.mocks[n].title}</a>${S().checks['mock' + n] ? `. Your best score: ${S().checks['mock' + n].best} of 100` : ''}</p>` : '';
const fmt = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* A unit's drawing (see art.js). Decorative, so screen readers skip it. */
const pic = n => ART[n] ? `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${ART[n]}</svg>` : '';
const hero = (n, top, title, text) => `<header class="hero"><div><p>${top}</p><h1>${title}</h1><p>${text}</p></div>${pic(n)}</header>`;
const applyTheme = () => { document.documentElement.dataset.theme = S().settings.theme; };

/* ---- today ---- */
function viewToday() {
  const l = current();
  const store = Core.storageOk ? '' : '<p class="note">This browser is blocking storage, so progress won’t be kept. Leave private browsing or allow site data.</p>';
  if (l) return todayFirst(l, store);
  app.innerHTML = `${hero('end', `All ${COURSE.lessons.length} days`, 'The course is finished', '¡Enhorabuena! Keep your flashcards going, read the texts under Read, and talk to people as often as you can.')}${store}
  <p><a class="btn" href="#/cards">Review cards (${Core.queue().all.length})</a></p>${mockLink(lastUnit())}<p>You can repeat any day from <a href="#/lessons">Lessons</a>.</p>`;
}

/* ---- shared pieces ---- */
const examples = list => `<ul class="ex">${list.map(e => `<li>${md('*' + e[0] + '*')}<span>${V(e[1])}</span></li>`).join('')}</ul>`;
const recall = list => `<ul class="ex recall">${list.map(([q, es]) => `<li><span>${V(q)}</span><details data-hear="${esc(V(es))}"><summary>Say it, then check</summary>${md('*' + es + '*')}</details></li>`).join('')}</ul>`;
const wireRecall = () => $$('[data-hear]').forEach(x => x.ontoggle = () => { if (x.open) speak(x.dataset.hear); });
const talk = (lines, hide) => `<ol class="talk ${hide}">${lines.map((x, i) => `<li${x.who ? ` class="${x.who === 'B' ? 'b' : 'a'}"` : ''}>${x.who ? `<b>${x.who}</b>` : ''}<div><button class="es" lang="es" data-line="${i}">${x.text}</button><span class="tr">${x.en}</span></div></li>`).join('')}</ol>`;
const sceneLines = l => l.dialogue.lines.map(x => ({ who: x[0], text: V(x[1]), en: V(x[2]), pitch: x[0] === 'A' ? 1.1 : 0.85 }));
const toggle = (k, on) => `<button class="btn quiet" id="${k}" aria-pressed="${on}">${on ? 'Hide' : 'Show'} ${k === 'es' ? 'Spanish' : 'English'}</button>`;
function wireTalk(lines) {
  const box = $('.talk'), hi = i => $$('.talk li').forEach((li, k) => li.classList.toggle('now', k === i));
  for (const k of ['es', 'en']) if ($('#' + k)) $('#' + k).onclick = e => { const off = box.classList.toggle('hide-' + k); e.target.textContent = `${off ? 'Show' : 'Hide'} ${k === 'es' ? 'Spanish' : 'English'}`; e.target.setAttribute('aria-pressed', !off); };
  $$('[data-line]').forEach(b => b.onclick = () => speak(lines[+b.dataset.line]));
  return hi;
}

/* ---- short days: First steps and the units (see first.js and days1.js) ---- */
const FIRST = { warm: ['Warm up', 'Phrases from earlier days', 3], learn: ['New phrases', 'One at a time: listen, then say it', 6], ear: ['By ear', 'Understand it without seeing it', 3], scene: ['A tiny conversation', 'Made only of phrases you know', 5], swap: ['Change it', 'Say something new with what you know', 4], read: ['Read aloud', 'A few lines, no new words', 4], write: ['Write a little', 'A few lines of your own', 4], story: ['A real story', 'By a human author, with its hard words first', 6], recall: ['From memory', 'Say each phrase, then check', 4] };
const isReview = l => !l.first.length;
function firstSteps(l) {
  const warm = l.week ? true : l.day > 1 && !isReview(l);
  return [warm && 'warm', !isReview(l) && 'learn', 'ear', 'scene', l.swaps && 'swap', l.read && 'read', l.practice && 'write', l.story && 'story', (!l.week || isReview(l)) && 'recall'].filter(Boolean);
}
const firstLeft = l => firstSteps(l).filter(k => !((S().days[l.id] || {}).steps || {})[k]);
const weekLessons = l => COURSE.lessons.filter(x => x.week === l.week);
const dayName = l => `${unitName(l.week)}, day ${l.day} of ${weekLessons(l).length}`;
/* Today's phrases, or on a review day everything since the last review. */
function dayPhrases(l) {
  if (!isReview(l)) return l.first;
  const out = []; for (let i = COURSE.lessons.indexOf(l) - 1; i >= 0 && COURSE.lessons[i].first.length; i--) out.unshift(...COURSE.lessons[i].first);
  return out;
}
function firstList(l) {
  const left = firstLeft(l);
  return `<ol class="tasks">${firstSteps(l).map(k => { const done = !left.includes(k); return `<li class="${done ? 'done' : ''}"><a href="#/day/${l.id}/${k}"><span class="tick" aria-hidden="true">${done ? '✓' : ''}</span><span><b>${FIRST[k][0]}</b><small>${FIRST[k][1]}</small></span><span class="min">${done ? 'Done' : FIRST[k][2] + ' min'}</span></a></li>`; }).join('')}</ol>`;
}
/* The learner's name and place, used in the phrases. Stored only on this device. */
const aboutForm = () => { const s = S().settings, f = (id, label, v, hint) => `<label for="${id}">${label}</label><input id="${id}" maxlength="30" autocomplete="off" spellcheck="false" value="${esc(v)}" placeholder="${hint}">`;
  return `${f('me', 'Your name', s.name, 'Alex')}${f('from', 'Where you’re from', s.placeEn, 'Bangladesh')}${f('desde', 'The same place in Spanish, if it’s different', s.place, 'Bangladés')}<p><button class="btn" id="saveme">Save</button></p>`; };
function wireAbout(then) {
  $('#saveme').onclick = () => {
    const s = S().settings; s.name = Core.plainName($('#me').value); s.placeEn = Core.plainName($('#from').value); s.place = Core.plainName($('#desde').value); s.asked = true;
    if (Core.save()) then(); else toast('That couldn’t be saved: this browser’s storage is full or blocked.', 8000);
  };
}
function todayFirst(l, store) {
  const steps = firstSteps(l), left = firstLeft(l), prev = COURSE.lessons[COURSE.lessons.indexOf(l) - 1], early = prev && S().days[prev.id] && S().days[prev.id].finished === today();
  const rest = l.week < lastUnit() ? `Skip to unit ${l.week + 1}` : 'Skip the rest of this unit';
  const mins = steps.reduce((n, k) => n + FIRST[k][2], 0), count = l.first.length;
  app.innerHTML = `${hero(l.week, dayName(l), l.title, l.can)}${store}
  ${early ? '<p class="good">You’ve finished today’s work. Stop here, or carry on if you’d like more.</p>' : ''}
  <p>${count ? `${count} new phrases` : 'Nothing new today'}, about ${mins} minutes.</p>${firstList(l)}
  <p><a class="btn big" href="#/day/${l.id}/${left[0]}">${left.length < steps.length ? 'Continue' : 'Start'}</a></p>
  ${S().settings.asked ? '' : `<section class="about"><h2>Make the phrases yours</h2><p>The app can use your name and country instead of “Alex” and “Bangladesh”. They stay on this device and in any progress file you save.</p>${aboutForm()}<p><button class="btn quiet" id="later">Keep the examples</button></p></section>`}
  ${l.extra ? `<p class="muted">More time today? <a href="${l.extra[1]}" target="_blank" rel="noopener">${l.extra[0]}</a> (needs internet)</p>` : ''}
  ${l.day === weekLessons(l).length ? mockLink(l.week) : l.day === 1 ? mockLink(l.week - 1) : ''}<p><button class="btn quiet" id="skip">Skip this day</button> <button class="btn quiet" id="skipall">${rest}</button></p>`;
  if (!S().settings.asked) { wireAbout(route); $('#later').onclick = () => { S().settings.asked = true; Core.save(); route(); }; }
  const skip = list => { list.forEach(x => { const d = S().days[x.id] = S().days[x.id] || {}; if (!d.finished) d.tested = today(); }); Core.save(); route(); };
  $('#skip').onclick = () => skip([l]);
  $('#skipall').onclick = () => { if (confirm(`${rest}? You’ll skip every day left in ${l.week ? 'unit ' + l.week : 'First steps'}.`)) skip(weekLessons(l)); };
}
function firstDone(l, k) {
  const d = S().days[l.id] = S().days[l.id] || {}; d.steps = d.steps || {}; d.steps[k] = d.steps[k] || today(); record(`${l.id}/${k}`);
  const next = firstLeft(l)[0]; if (!next) { d.finished = d.finished || today(); delete d.tested; }
  S().log[today()] = (S().log[today()] || 0) + 1;
  if (!Core.save()) toast('Your progress couldn’t be saved: this browser’s storage is full or blocked.', 8000);
  go(next ? `#/day/${l.id}/${next}` : '#/today');
}
function viewDay(id, k) { const l = lesson(id); if (!l) return go('#/lessons'); viewFirst(l, k); }
function viewFirst(l, k) {
  const steps = firstSteps(l), n = steps.indexOf(k), rate = Math.min(0.7 + 0.03 * Math.max(0, l.week - 2), S().settings.rate); /* slow at first, a little faster from unit 3 */
  if (n < 0) { app.innerHTML = `${back('#/lessons', 'Lessons')}<p class="muted">${dayName(l)}</p><h1>${l.title}</h1><p class="lead">${l.can}.</p>${firstList(l)}`; return; }
  const head = `${back('#/today', 'Today')}<progress max="${steps.length}" value="${n}" aria-label="Progress"></progress><p class="muted">Step ${n + 1} of ${steps.length}: ${FIRST[k][0]}</p>`, foot = '<p><button class="btn big" id="done">Done</button></p>';
  const wireDone = () => $('#done').onclick = () => firstDone(l, k);
  FIRST_VIEWS[k]({ l, head, foot, rate, wireDone });
}
const FIRST_VIEWS = {
  warm({ l, head, foot, wireDone }) {
    const list = Core.warm(l);
    app.innerHTML = list.length ? `${head}<h1>Do you remember these?</h1><p>Say each one aloud, then tap to check. “Not yet” is fine: it brings the phrase back tomorrow.</p><ul class="ex recall">${list.map(p => `<li><span>${esc(p.en)}</span><details data-hear="${esc(p.es)}"><summary>Say it, then check</summary><span class="es" role="button" tabindex="0" lang="es" data-say="${esc(p.es)}">${esc(p.es)}</span><div class="mark"><button class="btn quiet" data-know="2" data-card="${esc(p.id)}">Got it</button><button class="btn quiet" data-know="0" data-card="${esc(p.id)}">Not yet</button></div></details></li>`).join('')}</ul>${foot}`
      : `${head}<h1>Nothing to review</h1><p>No earlier phrases are due today.</p>${foot}`;
    wireRecall(); wireDone();
    $$('[data-know]').forEach(b => b.onclick = () => {
      const id = b.dataset.card + ':p'; Core.grade(id, +b.dataset.know); const days = S().cards[id].due - today();
      b.parentNode.innerHTML = `<small>${days > 1 ? `Good. Back in ${days} days.` : 'Back tomorrow.'}</small>`;
    });
  },
  learn({ l, head, rate, wireDone }) {
    let i = 0;
    const show = () => {
      const p = l.first[i], es = V(p[0]), last = i === l.first.length - 1;
      app.innerHTML = `${head}<p class="muted">Phrase ${i + 1} of ${l.first.length}</p><div class="card phrase"><h1 lang="es">${es}</h1><p class="sound">${V(p[1])}</p><p class="answer">${V(p[2])}</p><p class="muted">${V(p[3])}</p></div>
      <p><button class="btn" id="play">Hear it</button> <button class="btn quiet" id="slow">Slower</button></p><p>Say it aloud three times, copying the voice. The CAPITALS show the louder part.</p>
      <p>${i ? '<button class="btn quiet" id="prev">Previous</button> ' : ''}<button class="btn" id="${last ? 'done' : 'next'}">${last ? 'Done' : 'Next phrase'}</button></p>`;
      $('#play').onclick = () => speak({ text: es, rate }); $('#slow').onclick = () => speak({ text: es, rate: 0.5 });
      if (i) $('#prev').onclick = () => { i--; show(); };
      if (last) wireDone(); else $('#next').onclick = () => { i++; show(); };
      if (Core.speechState() === 'ok') speak({ text: es, rate });
      scrollTo(0, 0);
    };
    show();
  },
  ear({ l, head, foot, rate, wireDone }) {
    const older = COURSE.lessons.slice(0, COURSE.lessons.indexOf(l)).flatMap(x => x.first || []);
    const list = isReview(l) ? Core.shuffle(dayPhrases(l)).slice(0, 8) : Core.shuffle(l.first.concat(Core.shuffle(older).slice(0, 3)));
    app.innerHTML = `${head}<h1>What does it mean?</h1><p>Play a phrase and work out what it means before you check. Play it as often as you like.</p><ol class="ex ears">${list.map((p, i) => `<li><button class="btn quiet" data-ear="${i}">Play ${i + 1}</button><details><summary>Check</summary><b lang="es">${V(p[0])}</b><span>${V(p[2])}</span></details></li>`).join('')}</ol>${foot}`;
    $$('[data-ear]').forEach(b => b.onclick = () => speak({ text: V(list[+b.dataset.ear][0]), rate })); wireDone();
  },
  scene({ l, head, foot, rate, wireDone }) {
    const lines = sceneLines(l).map(x => ({ ...x, rate })); let turn = 0;
    app.innerHTML = `${head}<h1>${l.dialogue.title}</h1><p>${l.week > 3 ? 'You’ve met every word here, though some may have a new ending.' : 'You know every word here.'} You’re B.</p><p>1. Listen. 2. Repeat each line. 3. Say B’s lines yourself, before the voice does.</p>
    <p><button class="btn" id="all">Listen</button> <button class="btn" id="repeat">Repeat</button> <button class="btn" id="role">Be B</button> <button class="btn quiet" id="stop">Stop</button></p><p>${toggle('es', true)} ${toggle('en', true)}</p><p id="cue" class="cue" aria-live="polite"></p>${talk(lines, '')}<p>Want to compare yourself with the voice? Record a line, then tap the same line to hear it.</p>${recorder()}${foot}`;
    const hi = wireTalk(lines), cue = t => { const c = $('#cue'); if (c) c.textContent = t; }, halt = () => { turn++; Core.stop(); hi(-1); cue(''); };
    const run = async mode => {
      halt(); const mine = turn;
      const voice = async x => { cue('Listen'); const ok = await speak(x); if (mine !== turn) return false; if (!ok) halt(); return ok; };
      const wait = async x => { cue(mode === 'role' ? 'Your line' : 'Your turn'); await new Promise(r => setTimeout(r, 2000 + x.text.length * 110)); return mine === turn; };
      for (let i = 0; i < lines.length; i++) {
        const x = lines[i]; hi(i);
        if (mode === 'role' && x.who === 'B' && !await wait(x)) return;
        if (!await voice(x)) return;
        if (mode === 'repeat' && !await wait(x)) return;
      }
      halt(); cue(mode === 'all' ? 'Now try Repeat.' : mode === 'repeat' ? 'Good. Now try Be B.' : 'You just had a conversation in Spanish.');
    };
    for (const m of ['all', 'repeat', 'role']) $('#' + m).onclick = () => run(m);
    $('#stop').onclick = halt; wireRecorder(); wireDone();
    const rec = $('#rec'), record = rec && rec.onclick; if (rec) rec.onclick = () => { halt(); return record(); }; /* don't record over the voice */
    const off = cleanup; cleanup = () => { turn++; if (off) off(); };
  },
  swap({ l, head, foot, wireDone }) {
    app.innerHTML = `${head}<h1>Change one part</h1><p>Use the coloured phrase to say each new idea aloud, then check. ${l.week > 3 ? 'You’ve met every word, though some may need a new ending.' : 'You already know every word.'}</p>${l.swaps.map(s => `<section><h2>${md('*' + s[0] + '*')}</h2><p class="muted">${V(s[1])}</p>${recall(s[2])}</section>`).join('')}${l.note ? `<details><summary>Why it works (optional)</summary><p>${md(l.note)}</p></details>` : ''}${foot}`;
    wireRecall(); wireDone();
  },
  read({ l, head, foot, rate, wireDone }) {
    const lines = l.read.text.map(x => ({ text: V(x[0]), en: V(x[1]), rate }));
    app.innerHTML = `${head}<h1 lang="es">${V(l.read.title)}</h1><p>Read it aloud on your own first. Then listen, and read it once more. ${l.week > 3 ? 'You’ve met every word before, some with another ending.' : 'There are no new words.'}</p>
    <p><button class="btn" id="all">Listen</button> <button class="btn quiet" id="stop">Stop</button> ${toggle('en', false)}</p>${talk(lines, 'hide-en')}<p class="credit">This text was written with AI (Claude), using phrases from the course.</p>${foot}`;
    const hi = wireTalk(lines); $('#all').onclick = () => speak(lines, hi); $('#stop').onclick = () => { Core.stop(); hi(-1); }; wireDone();
  },
  write({ l, head, foot, wireDone }) { app.innerHTML = `${head}${practiceBody(l)}${foot}`; wirePractice(l); wireDone(); },
  story({ l, head, foot, wireDone }) {
    const r = READINGS[l.story.id];
    app.innerHTML = `${head}<h1 lang="es">${r.title}</h1><p class="lead">${r.en}</p><h2>Learn these first</h2><p class="muted">Tap to hear each one, then say it aloud.</p>${examples(l.story.pre)}
    <h2>The story</h2><p>Read for the general meaning. You don’t need every word, and you can tap any word to see what it means.</p>${r.note ? `<p class="tip">${md(r.note)}</p>` : ''}${storyText(r)}
    <p>Two optional questions about it are under <a href="#/read/${l.story.id}">Read</a>.</p>${credit(r)}${foot}`;
    wireStory(l.story.id); $('#done').onclick = () => { S().reads[l.story.id] = S().reads[l.story.id] || today(); firstDone(l, 'story'); };
  },
  recall({ l, head, foot, wireDone }) {
    app.innerHTML = `${head}<h1>Say it in Spanish</h1><p>Say each one aloud, then tap to check. If one doesn’t come, listen and say it three times. That’s normal, and you will meet it again.</p>${recall(dayPhrases(l).map(p => [p[2], p[0]]))}${foot}`;
    wireRecall(); wireDone();
  }
};

/* ---- lessons ---- */
function viewLessons() {
  const open = (current() || {}).week;
  app.innerHTML = `<h1>Lessons</h1><p>First steps, then ${lastUnit()} units of 14 short days. You can open any day.</p>` + COURSE.weeks.map(w => `<details class="week" ${w.n === open ? 'open' : ''}><summary>${pic(w.n)}<span>${w.n ? `${unitName(w.n)}: ${w.title}` : w.title}</span></summary><p>${w.can}</p><ol class="tasks">${COURSE.lessons.filter(l => l.week === w.n).map(l => {
    const d = S().days[l.id] || {}, done = Core.isDone(l);
    return `<li class="${done ? 'done' : ''}"><a href="#/lesson/${l.id}"><span class="tick" aria-hidden="true">${done ? '✓' : ''}</span><span><b>Day ${l.day}: ${l.title}</b><small>${l.can}</small></span><span class="min">${!d.finished && d.tested ? 'Skipped' : ''}</span></a></li>`;
  }).join('')}</ol>${mockLink(w.n)}</details>`).join('');
}
function viewLesson(id) { const l = lesson(id); if (!l) return go('#/lessons'); viewFirst(l); }
const audioOf = d => Array.isArray(d.say) ? d.say.map((x, i) => ({ text: V(x), pitch: i % 2 ? 0.85 : 1.1 })) : [{ text: V(d.say) }];
const answerOf = d => plain(d.o[0][0]);
const missedList = res => { const m = res.filter(r => !r.ok); return m.length ? `<h2>Worth another look</h2><ul class="ex">${m.map(r => `<li><span>${mdq(r.d.q)}</span><b>${esc(answerOf(r.d))}</b></li>`).join('')}</ul>` : '<p class="good">No mistakes.</p>'; };

/* ---- quiz engine: multiple choice, used by the mock tests and the reading questions ---- */
function quiz(list, opt) {
  let i = 0; const res = [];
  const show = () => {
    if (i >= list.length) { keys = null; return opt.done(res); }
    const d = list[i], audio = d.t === 'listen';
    let answered = false;
    app.innerHTML = `${opt.back}<progress max="${list.length}" value="${i}" aria-label="Progress"></progress><p class="muted">Question ${i + 1} of ${list.length}</p>${d.text ? `<div class="passage" lang="es">${V(d.text)}</div>` : ''}<h1 class="q">${mdq(d.q)}</h1>
    ${audio ? '<p><button class="btn" id="play">Play</button> <button class="btn quiet" id="slow">Slower</button></p>' : ''}<div id="ans"></div><div id="fb" aria-live="polite"></div>`;
    if (audio) { $('#play').onclick = () => speak(audioOf(d)); $('#slow').onclick = () => speak(audioOf(d).map(x => ({ ...x, rate: 0.55 }))); if (Core.speechState() !== 'none') speak(audioOf(d)); }
    const box = $('#ans');
    const finish = (ok, html) => {
      if (answered) return; answered = true;
      res.push({ d, ok });
      $('#fb').innerHTML = `<div class="${ok ? 'good' : 'bad'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${html}</div><button class="btn" id="next">${i + 1 < list.length ? 'Next' : 'Finish'}</button>`;
      const n = $('#next'); n.onclick = () => { Core.stop(); i++; show(); }; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
    if (d.o) {
      const opts = Core.shuffle(d.o.map((o, k) => ({ o, right: k === 0 })));
      box.innerHTML = `<div class="opts">${opts.map((x, k) => `<button data-k="${k}"><kbd>${k + 1}</kbd><span>${mdq(x.o[0])}</span></button>`).join('')}</div>`;
      const pick = k => {
        if (answered || !opts[k]) return;
        $$('.opts button').forEach((b, j) => { b.disabled = true; if (opts[j].right) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
        const others = opts.filter((x, j) => !x.right && j !== k);
        finish(opts[k].right, `${mdq(opts[k].right ? opts[k].o[1] : opts[k].o[1])}${opts[k].right ? '' : `<br><b>${mdq(d.o[0][0])}</b>: ${mdq(d.o[0][1])}`}
        ${others.length ? `<details><summary>Why not the others?</summary><ul>${others.map(x => `<li><b>${mdq(x.o[0])}</b>: ${mdq(x.o[1])}</li>`).join('')}</ul></details>` : ''}`);
      };
      $$('.opts button').forEach(b => b.onclick = () => pick(+b.dataset.k));
      keys = e => { if (/^[1-4]$/.test(e.key)) pick(+e.key - 1); };
    }
    scrollTo(0, 0);
  };
  show();
}

/* ---- mock test: the app marks reading and listening, the learner marks writing and speaking ---- */
function viewMock(n) {
  const m = COURSE.mocks[n]; if (!m) return go('#/lessons');
  const last = S().checks['mock' + n], P = { reading: 0, listening: 0, writing: 0, speaking: 0 }, exit = back('#/today', 'Leave the test'), all = [];
  const auto = (key, title, info, next) => {
    app.innerHTML = `${exit}<h1>${title}</h1><p>${info}</p><button class="btn" id="start">Start</button>`;
    scrollTo(0, 0);
    $('#start').onclick = () => quiz(m[key], { back: exit, done(res) { all.push(...res); P[key] = Math.round(res.filter(r => r.ok).length / res.length * 25); next(); } });
  };
  const self = (key, title, next) => {
    const t = m[key];
    app.innerHTML = `${exit}<h1>${title}</h1>${t.tasks.map((x, i) => `<section><h2>Task ${i + 1}</h2><p>${md(x.do)}</p>${key === 'writing' ? `<label for="m${i}">Your text</label><textarea id="m${i}" rows="5" lang="es" spellcheck="false"></textarea>` : ''}<details><summary>Show an example answer</summary><p lang="es" class="pre">${V(x.model)}</p></details></section>`).join('')}${key === 'speaking' ? recorder() : ''}
    <fieldset class="self"><legend>Mark yourself honestly: 5 points each</legend>${t.marks.map((c, i) => `<label><input type="checkbox" id="k${i}"> <span>${mdq(c)}</span></label>`).join('')}</fieldset><button class="btn" id="next">Continue</button>`;
    if (key === 'speaking') wireRecorder();
    scrollTo(0, 0);
    $('#next').onclick = () => { P[key] = $$('.self input').filter(x => x.checked).length * 5; if (cleanup) { cleanup(); cleanup = null; } next(); };
  };
  const finish = () => {
    const g1 = P.reading + P.writing, g2 = P.listening + P.speaking, pass = g1 >= 30 && g2 >= 30, total = g1 + g2;
    S().checks['mock' + n] = { best: Math.max(total, last ? last.best : 0), day: today() }; Core.save();
    const weak = [...new Set(all.filter(r => !r.ok && r.d.w).map(r => r.d.w))].sort((a, b) => a - b).map(w => COURSE.weeks.find(x => x.n === w)).filter(Boolean);
    app.innerHTML = `${hero(pass ? 'end' : n, 'Mock test', `${total} of 100: ${pass ? 'passed' : 'not there yet'}`, 'You need 30 of 50 in each pair of skills.')}
    <table><thead><tr><th>Paper</th><th>Points</th></tr></thead><tbody>${Object.entries(P).map(([k, v]) => `<tr><td>${k[0].toUpperCase() + k.slice(1)}${k === 'writing' || k === 'speaking' ? ' (your own marks)' : ''}</td><td>${v} of 25</td></tr>`).join('')}<tr><td><b>Reading + writing</b></td><td><b>${g1} of 50</b></td></tr><tr><td><b>Listening + speaking</b></td><td><b>${g2} of 50</b></td></tr></tbody></table>
    ${weak.length ? `<h2>Units to revisit</h2><ul>${weak.map(w => `<li>${unitName(w.n)}: ${w.title}</li>`).join('')}</ul>` : ''}${missedList(all)}<a class="btn" href="#/today">Back to today</a>`;
    scrollTo(0, 0);
  };
  app.innerHTML = `${back('#/today', 'Today')}<h1>${m.title}</h1><p>${m.intro}</p>${last ? `<p>Your best score: <b>${last.best} of 100</b></p>` : ''}<button class="btn" id="start">Begin with reading</button>`;
  $('#start').onclick = () => auto('reading', 'Reading', 'Read each text, then choose the answer.', () => auto('listening', 'Listening', 'You can replay each recording. Try to need no more than two plays.', () => self('writing', 'Writing', () => self('speaking', 'Speaking', finish))));
}

/* ---- flashcards ---- */
function viewCards() {
  const q = Core.queue(); let list = q.all.slice(), n = 0;
  const show = () => {
    const c = list[0];
    if (!c) {
      const now = Core.queue(), tomorrow = Core.queue(today() + 1).all.length;
      app.innerHTML = `<h1>${n ? 'Done for now' : 'No cards due'}</h1><p>${n ? `You answered ${n} card${n === 1 ? '' : 's'}. ` : ''}${Core.items().length ? `About ${tomorrow} will be ready tomorrow.` : 'Finish a day to unlock its flashcards.'}</p>${now.waiting ? `<p>${now.waiting} new cards are waiting. The daily limit stops reviews from piling up; you can change it in <a href="#/more">More</a>.</p>` : ''}<a class="btn" href="#/today">Back to today</a>`;
      keys = null; return;
    }
    const front = c.dir === 'r' ? c.es : c.en;
    app.innerHTML = `<p class="muted">${list.length} left${S().cards[c.card] ? '' : ', new card'}</p><div class="card"><p class="muted">${c.dir === 'r' ? 'What does this mean?' : 'Say this in Spanish'}</p><h1 ${c.dir === 'r' ? 'lang="es"' : ''}>${esc(front)}</h1><div id="back"></div></div><div id="act"><button class="btn big" id="show">Show answer</button></div>`;
    if (c.dir === 'r' && Core.speechState() === 'ok') speak(c.es);
    const reveal = () => {
      $('.card').classList.add('flip');
      $('#back').innerHTML = `<hr><p class="answer" ${c.dir === 'p' ? 'lang="es"' : ''}>${esc(c.dir === 'r' ? c.en : c.es)}</p><button class="btn quiet" id="hear">Hear it</button>`;
      $('#hear').onclick = () => speak(c.es); if (c.dir === 'p' && Core.speechState() === 'ok') speak(c.es);
      const next = g => { const s = Core.schedule(S().cards[c.card], g, 0); return g ? (s.ivl === 1 ? '1 day' : s.ivl + ' days') : 'soon'; };
      $('#act').innerHTML = `<div class="grades">${['Again', 'Hard', 'Good', 'Easy'].map((t, g) => `<button data-g="${g}"><b>${t}</b><small>${next(g)}</small></button>`).join('')}</div>`;
      const rate = g => { Core.stop(); record('cards'); Core.grade(c.card, g); n++; list.shift(); if (g === 0) list.splice(Math.min(4, list.length), 0, c); show(); };
      $$('[data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
      keys = e => { if (/^[1-4]$/.test(e.key)) rate(+e.key - 1); };
    };
    $('#show').onclick = reveal;
    keys = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reveal(); } };
  };
  show();
}

/* ---- reading ---- */
function viewReadings() {
  app.innerHTML = `<h1>Readings</h1><p>Real texts by human authors and translators, quoted unchanged. Tap any word for its meaning.</p><ol class="tasks">${Object.entries(READINGS).sort((a, b) => a[1].level - b[1].level).map(([id, r]) => `<li class="${S().reads[id] ? 'done' : ''}"><a href="#/read/${id}"><span class="tick" aria-hidden="true">${S().reads[id] ? '✓' : ''}</span><span><b lang="es">${r.title}</b><small>${r.en}</small></span><span class="min">${r.level === 1 ? 'Easier' : 'Harder'}</span></a></li>`).join('')}</ol>`;
}
const WORD = /[\p{L}]+(?:-[\p{L}]+)*/gu;
/* A story with tap-for-meaning, shared by the Read tab and the story step. */
const storyText = r => `<p><button class="btn quiet" id="all">Listen to the text</button></p><div class="text" lang="es">${r.text.map((t, i) => `<p data-p="${i}">${t.replace(WORD, w => `<span role="button" tabindex="0" class="w" data-w="${esc(w.toLowerCase())}" data-p="${i}">${w}</span>`)}</p>`).join('')}</div><div id="word" class="word" aria-live="polite">Tap a word to see what it means.</div>`;
const credit = r => `<p class="credit">By ${r.by}. From <a href="${r.url}" target="_blank" rel="noopener">${r.source}</a>. Licence: <a href="${r.lic[1]}" target="_blank" rel="noopener">${r.lic[0]}</a>. Pictures left out; text shown sentence by sentence.</p>`;
function wireStory(id) {
  const r = READINGS[id];
  $('#all').onclick = () => speak(r.text, i => $$('.text p').forEach((p, k) => p.classList.toggle('now', k === i)));
  $$('.w').forEach(b => b.onclick = () => {
    const w = b.dataset.w, en = r.gloss[w] || 'no note for this word', cid = `my.${id}.${w}`, has = S().custom.some(c => c.id === cid);
    $$('.w.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $('#word').innerHTML = `<span><b lang="es">${esc(w)}</b>: ${esc(en)}</span> <button class="btn quiet" id="add" ${has ? 'disabled' : ''}>${has ? 'In your cards' : 'Add to cards'}</button>`;
    $('#add').onclick = e => { S().custom.push({ id: cid, es: w, en: `${en} (in: ${r.text[+b.dataset.p]})` }); Core.save(); e.target.disabled = true; e.target.textContent = 'In your cards'; };
    speak(w);
  });
}
function viewRead(id) {
  const r = READINGS[id]; if (!r) return go('#/readings');
  app.innerHTML = `${back('#/readings', 'Readings')}<h1 lang="es">${r.title}</h1><p class="lead">${r.en}</p>${r.note ? `<p class="tip">${md(r.note)}</p>` : ''}${r.pre ? `<h2>Learn these first</h2><p class="muted">Tap to hear each word, then say it aloud.</p>${examples(r.pre)}` : ''}${storyText(r)}
  <button class="btn" id="qs">Answer the questions</button>${credit(r)}`;
  wireStory(id);
  $('#qs').onclick = () => quiz(r.qs.map(q => ({ ...q, t: 'read' })), {
    back: back(`#/read/${id}`, 'Back to the text'),
    done(res) {
      S().reads[id] = today(); Core.save();
      app.innerHTML = `<h1>${res.filter(x => x.ok).length} of ${res.length} correct</h1><p>Try reading the text aloud once more. Rereading is where much of the learning happens.</p><a class="btn" href="#/readings">Continue</a> <a class="btn quiet" href="#/read/${id}">Read again</a>`;
    }
  });
}

/* ---- speaking and writing ---- */
function recorder() {
  if (!navigator.mediaDevices || !window.MediaRecorder) return '<p class="muted">Recording isn’t available here. Your phone’s voice recorder works just as well.</p>';
  return '<div class="rec"><button class="btn quiet" id="rec">Record yourself</button><audio id="playback" controls hidden></audio><small>Recordings aren’t saved or sent anywhere.</small></div>';
}
function wireRecorder() {
  const b = $('#rec'); if (!b) return;
  let mr = null, stream = null, url = null;
  const off = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
  b.onclick = async () => {
    if (mr && mr.state === 'recording') return mr.stop();
    try {
      Core.stop(); stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!document.contains(b)) return off();
      const parts = []; mr = new MediaRecorder(stream);
      mr.ondataavailable = e => parts.push(e.data);
      mr.onstop = () => { off(); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: mr.mimeType })); const a = $('#playback'); if (a) { a.src = url; a.hidden = false; } b.textContent = 'Record again'; };
      mr.start(); b.textContent = 'Stop recording';
    } catch (e) { off(); toast('The microphone isn’t available. Check this site’s permission in your browser.', 6000); }
  };
  cleanup = () => { if (mr && mr.state === 'recording') mr.stop(); off(); if (url) URL.revokeObjectURL(url); };
}
const practiceBody = l => `<h1>${l.practice.title}</h1><p>${mdq(l.practice.intro)}</p><label for="w">Your text</label><textarea id="w" rows="5" lang="es" spellcheck="false" autocapitalize="sentences"></textarea>${accents}<details><summary>Show an example answer</summary><p lang="es" class="pre">${V(l.practice.model)}</p></details>`;
function wirePractice(l) {
  const saved = S().writing[l.id] || {};
  $('#w').value = typeof saved.w === 'string' ? saved.w : '';
  $('#w').oninput = () => { S().writing[l.id] = { at: Date.now(), w: $('#w').value }; Core.save(); };
}

/* ---- progress: calendar and list of finished parts ---- */
const partsOf = l => firstSteps(l).map(k => [k, FIRST[k][0], ((S().days[l.id] || {}).steps || {})[k]]);
/* Remembers what was done on which day, including repeats. */
function record(what) { const w = S().work, d = today(); w[d] = w[d] || []; if (!w[d].includes(what)) w[d].push(what); }
/* What was done on a day: recorded work, plus finish dates saved before the app kept that record. */
function workOn(day) {
  const noted = S().work[day] || [], out = [];
  for (const l of COURSE.lessons) { const p = partsOf(l).filter(([k, , when]) => when === day || noted.includes(`${l.id}/${k}`)).map(x => x[1]); if (p.length) out.push([l, p]); }
  return { lessons: out, cards: noted.includes('cards'), any: out.length > 0 || noted.length > 0 || !!S().log[day] };
}
const dayText = (n, o) => new Date(n * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
function practisedDays() {
  const days = new Set([...Object.keys(S().log), ...Object.keys(S().work)].map(Number).filter(Number.isFinite));
  for (const l of COURSE.lessons) for (const [, , when] of partsOf(l)) if (Number.isFinite(when)) days.add(when);
  return days;
}
function viewProgress() {
  const now = today(), worked = practisedDays(), first = Math.min(now, ...worked), at = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  let month = at(now), picked = now;
  const known = Object.values(S().cards).filter(c => c.ivl >= 21).length, done = COURSE.lessons.filter(l => (S().days[l.id] || {}).finished).length;
  app.innerHTML = `<h1>Progress</h1><dl class="stats"><div><dt>Days you practised</dt><dd>${worked.size}</dd></div><div><dt>Lessons finished</dt><dd>${done}</dd></div><div><dt>Phrases met</dt><dd>${Core.items().length}</dd></div><div><dt>Well learned</dt><dd>${known}</dd></div></dl><p class="muted">“Well learned” means the next review is three or more weeks away.</p>
  <h2>When you practised</h2><div id="cal"></div><div id="what" class="tip" aria-live="polite"></div>
  <h2>What you’ve completed</h2>${COURSE.weeks.map(w => {
    const ls = COURSE.lessons.filter(l => l.week === w.n), n = ls.filter(Core.isDone).length;
    return `<details class="week" ${current() && current().week === w.n ? 'open' : ''}><summary>${pic(w.n)}<span>${unitName(w.n)}: ${n} of ${ls.length} days</span></summary><progress max="${ls.length}" value="${n}" aria-label="Days done"></progress><ol class="parts">${ls.map(l => {
      const d = S().days[l.id] || {}, skipped = !d.finished && d.tested;
      return `<li><a href="#/lesson/${l.id}">Day ${l.day}: ${l.title}</a><small>${d.finished ? `Finished ${dayText(d.finished, { day: 'numeric', month: 'long' })}` : skipped ? 'Skipped' : partsOf(l).some(x => x[2]) ? 'Started' : 'Not started'}</small><ul>${partsOf(l).map(([, t, when]) => `<li class="${when ? 'yes' : ''}">${when ? '✓ ' : ''}${t}<span class="sr">${when ? ', done' : ', not done'}</span></li>`).join('')}</ul></li>`;
    }).join('')}</ol></details>`;
  }).join('')}`;
  const what = () => {
    const w = workOn(picked);
    $('#what').innerHTML = `<b>${dayText(picked, { weekday: 'long', day: 'numeric', month: 'long' })}</b>${w.lessons.length || w.cards ? `<ul>${w.lessons.map(([l, p]) => `<li>${unitName(l.week)}, day ${l.day}: ${p.join(', ')}</li>`).join('')}${w.cards ? '<li>Flashcards</li>' : ''}</ul>` : `<p>${w.any ? 'You practised, but the details weren’t kept.' : picked === now ? 'Nothing yet today.' : 'No practice recorded.'}</p>`}`;
  };
  const cal = () => {
    const y = Math.floor(month / 12), m = month % 12, start = Date.UTC(y, m, 1) / 864e5, len = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), pad = (new Date(start * 864e5).getUTCDay() + 6) % 7;
    const total = [...worked].filter(d => at(d) === month).length;
    $('#cal').innerHTML = `<div class="month"><button class="btn quiet" id="before" aria-label="Previous month" ${month <= at(first) ? 'disabled' : ''}>←</button><b>${dayText(start, { month: 'long', year: 'numeric' })}<small>${total} day${total === 1 ? '' : 's'} of practice</small></b><button class="btn quiet" id="after" aria-label="Next month" ${month >= at(now) ? 'disabled' : ''}>→</button></div>
    <div class="cal">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}${'<i></i>'.repeat(pad)}${Array.from({ length: len }, (_, i) => { const n = start + i, on = worked.has(n); return `<button data-day="${n}" class="${on ? 'on' : ''}${n === now ? ' now' : ''}" aria-pressed="${n === picked}" aria-label="${dayText(n, { day: 'numeric', month: 'long' })}${on ? ', practised' : ''}" ${n > now ? 'disabled' : ''}>${i + 1}</button>`; }).join('')}</div>`;
    $('#before').onclick = () => { month--; cal(); }; $('#after').onclick = () => { month++; cal(); };
    $$('[data-day]').forEach(b => b.onclick = () => { picked = +b.dataset.day; $$('[data-day]').forEach(x => x.setAttribute('aria-pressed', x === b)); what(); });
  };
  cal(); what();
}

/* ---- more: settings, backup ---- */
function viewMore() {
  const s = S().settings, vs = Core.voices(), st = Core.speechState();
  app.innerHTML = `<h1>More</h1><p>Looking for your calendar and finished lessons? See <a href="#/progress">Progress</a>.</p>
  <h2>About you</h2><p>The lessons use these in their examples.</p>${aboutForm()}
  <h2>Appearance</h2><label for="theme">Light or dark</label><select id="theme">${[['auto', 'Same as this device'], ['light', 'Light'], ['dark', 'Dark']].map(([k, t]) => `<option value="${k}" ${k === s.theme ? 'selected' : ''}>${t}</option>`).join('')}</select>
  <h2>Pace</h2><label for="minutes">Minutes a day</label><select id="minutes">${[30, 45, 60, 75, 90, 120, 150, 180].concat([30, 45, 60, 75, 90, 120, 150, 180].includes(s.minutes) ? [] : [s.minutes]).sort((a, b) => a - b).map(m => `<option ${m === s.minutes ? 'selected' : ''}>${m}</option>`).join('')}</select><p id="eta" class="muted"></p>
  <label for="newPerDay">New flashcards a day (up to)</label><input id="newPerDay" type="number" min="0" max="100" inputmode="numeric" value="${s.newPerDay}">
  <h2>Spanish and audio</h2><label for="variant">Which Spanish?</label><select id="variant"><option value="es">Spain</option><option value="la" ${s.variant === 'la' ? 'selected' : ''}>Latin America</option></select>
  <label for="rate">Speaking speed</label><input id="rate" type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}">
  <label for="voice">Voice</label><select id="voice"><option value="">Automatic</option>${vs.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === s.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>
  <p><button class="btn quiet" id="test">Test the voice</button></p>
  ${st === 'none' ? '<p class="note">This browser has no Spanish voice yet.</p>' : ''}<details ${st === 'none' ? 'open' : ''}><summary>Add or improve a Spanish voice</summary><p><b>Windows:</b> open this app in Microsoft Edge while online, which usually offers Spanish voices with nothing to install. For offline use, go to Settings, Time &amp; language, Speech, Manage voices, Add voices, and choose Spanish.</p><p><b>Android:</b> search your phone’s Settings for “text-to-speech”. Open the settings of the speech engine, choose Install voice data, and download Spanish. Then reopen this app.</p></details>
  <h2>Move or back up your progress</h2><p>Progress lives only in this browser. Save a file here, then load it on your other device and choose Combine. To bring both devices up to date, do the same again in the other direction.</p><p><button class="btn" id="export">Save progress file</button> <button class="btn quiet" id="import">Load progress file</button><input type="file" id="file" accept=".json,application/json" hidden></p><div id="loaded" aria-live="polite"></div>
  <h2>Install</h2><p id="inst"></p><h2>About</h2><p>The lessons, conversations, mock tests and short daily texts were written with AI (Claude), so check with a teacher if something looks wrong. The texts under Read are by human authors, credited under each one.</p><p><button class="btn danger" id="reset">Erase all progress</button></p>`;
  const eta = () => { const f = Core.finishDate(); $('#eta').textContent = `Expected finish: ${fmt(f.date)}, about ${Math.max(1, Math.round(f.days / 7))} weeks from now. One short day takes about 25 to 30 minutes.`; }; eta();
  wireAbout(() => toast('Saved.'));
  $('#theme').onchange = e => { s.theme = e.target.value; Core.save(); applyTheme(); };
  $('#minutes').onchange = e => { s.minutes = +e.target.value; Core.save(); eta(); };
  $('#newPerDay').onchange = e => { s.newPerDay = Math.min(100, Math.max(0, Math.round(+e.target.value) || 0)); e.target.value = s.newPerDay; Core.save(); };
  $('#variant').onchange = e => { s.variant = e.target.value; s.voice = ''; Core.save(); viewMore(); };
  $('#rate').onchange = e => { s.rate = +e.target.value; Core.save(); };
  $('#voice').onchange = e => { s.voice = e.target.value; Core.save(); };
  $('#test').onclick = () => speak('Hola, buenos días. ¿Cómo te llamas?');
  $('#export').onclick = exportFile;
  $('#import').onclick = () => $('#file').click();
  $('#file').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    let d = null; try { d = Core.clean(JSON.parse(await f.text())); } catch (_) {}
    if (!d) return toast('That isn’t a progress file from this app. Nothing was changed.', 6000);
    const when = x => x ? new Date(x).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'never';
    const sum = x => `lessons finished: ${COURSE.lessons.filter(l => (x.days[l.id] || {}).finished).length}, last saved ${when(x.saved)}`;
    $('#loaded').innerHTML = `<div class="tip"><p><b>File:</b> ${sum(d)}<br><b>This device:</b> ${sum(S())}</p><p><button class="btn" id="combine">Combine</button> <button class="btn quiet" id="replace">Replace</button> <button class="btn quiet" id="cancel">Cancel</button></p><p>Combine keeps what you did on both devices. Replace erases this device’s progress and uses only the file, which is useful for restoring a backup.</p></div>`;
    $('#loaded').scrollIntoView({ block: 'nearest' });
    const use = (x, text) => { Core.S = x; toast(Core.save() ? text : 'The progress couldn’t be saved: this browser’s storage is full or blocked.', 6000); route(); };
    $('#combine').onclick = () => use(completeDays(Core.merge(S(), d)), 'Progress combined.');
    $('#replace').onclick = () => { if (confirm('Replace all progress on this device with the file? This can’t be undone.')) use(d, 'Progress loaded.'); };
    $('#cancel').onclick = () => { $('#loaded').innerHTML = ''; };
  };
  $('#reset').onclick = () => { if (confirm('Erase all progress on this device? This can’t be undone unless you’ve saved a progress file.')) { Core.S = Core.fresh(); Core.save(); go('#/today'); } };
  const standalone = matchMedia('(display-mode: standalone)').matches;
  $('#inst').innerHTML = standalone ? 'The app is installed.' : installEvent ? '<button class="btn" id="add">Install the app</button>' : location.protocol === 'file:' ? 'You’re using the app straight from a folder, which works on this PC. Installing needs the hosted version.' : 'In your browser’s menu, choose “Add to Home screen” or “Install app”.';
  if ($('#add')) $('#add').onclick = async () => { installEvent.prompt(); await installEvent.userChoice; installEvent = null; viewMore(); };
}
/* After combining, a day whose parts were split between two devices may now be complete. */
function completeDays(s) {
  for (const l of COURSE.lessons) {
    const d = s.days[l.id]; if (!d || d.finished) continue;
    const when = firstSteps(l).map(k => (d.steps || {})[k]);
    if (when.every(Number.isFinite)) { d.finished = Math.max(...when); delete d.tested; }
  }
  return s;
}
async function exportFile() {
  const d = new Date(), name = `spanish-a1-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const blob = new Blob([JSON.stringify(S())], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast(`Saved ${name} to your downloads.`);
}

/* ---- router and global events ---- */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  Core.stop(); applyTheme(); keys = null; if (cleanup) { cleanup(); cleanup = null; }
  const [v, a, b] = location.hash.replace(/^#\//, '').split('/');
  const views = { today: viewToday, day: viewDay, lessons: viewLessons, lesson: viewLesson, mock: x => viewMock(+x), cards: viewCards, readings: viewReadings, read: viewRead, progress: viewProgress, more: viewMore };
  (views[v] || viewToday)(a, b);
  const tab = { day: 'today', lesson: 'lessons', mock: 'lessons', read: 'readings' }[v] || (views[v] ? v : 'today');
  $$('#nav a').forEach(x => x.getAttribute('href') === '#/' + tab ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) return speak(s.dataset.say);
  /* A link to the screen we're already on doesn't fire hashchange, so redraw it here. */
  const link = e.target.closest('a[href^="#/"]'); if (link && link.getAttribute('href') === location.hash) { e.preventDefault(); return route(); }
  const c = e.target.closest('[data-char]');
  if (c) { const f = $('#w'); if (f) { f.setRangeText(c.dataset.char, f.selectionStart, f.selectionEnd, 'end'); f.focus(); f.dispatchEvent(new Event('input')); } }
});
document.addEventListener('keydown', e => { if (e.target.matches('span[role=button]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return e.target.click(); } if (keys && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT|A|SUMMARY)$/.test(e.target.tagName)) keys(e); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (location.hash === '#/more') viewMore(); });
if (window.speechSynthesis) speechSynthesis.addEventListener('voiceschanged', () => { if (location.hash === '#/more' && !$('#voice option:nth-child(2)') && Core.voices().length) viewMore(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('The app was updated. Reopen it to use the new version.', 8000); });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
route();
}

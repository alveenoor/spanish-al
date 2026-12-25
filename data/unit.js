/* Turns the short notation used from unit 4 on (days4.js to days12.js) into lessons. Load after days3.js.
   One line each, parts separated by " | ":
     # title | what you can do          starts a day
     + Spanish | English | tip         a new phrase (the "sounds like" line is worked out below; add a 4th part to override it)
     ~ text                            the optional grammar note
     @ title, then A Spanish | English and B Spanish | English     the conversation
     > phrase | English, then - prompt | Spanish                   the "Change it" step
     = title, then . Spanish | English                             the daily text
     ? instructions, then ! model answer (more ! lines add lines)  the writing step
     * reading id, then : Spanish | English                        a human-written story and the words to learn first
   [[Spain||Latin America]], {name}, {place} and {Place} work as in days1.js. */
(() => {
/* ---- "sounds like", in the style of units 0-3 ---- */
const strong = 'aeoáéó', vowel = 'aeiouáéíóúü';
function syllables(w) {
  const units = w.match(/ch|ll|rr|qu(?=[eiéí])|gu(?=[eiéí])|[a-zñáéíóúü]/g) || [], isV = u => u.length === 1 && vowel.includes(u) || u === 'y' && units.at(-1) === 'y' && units.indexOf('y') === units.length - 1;
  const out = []; let cur = { on: [], v: [], co: [] };
  const split = (a, b) => (strong.includes(a) && strong.includes(b)) || 'íú'.includes(a) || 'íú'.includes(b);
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (isV(u)) {
      if (cur.v.length && (cur.co.length || split(cur.v.at(-1), u))) { out.push(cur); cur = { on: cur.co, v: [u], co: [] }; out.at(-1).co = []; }
      else cur.v.push(u);
    } else if (!cur.v.length) cur.on.push(u);
    else {
      let j = i; while (j < units.length && !isV(units[j])) j++;
      const cs = units.slice(i, j); i = j - 1;
      if (j >= units.length) { cur.co = cs; break; }
      const pair = cs.length > 1 && /^([pbtdcgf]r|[pbcgf]l)$/.test(cs.at(-2) + cs.at(-1)), keep = cs.length - (pair ? 2 : 1);
      cur.co = cs.slice(0, keep); out.push(cur); cur = { on: cs.slice(keep), v: [], co: [] };
    }
  }
  out.push(cur); return out;
}
function word(w, la, last) {
  if (w === 'y') return 'ee';
  if (w === 'whatsapp') return 'WA-sap';
  if (/^méxic|^mexic/.test(w)) w = w.replace('x', 'j');
  const sy = syllables(w), hit = sy.findIndex(s => s.v.some(v => 'áéíóú'.includes(v))), stress = hit >= 0 ? hit : sy.length === 1 ? 0 : /[aeiouns]$/.test(w) ? sy.length - 2 : sy.length - 1;
  const soft = v => 'eiéí'.includes(v), S = la ? 's' : 'th';
  const parts = sy.map((s, k) => {
    let on = s.on.map((c, i) => { const next = s.on[i + 1] || s.v[0] || ''; return ({ v: 'b', ll: 'y', j: 'h', h: '', z: S, qu: 'k', gu: 'g', ñ: 'ny', x: 'ks' })[c] ?? (c === 'c' ? (soft(next) ? S : 'k') : c === 'g' ? (soft(next) ? 'h' : 'g') : c === 'r' ? (k === 0 && i === 0 || /[nls]$/.test((sy[k - 1] || { co: [] }).co.join('')) && i === 0 ? 'rr' : 'r') : c); }).join('');
    let v = s.v.map(x => ({ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' })[x] || x).join('').replace(/y$/, 'i');
    let pre = ''; if (v.length > 1 && 'iuü'.includes(v[0])) { pre = v[0] === 'i' ? 'y' : 'w'; v = v.slice(1); }
    const co = s.co.map(c => ({ z: S, v: 'b', j: 'h', c: 'k', x: 'ks', h: '' })[c] ?? c).join('');
    const e = co === '' || co[0] === 'r' ? 'eh' : 'e';
    v = ({ a: 'a', e, i: 'ee', o: 'o', u: 'oo', ai: 'ai', ei: 'ey', oi: 'oy', ui: 'wee', au: 'ow', eu: 'eh-oo', ou: 'o-oo' })[v] || v;
    return { on, t: pre + v + co };
  });
  /* ny reads better split across two syllables: AN-yos, not A-nyos */
  parts.forEach((p, k) => { if (k && p.on === 'ny') { parts[k - 1].t = parts[k - 1].t.replace(/eh$/, 'e') + 'n'; p.on = 'y'; } });
  return parts.map((p, k) => { const t = p.on + p.t; return k === stress && (parts.length > 1 || hit >= 0 || last) ? t.toUpperCase().replace('EH-OO', 'EH-oo') : t; }).join('-');
}
function respell(es, la) {
  const bits = es.toLowerCase().match(/[a-zñáéíóúü]+|[,.:…](?=\s)/g) || [], lastWord = bits.findLastIndex(b => /[a-zñ]/.test(b));
  return bits.map((b, i) => /^[,.:…]$/.test(b) ? ',' : (i ? ' ' : '') + word(b, la, i === lastWord)).join('');
}
const side = (s, la) => s.replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)\]\]/g, (_, a, b) => la ? b : a);
const soundOf = es => { const a = respell(side(es, false), false), b = respell(side(es, true), true); return a === b ? a : `[[${a}||${b}]]`; };
COURSE.soundOf = soundOf;

/* ---- the notation ---- */
const EXTRA = (unit, n) => {
  const slot = [1, 3, 9, 13].indexOf(n), t = 25 + (unit - 4) * 8 + slot * 2;
  if (slot >= 0 && t < 90) return [`Language Transfer: Complete Spanish, tracks ${t}-${t + 1}`, 'https://www.languagetransfer.org/complete-spanish'];
  return n % 2 || n === 14 ? ['Dreaming Spanish: any Superbeginner or Beginner video', 'https://www.dreaming.com/spanish'] : null;
};
COURSE.unit = (n, title, can, src) => {
  COURSE.weeks.push({ n, title, can: can + ' 14 short days.' });
  let l = null, day = 0, line = 0;
  for (const raw of src.split('\n')) {
    line++; const s = raw.trim(); if (!s) continue;
    const k = s[0], p = s.slice(1).trim().split(' | '), bad = m => { throw new Error(`Unit ${n}, line ${line}: ${m}: ${s}`); };
    if (k === '#') {
      day++; l = { id: `w${n}s${day}`, week: n, day, title: p[0], can: p[1], teach: [], cards: [], drills: [], first: [], dialogue: { title: '', lines: [] } };
      const x = EXTRA(n, day); if (x) l.extra = x; COURSE.lessons.push(l);
    }
    else if (!l) bad('no day yet');
    else if (k === '+') { if (p.length < 3) bad('a phrase needs three parts'); l.first.push([p[0], p[3] || soundOf(p[0]), p[1], p[2]]); }
    else if (k === '~') l.note = p.join(' | ');
    else if (k === '@') l.dialogue.title = p[0];
    else if (k === 'A' || k === 'B') { if (p.length !== 2) bad('a line needs two parts'); l.dialogue.lines.push([k, p[0], p[1]]); }
    else if (k === '>') (l.swaps = l.swaps || []).push([p[0], p[1], []]);
    else if (k === '-') { if (p.length !== 2) bad('a change needs two parts'); l.swaps.at(-1)[2].push(p); }
    else if (k === '=') l.read = { title: p[0], text: [] };
    else if (k === '.') { if (p.length !== 2) bad('a sentence needs two parts'); l.read.text.push(p); }
    else if (k === '?') l.practice = { t: 'write', title: n < 8 ? 'Write a little' : 'Write a short message', intro: p[0], model: '' };
    else if (k === '!') l.practice.model += (l.practice.model ? '\n' : '') + p[0];
    else if (k === '*') l.story = { id: p[0], pre: [] };
    else if (k === ':') l.story.pre.push(p);
    else bad('unknown line');
  }
};
})();

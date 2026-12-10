/* Flowchart tab: a program's 8 semesters as a waterfall. Required courses come down the semesters with
   arrows for prerequisites; each elective slot opens to the courses a student can take there:
   runs that term in the block plans, prerequisites done by then, and fits around the required week. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const S = A.S;
  const esc = A.esc;
  const ROWS = 11;
  const SU_TIMES = /^(HUM 2\d\d|SPS 3\d\d)/;
  const $ = (id) => document.getElementById(id);

  let local = {};
  try { local = JSON.parse(localStorage.getItem('bp-plans') || '{}'); } catch { local = {}; }
  const PLANS = { ...(window.BLOCK_PLANS || {}), ...local };
  const SPRING = Object.values(window.SU_SCHEDULES || {}).find((d) => d?.term?.endsWith('02')) || window.COURSE_DATA;
  const TT = [window.COURSE_DATA, SPRING];

  // ---------- timetable of each term from the block plans (same as Simulation) ----------
  function entries(text) {
    return String(text || '').split(/\s*[\/,;]\s*/).map((t) => t.trim().toUpperCase().replace(/\s+/g, ' ')).filter(Boolean)
      .map((t) => {
        const m = t.match(/^([A-Z]+ ?\d+[A-Z]?)(?: ?-([A-Z0-9]+))?(?: (R|L|D|S))?$/);
        return m ? { code: m[1].replace(/^([A-Z]+)(\d)/, '$1 $2'), sec: m[2] || '', type: m[3] || '' } : null;
      }).filter(Boolean);
  }
  const classes = [new Map(), new Map()];
  for (const [key, plan] of Object.entries(PLANS)) {
    const sem = Number(key.split('|')[1]);
    const t = sem % 2;
    (plan.grid || []).forEach((row, r) => row.forEach((cell, d) => {
      for (const e of entries(cell)) {
        const k = `${e.code}|${e.sec}|${e.type}`;
        let c = classes[t].get(k);
        if (!c) classes[t].set(k, (c = { ...e, slots: new Set(), firstYear: true }));
        c.slots.add(d * ROWS + r);
        if (sem >= 2) c.firstYear = false;
      }
    }));
  }
  for (const [t, o] of [[0, 1], [1, 0]]) {
    for (const [k, c] of [...classes[t]]) {
      if (c.mirror || c.firstYear || SU_TIMES.test(c.code) || classes[o].has(k)) continue;
      classes[o].set(k, { ...c, mirror: true });
    }
  }
  const byCode = classes.map((m) => {
    const out = new Map();
    for (const c of m.values()) {
      if (!out.has(c.code)) out.set(c.code, { lec: new Map(), shared: new Set(), groups: new Map() });
      const x = out.get(c.code);
      if (!c.type) x.lec.set(c.sec, c.slots);
      else if (c.sec) {
        if (!x.groups.has(c.type)) x.groups.set(c.type, new Map());
        x.groups.get(c.type).set(c.sec, c.slots);
      } else c.slots.forEach((h) => x.shared.add(h));
    }
    return out;
  });
  function optionsOf(t, code) {
    const x = byCode[t].get(code);
    if (!x) return null;
    let list = (x.lec.size ? [...x.lec.values()] : [new Set()]).map((hrs) => new Set([...hrs, ...x.shared]));
    for (const gs of x.groups.values()) list = list.flatMap((o) => [...gs.values()].map((hrs) => new Set([...o, ...hrs])));
    return list;
  }
  const inSU = (t, code) => TT[t]?.courses.some((c) => S.canonicalCode(c.code) === S.canonicalCode(code));

  // ---------- the program ----------
  const PROGS = A.PROGRAMS;
  const entryOf = (key) => S.termsFor(key)[0]?.term || '';
  const catsOf = (key) => S.requirementsFor(key, entryOf(key)) || [];
  const state = { prog: A.remember('flow-prog', 'ie'), open: new Set(), focus: '' };
  if (!PROGS.some((p) => p.id === state.prog)) state.prog = 'ie';

  // Clash-free weeks of the required courses with a time (up to 400 of them)
  function requiredWeeks(t, codes) {
    const opts = codes.map((c) => optionsOf(t, c)).filter(Boolean);
    const weeks = [];
    (function dfs(i, used) {
      if (weeks.length >= 400) return;
      if (i === opts.length) { weeks.push(used); return; }
      for (const o of opts[i]) if (![...o].some((h) => used.has(h))) dfs(i + 1, new Set([...used, ...o]));
    })(0, new Set());
    return weeks;
  }

  function model() {
    const plan = SUPlan.suggest(state.prog, entryOf(state.prog));
    const cats = catsOf(state.prog);
    const kindOfCode = new Map();
    for (const c of cats) for (const code of c.courses) if (!kindOfCode.has(code)) kindOfCode.set(code, S.categoryKind(c));
    const done = new Set();
    return plan.slice(0, 8).map((codes, sem) => {
      const t = sem % 2;
      const fixed = codes.filter((c) => !SUPlan.isSlot(c));
      const weeks = requiredWeeks(t, fixed);
      const clashFree = weeks.length > 0;
      const prereqMissing = (code) => SUPlan.prereqOf(code).filter((g) => !g.some((p) => done.has(S.baseCode ? S.baseCode(p) : p) || done.has(p)));
      const slots = new Map();
      for (const c of codes.filter((c) => SUPlan.isSlot(c))) { const id = SUPlan.slotCatId(c); slots.set(id, (slots.get(id) || 0) + 1); }
      const choices = [...slots].map(([id, n]) => {
        const cat = cats.find((c) => c.id === id);
        const kind = cat ? S.categoryKind(cat) : 'free';
        const pool = cat ? cat.courses.filter((c) => !done.has(c) && !fixed.includes(c)) : [];
        const opts = pool.map((code) => {
          const o = optionsOf(t, code);
          const miss = prereqMissing(code);
          let st;
          if (!o) st = inSU(t, code) ? 'su' : 'none';
          else if (miss.length) st = 'prereq';
          else st = (weeks.length ? weeks : [new Set()]).some((w) => o.some((x) => ![...x].some((h) => w.has(h)))) ? 'ok' : 'clash';
          return { code, st, miss };
        }).filter((x) => x.st !== 'none');
        return { id, n, kind, name: cat?.name || 'Elective', opts };
      });
      const out = { sem, t, fixed, choices, clashFree, weeks: weeks.length };
      fixed.forEach((c) => done.add(c));
      return out;
    });
  }

  // ---------- drawing ----------
  const ST = {
    ok: ['ok', 'Can take: runs this term, prerequisites done, fits the week'],
    clash: ['clash', 'Runs this term but clashes with the required courses'],
    prereq: ['prereq', 'Prerequisite not done yet'],
    su: ['su', 'Runs at SU this term, no time in the block plans yet'],
  };
  function render() {
    $('prog').value = state.prog;
    const M = model();
    const allFixed = new Map();
    M.forEach((s) => s.fixed.forEach((c) => allFixed.set(c, s.sem)));
    let h = '';
    for (const s of M) {
      h += `<section class="fl-step" style="--i:${s.sem}"><div class="fl-head"><b>${esc(SUPlan.semesterTitle(s.sem))}</b>`
        + `<span class="small ${s.clashFree ? 'muted' : 'bad-num'}">${s.fixed.length} set course${s.fixed.length === 1 ? '' : 's'}${s.clashFree ? ` · ${s.weeks >= 400 ? '400+' : s.weeks} clash-free week${s.weeks === 1 ? '' : 's'}` : ' · no clash-free week'}</span></div><div class="fl-row">`;
      for (const c of s.fixed) {
        const nm = SUPlan.info(c).name;
        const noTime = !byCode[s.t].has(c);
        h += `<div class="fl-box req${noTime ? ' notime' : ''}" data-code="${esc(c)}" title="${esc(`${c} ${nm}${noTime ? ' · no time in the block plans' : ''}`)}"><b>${esc(c)}</b><span>${esc(nm)}</span></div>`;
      }
      for (const ch of s.choices) {
        const key = `${s.sem}|${ch.id}`;
        const cnt = (st) => ch.opts.filter((o) => o.st === st).length;
        const open = state.open.has(key);
        h += `<button type="button" class="fl-box slot ${esc(ch.kind)}${open ? ' open' : ''}" data-open="${esc(key)}" aria-expanded="${open}">`
          + `<b>${ch.n} × ${esc(ch.name)}</b><span>${cnt('ok')} can take${cnt('clash') ? ` · ${cnt('clash')} clash` : ''}${cnt('prereq') ? ` · ${cnt('prereq')} need prereq` : ''}</span></button>`;
      }
      h += '</div>';
      for (const ch of s.choices) {
        if (!state.open.has(`${s.sem}|${ch.id}`)) continue;
        const order = ['ok', 'clash', 'prereq', 'su'];
        const opts = [...ch.opts].sort((a, b) => order.indexOf(a.st) - order.indexOf(b.st) || A.byCode(a.code, b.code));
        h += `<div class="fl-opts"><div class="small muted">${ch.n} × ${esc(ch.name)}: ${opts.length} course${opts.length === 1 ? '' : 's'} run this term</div>`
          + (opts.length ? opts.map((o) => `<span class="fl-opt ${ST[o.st][0]}" title="${esc(`${o.code} ${SUPlan.info(o.code).name} · ${ST[o.st][1]}${o.miss.length ? `: needs ${o.miss.map((g) => g.join(' or ')).join(' and ')}` : ''}`)}">${esc(o.code)}</span>`).join('')
            : '<span class="muted small">none</span>') + '</div>';
      }
      h += '</section>';
    }
    $('flow').innerHTML = `<svg id="arrows" aria-hidden="true"></svg>${h}`;
    $('legend').innerHTML = `<span class="fl-key req">Required (set)</span> <span class="fl-key slot">Elective choice: click to open</span> `
      + Object.values(ST).map(([c, t]) => `<span class="fl-opt ${c}">${esc(t)}</span>`).join(' ');
    drawArrows(allFixed);
  }

  // prerequisite arrows between set courses (earlier semester -> later)
  function drawArrows(allFixed) {
    const root = $('flow');
    const svg = $('arrows');
    const box = root.getBoundingClientRect();
    svg.setAttribute('width', root.scrollWidth);
    svg.setAttribute('height', root.scrollHeight);
    const el = (code) => root.querySelector(`.fl-box.req[data-code="${CSS.escape(code)}"]`);
    let p = '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z"/></marker></defs>';
    for (const [code, sem] of allFixed) {
      for (const g of SUPlan.prereqOf(code)) {
        for (const pre of g) {
          if (!allFixed.has(pre) || allFixed.get(pre) >= sem) continue;
          const a = el(pre)?.getBoundingClientRect();
          const b = el(code)?.getBoundingClientRect();
          if (!a || !b) continue;
          const x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top;
          const x2 = b.left + b.width / 2 - box.left, y2 = b.top - box.top - 2;
          const on = state.focus && (state.focus === code || state.focus === pre);
          const my = (y1 + y2) / 2;
          p += `<path class="${on ? 'on' : ''}${state.focus && !on ? ' dim' : ''}" d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}" marker-end="url(#ah)"/>`;
        }
      }
    }
    svg.innerHTML = p;
    root.querySelectorAll('.fl-box.req').forEach((b) => b.classList.toggle('focus', b.dataset.code === state.focus));
  }

  $('prog').innerHTML = PROGS.map((p) => `<option value="${esc(p.id)}">${esc(p.id.toUpperCase())} – ${esc(p.name)}</option>`).join('');
  $('prog').addEventListener('change', () => { state.prog = $('prog').value; A.save('flow-prog', state.prog); state.open.clear(); state.focus = ''; render(); });
  $('flow').addEventListener('click', (ev) => {
    const slot = ev.target.closest('[data-open]');
    if (slot) { const k = slot.dataset.open; if (state.open.has(k)) state.open.delete(k); else state.open.add(k); render(); return; }
    const req = ev.target.closest('.fl-box.req');
    if (req) { state.focus = state.focus === req.dataset.code ? '' : req.dataset.code; render(); }
  });
  $('openall').addEventListener('click', () => {
    const keys = [...document.querySelectorAll('[data-open]')].map((b) => b.dataset.open);
    if (keys.every((k) => state.open.has(k))) state.open.clear(); else keys.forEach((k) => state.open.add(k));
    render();
  });
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 120); });
  render();
})();

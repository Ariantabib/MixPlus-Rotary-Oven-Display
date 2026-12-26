/* Flow engine: navigation between screens, actions (oven functions), and a small
   oven model (temperature, relays, timers) so the UI behaves like the real thing. */
(function () {
  const A = (window.App = window.App || {});
  const E = (A.engine = { history: [], cur: null, view: null, mem: {}, enterAt: 0, idleFired: false });
  const ctx = (E.ctx = {
    lang: 'fa', theme: 'dark', knock: 'medium', lamp: false, power: false, clockOffset: 0,
    sel: null, cook: null, ovenTemp: 24, speed: 10, lastInput: 0,
  });
  let P = null;
  const AMB = 24;

  E.load = function (project, keepNav) {
    P = A.upgradeProject(project);
    A.project = P;
    if (!P.saved) P.saved = [];
    if (A.knob) A.knob.skin();
    if (keepNav && E.cur && P.nodes[E.cur]) {
      E.history = E.history.filter((id) => P.nodes[id]);
      if (!E.history.length) E.history = [E.cur];
      E.refresh();
    } else {
      E.history = [];
      ctx.cook = null; ctx.sel = null; ctx.lamp = false; ctx.power = false;
      E.go(P.start && P.nodes[P.start] ? P.start : Object.keys(P.nodes)[0], { reset: true });
    }
  };

  E.mode = (id) => P.modes.find((m) => m.id === id) || P.modes[0];
  E.program = (id) => P.programs.find((p) => p.id === id);

  /* ---------- navigation ---------- */
  E.go = function (to, opt) {
    opt = opt || {};
    if (!to || to === '@stay') return E.refresh();
    if (to === '@back') {
      if (E.history.length > 1) {
        E.history.pop();
        return show(E.history[E.history.length - 1], 'back');
      }
      return E.refresh();
    }
    if (to === '@home') to = P.nodes.home ? 'home' : P.start;
    if (!P.nodes[to]) return E.toast('⚠ ' + to + ' ?');
    const idx = E.history.lastIndexOf(to);
    let dir = 'fwd';
    if (opt.reset) E.history = [to];
    else if (idx >= 0) { E.history = E.history.slice(0, idx + 1); dir = 'back'; }
    else E.history.push(to);
    show(to, dir);
  };
  E.jump = function (id) { // editor: open any screen directly
    E.ensureSel();
    if (!E.history.includes(id)) E.history.push(id);
    else E.history = E.history.slice(0, E.history.indexOf(id) + 1);
    show(id, 'fwd');
  };
  function show(id, dir) {
    E.cur = id;
    E.enterAt = performance.now();
    E.idleFired = false;
    A.screens.mount(P.nodes[id], dir);
    if (A.onNodeChange) A.onNodeChange(id);
  }
  E.refresh = function () {
    if (A.knob) A.knob.skin();
    if (E.cur && P.nodes[E.cur]) A.screens.mount(P.nodes[E.cur], 'none');
  };

  /* Follow the edge for a trigger on the current screen. */
  E.trigger = function (name, payload) {
    const from = E.cur;
    const node = P.nodes[from];
    let e = node && node.on && node.on[name];
    if (!e && name === 'long_press' && E.history.length > 1) e = { to: '@back' };
    if (!e) return false;
    if (e.action) {
      const ok = E.run(e.action, e.arg, payload);
      if (ok === false) { E.refresh(); return true; }
    }
    if (A.onEdgeFired) A.onEdgeFired(from, name);
    E.go(e.to);
    return true;
  };

  /* ---------- actions (oven functions) ---------- */
  E.actions = {
    power_on() { ctx.power = true; },
    power_off() {
      if (ctx.cook && ctx.cook.active) { E.toast(A.s('stopFirst')); return false; }
      ctx.power = false; ctx.lamp = false; ctx.cook = null;
    },
    lamp_toggle() { ctx.lamp = !ctx.lamp; E.toast(A.s(ctx.lamp ? 'lampOn' : 'lampOff')); },
    select_mode(arg, p) { ctx.sel = selFromMode(E.mode((p && p.id) || arg)); },
    select_program(arg, p) {
      const pr = E.program((p && p.id) || arg);
      if (!pr) { E.toast('⚠ ' + arg); return false; }
      ctx.sel = selFromProgram(pr);
    },
    select_saved(arg, p) {
      const sv = (P.saved || []).find((x) => x.id === ((p && p.id) || arg));
      if (!sv) return false;
      ctx.sel = Object.assign(selFromProgram(sv), { kind: 'saved' });
    },
    start_cooking() { startCook(); },
    stop_cooking() { ctx.cook = null; E.toast(A.s('stopped')); },
    end_cooking() { ctx.cook = null; },
    add_time(arg) {
      const c = ctx.cook;
      if (!c) return false;
      c.total = c.elapsed + (parseFloat(arg) || 5) * 60;
      c.phase = 'cook'; c.active = true;
      c.probeTemp = null;
      ctx.sel.time = Math.round(c.total / 60);
    },
    save_program() {
      if (!ctx.sel) return false;
      const s = ctx.sel;
      P.saved.push({ id: 's' + Date.now(), group: 'saved', name: s.name, mode: s.mode, temp: s.temp, time: s.time, image: s.image, preheat: s.start === 'preheat', probeTarget: s.probeTarget });
      if (A.commit) A.commit();
      E.toast(A.s('saved'));
    },
    set(arg) {
      const i = String(arg || '').indexOf('=');
      if (i < 0) return;
      const k = arg.slice(0, i).trim(), v = arg.slice(i + 1).trim();
      if (k.indexOf('sel.') === 0) E.ensureSel();
      A.setPath(ctx, k, isNaN(+v) || v === '' ? v : +v);
    },
    apply_clock() {
      const c = ctx._clock;
      if (!c) return;
      const n = A.now();
      const target = new Date(n.getFullYear(), n.getMonth(), n.getDate(), c.h, c.m, 0);
      ctx.clockOffset = target.getTime() - Date.now();
    },
    apply_date() {
      const d = ctx._date;
      if (!d) return;
      const g = d.cal === 'j' ? A.j2g(d.y, d.m, d.d) : [d.y, d.m, d.d];
      const n = A.now();
      const target = new Date(g[0], g[1] - 1, g[2], n.getHours(), n.getMinutes(), n.getSeconds());
      ctx.clockOffset = target.getTime() - Date.now();
    },
  };
  E.run = function (name, arg, payload) {
    const f = E.actions[name];
    if (!f) { E.toast('⚠ action: ' + name); return; }
    return f(arg, payload);
  };

  /* ---------- selection (what will be cooked) ---------- */
  function selFromMode(m) {
    return { kind: 'mode', name: m.name, image: 'mode_' + m.id, mode: m.id, temp: m.temp, time: m.time || 0, start: m.heat === false || m.preheat === false ? 'now' : 'preheat', delay: 60, probeTarget: m.probeTarget };
  }
  function selFromProgram(p) {
    const m = E.mode(p.mode);
    return {
      kind: 'program', name: p.name, image: p.image || 'mode_' + m.id, mode: m.id,
      temp: p.temp != null && p.temp !== '' ? +p.temp : m.temp, time: +p.time || 0,
      start: p.preheat === false || m.heat === false ? 'now' : 'preheat', delay: 60,
      probeTarget: m.probeTarget != null ? p.probeTarget ?? m.probeTarget : undefined,
    };
  }
  E.ensureSel = function () { if (!ctx.sel) ctx.sel = selFromMode(P.modes[0]); return ctx.sel; };

  /* Value fields edited by «value» screens. */
  E.fields = {
    temp: {
      label: 'temp', unit: '°C', step: 5,
      get: () => ctx.sel.temp, set: (v) => (ctx.sel.temp = v),
      min: () => E.mode(ctx.sel.mode).min || 30, max: () => E.mode(ctx.sel.mode).max || 250,
      fmt: (v) => A.num(v), disabled: () => E.mode(ctx.sel.mode).heat === false,
    },
    probe: {
      label: 'probeTarget', unit: '°C', step: 1,
      get: () => ctx.sel.probeTarget ?? 70, set: (v) => (ctx.sel.probeTarget = v),
      min: () => 30, max: () => 100, fmt: (v) => A.num(v),
      disabled: () => E.mode(ctx.sel.mode).probeTarget == null,
    },
    time: {
      label: 'time', step: (v, d) => (v + (d > 0 ? 0 : -1) >= 60 ? 5 : 1),
      get: () => ctx.sel.time, set: (v) => { ctx.sel.time = v; syncCookTime(); },
      min: () => 0, max: () => 300,
      fmt: (v) => (v ? A.hm(v) : '∞'),
      sub: (v) => {
        if (!v) return A.s('noTimer');
        const done = ctx.cook && ctx.cook.active ? ctx.cook.elapsed / 60 : 0;
        return A.s('endsAt') + ' ' + A.clockText(A.inMinutes(Math.max(0, v - done)));
      },
    },
    delay: {
      label: 'delay', step: 10,
      get: () => ctx.sel.delay, set: (v) => (ctx.sel.delay = v),
      min: () => 10, max: () => 720, fmt: (v) => A.hm(v),
      sub: (v) => A.s('startsAt') + ' ' + A.clockText(A.inMinutes(v)),
    },
  };
  function syncCookTime() {
    const c = ctx.cook;
    if (!c || !c.active) return;
    c.total = ctx.sel.time * 60;
    if (c.total && c.total <= c.elapsed) c.total = c.elapsed + 60;
  }

  /* ---------- oven model ---------- */
  function startCook() {
    const s = E.ensureSel();
    const m = E.mode(s.mode);
    ctx.cook = {
      active: true,
      mode: m.id,
      phase: s.start === 'delay' ? 'delay' : s.start === 'preheat' && m.heat !== false ? 'preheat' : 'cook',
      delayTotal: s.delay * 60, delayLeft: s.delay * 60,
      elapsed: 0, total: s.time * 60, heatOn: false, runNode: null, startTemp: ctx.ovenTemp,
      probeTemp: s.probeTarget == null ? null : AMB, startProbeTemp: AMB,
    };
    if (P.settings.lampOnCook !== false && s.start !== 'delay') ctx.lamp = true;
  }
  function finishCook() {
    const c = ctx.cook;
    c.phase = 'done'; c.active = false; c.heatOn = false;
    A.sound.alarm();
    const rn = P.nodes[c.runNode] || Object.values(P.nodes).find((n) => n.type === 'running');
    const e = rn && rn.on && rn.on.done;
    if (!e) return;
    const hi = E.history.indexOf(P.nodes.home ? 'home' : P.start);
    E.history = hi >= 0 ? E.history.slice(0, hi + 1) : [];
    if (e.action) E.run(e.action, e.arg);
    E.go(e.to);
  }

  E.relays = function () {
    const c = ctx.cook;
    const r = { top: 0, bottom: 0, grill: 0, ring: 0, fan: 0, turnspit: 0, lamp: ctx.lamp ? 1 : 0, cooling: ctx.ovenTemp > 55 || (c && c.active && c.phase !== 'delay') ? 1 : 0 };
    if (c && c.active && c.phase !== 'delay') {
      (E.mode(c.mode || ctx.sel.mode).relays || []).forEach((k) => {
        if (k === 'fan' || k === 'turnspit') r[k] = 1;
        else if (c.heatOn) r[k] = 1;
      });
    }
    return r;
  };

  E.tick = function (dt) {
    const sim = dt * ctx.speed;
    const c = ctx.cook;
    let heating = false;
    if (c && c.active && (c.phase === 'preheat' || c.phase === 'cook')) {
      const m = E.mode(c.mode);
      const target = m.heat === false ? 0 : ctx.sel.temp;
      if (target) {
        if (ctx.ovenTemp < target - 3) c.heatOn = true;
        else if (ctx.ovenTemp > target + 1) c.heatOn = false;
      } else c.heatOn = false;
      heating = c.heatOn;
    }
    if (heating) ctx.ovenTemp += Math.max(0.15, 1.5 - (ctx.ovenTemp - AMB) / 220) * sim;
    else ctx.ovenTemp += (AMB - ctx.ovenTemp) * Math.min(1, 0.004 * sim);

    if (c && c.active) {
      if (c.phase === 'delay') {
        c.delayLeft -= sim;
        if (c.delayLeft <= 0) {
          c.phase = 'cook';
          if (P.settings.lampOnCook !== false) ctx.lamp = true;
          A.sound.beep(2); E.toast(A.s('delayDone'));
        }
      } else if (c.phase === 'preheat') {
        if (ctx.ovenTemp >= ctx.sel.temp - 2) {
          c.phase = 'cook';
          A.sound.beep(3); E.toast(A.s('preheatDone'));
        }
      } else if (c.phase === 'cook') {
        c.elapsed += sim;
        if (c.probeTemp != null) {
          // Simulate the food warming more slowly than the oven chamber.
          c.probeTemp += (ctx.ovenTemp - c.probeTemp) * -Math.expm1(-sim / 300);
        }
        const probeDone = c.probeTemp != null && c.probeTemp >= ctx.sel.probeTarget;
        if (probeDone || (c.total > 0 && c.elapsed >= c.total)) finishCook();
      }
    }

    // idle trigger (never while cooking)
    const node = P && P.nodes[E.cur];
    if (node && node.params && node.params.idle && !E.idleFired && !(ctx.cook && ctx.cook.active)) {
      const since = performance.now() - Math.max(ctx.lastInput, E.enterAt);
      if (since > node.params.idle * 1000) { E.idleFired = true; E.trigger('idle'); }
    }
    if (E.view && E.view.tick) E.view.tick(dt);
    A.screens.tick(dt);
  };

  /* ---------- input from the knob ---------- */
  E.input = function (ev) {
    ctx.lastInput = performance.now();
    E.idleFired = false;
    if (ev === 'knock') {
      if (ctx.knock !== 'off') E.actions.lamp_toggle();
      if (E.view && E.view.wake) E.view.wake();
      return;
    }
    const v = E.view;
    if (!v) return;
    if (ev === 'cw' || ev === 'ccw') { if (v.rotate) v.rotate(ev === 'cw' ? 1 : -1); }
    else if (ev === 'press') { if (v.press) v.press(); else E.trigger('press'); }
    else if (ev === 'long') { if (v.long) v.long(); else E.trigger('long_press'); }
  };

  E.toast = (msg) => A.screens && A.screens.toast(msg);
})();

/* Screen templates rendered inside the round 466×466 TFT.
   Interaction everywhere: turn = change, click = forward/select, hold = back.
   Each template returns a view: { el, rotate(d), press(), long(), tick(dt), wake() }. */
(function () {
  const A = window.App, E = A.engine, ctx = E.ctx;
  const t = A.t, s = A.s, num = A.num;
  const S = (A.screens = { types: {} });
  let disp, layer, toastEl, statusEl, enterDir = 'fwd', toastTimer, statusKey = '';

  const div = (cls, html) => {
    const d = document.createElement('div');
    d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  };
  const img = (key, cls) => `<img class="${cls || ''}" src="${A.asset(key)}" alt="" draggable="false" decoding="sync">`;
  function ovenPicture(mode, cls) {
    const relays = mode.relays || [];
    const layer = (name, style = '') =>
      `<img class="${style}" src="assets/oven/${name}.webp" alt="" draggable="false">`;
    const heater = (name, active) => layer(active ? name + '-on' : name, name);
    const spit = relays.includes('turnspit');
    const probe = mode.probeTarget != null;
    const fan = relays.includes('fan');
    const dimRear = spit || probe;
    return `<span class="fanpic oven-picture ${dimRear ? 'dim-rear' : ''} ${cls || ''}">
      ${img('assets/ui/mode_fan_base.webp', 'oven-frame')}
      ${layer('rails')}
      ${heater('lower', relays.includes('bottom'))}
      ${heater('upper', relays.includes('top') || relays.includes('grill'))}
      ${heater('rear', relays.includes('ring'))}
      ${layer('stationary', 'still')}
      ${fan ? layer('rotating', 'moving') : ''}
      ${spit ? '<span class="skewer">' + layer('forks', 'forks') + layer('axis') + '</span>' : ''}
      ${probe ? layer('probe', 'probe') : ''}
    </span>`;
  }

  const pic = (key, cls) => {
    if (key && key.startsWith('mode_') && E.ctx.theme !== 'light' && !A.project.assets?.[key] && !A.dropIns[key]) {
      const mode = A.project.modes.find((m) => 'mode_' + m.id === key);
      if (mode) return ovenPicture(mode, cls);
    }
    const f = A.fanOf(key);
    if (!f) return img(key, cls);
    return `<span class="fanpic ${cls || ''}"><img src="${f.base}" alt="" draggable="false" decoding="sync"><img class="blades" src="${f.blades}" alt="" draggable="false" decoding="sync"
      style="width:${f.size}%;height:${f.size}%;left:${f.x - f.size / 2}%;top:${f.y - f.size / 2}%"></span>`;
  };
  const MINI_FAN = '<svg class="mini-fan" viewBox="-12 -12 24 24" fill="currentColor">' +
    [0, 90, 180, 270].map((a) => `<path d="M0 0C-5 -3 -5.5 -10 -.5 -11.5C3 -12 5 -9.5 4.5 -8C2.5 -6.5 1.5 -4 0 0Z" transform="rotate(${a})"/>`).join('') + '<circle r="2.6"/></svg>';
  /* Long titles (some languages) shrink a little instead of running into the round edge. */
  function fitText(el, size) {
    el.style.fontSize = size + 'px';
    if (el.clientWidth && el.scrollWidth > el.clientWidth) el.style.fontSize = Math.max(17, Math.floor((size * el.clientWidth) / el.scrollWidth)) + 'px';
  }
  const bump = (el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };

  S.init = function (el) {
    disp = el;
    disp.innerHTML = '<div class="layer"></div><div class="status"></div><div class="dtoast"></div>';
    layer = disp.querySelector('.layer');
    statusEl = disp.querySelector('.status');
    toastEl = disp.querySelector('.dtoast');
  };

  S.mount = function (node, dir) {
    enterDir = dir;
    const old = A.$$('.scr:not(.leave)', layer);
    const make = S.types[node.type] || S.types._unknown;
    let v;
    try { v = make(node); } catch (err) { console.error(err); v = S.types._error(node, err); }
    v.node = node;
    E.view = v;
    v.el.classList.add('scr', 'scr-' + node.type);
    if (dir !== 'none') v.el.classList.add(dir === 'back' ? 'enter-back' : 'enter-fwd');
    layer.appendChild(v.el);
    old.forEach((o) => {
      if (dir === 'none') o.remove();
      else { o.classList.add('leave'); setTimeout(() => o.remove(), 260); }
    });
    disp.setAttribute('dir', A.lang() === 'fa' ? 'rtl' : 'ltr');
    disp.classList.toggle('light', ctx.theme === 'light');
    const label = v.el.querySelector('.dial-label');
    if (label) fitText(label, 28); // can only be measured once it is on the page
    if (v.enter) v.enter();
    statusKey = null;
    S.tick(0);
  };

  S.toast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
  };

  /* Tiny status line at the top edge: light + cooking (hidden on the cooking screen). */
  let stAcc = 0;
  S.tick = function (dt) {
    stAcc += dt;
    if (dt && stAcc < 0.25) return;
    stAcc = 0;
    const type = E.view && E.view.node && E.view.node.type;
    const c = ctx.cook;
    let html = '';
    if (type !== 'blank' && type !== 'splash') {
      if (c && c.active && type !== 'running') {
        let txt;
        if (c.phase === 'delay') txt = A.mmss(c.delayLeft);
        else if (c.phase === 'preheat') txt = A.deg(Math.round(ctx.ovenTemp));
        else txt = c.probeTemp != null ? A.deg(Math.floor(c.probeTemp)) : c.total ? A.mmss(c.total - c.elapsed) : A.deg(Math.round(ctx.ovenTemp));
        html += `<span class="st-cook"><i></i>${txt}</span>`;
      }
      if (ctx.lamp && type !== 'clock' && type !== 'running') html += `<span class="st-lamp">${img('ui_lamp')}</span>`;
    }
    if (html !== statusKey) { statusEl.innerHTML = html; statusKey = html; }
  };

  /* ================= splash ================= */
  S.types.splash = function (node) {
    const p = node.params || {};
    const el = div('', `${img(p.image || 'logo', 'splash-img')}${t(p.text) ? `<div class="splash-text">${A.esc(t(p.text))}</div>` : ''}`);
    let tt = 0, done = false;
    const fire = () => { if (!done) { done = true; E.trigger('timeout'); } };
    return { el, tick(dt) { tt += dt; if (tt >= (+p.duration || 2)) fire(); }, press: fire, rotate() {}, long: fire };
  };

  /* ================= clock (oven off) ================= */
  S.types.clock = function (node) {
    // 60 tick marks around the rim; the current second lights up — uses the whole circle.
    let ticks = '';
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, r1 = i % 5 ? 216 : 210, r2 = 224;
      ticks += `<line data-i="${i}" x1="${(233 + r1 * Math.cos(a)).toFixed(1)}" y1="${(233 + r1 * Math.sin(a)).toFixed(1)}" x2="${(233 + r2 * Math.cos(a)).toFixed(1)}" y2="${(233 + r2 * Math.sin(a)).toFixed(1)}" class="${i % 5 ? '' : 'h'}"/>`;
    }
    const el = div('', `<svg class="clk-ticks" viewBox="0 0 466 466">${ticks}</svg>
      <div class="clk-time"></div><div class="clk-date"></div><div class="clk-pw">${img('ui_power')}</div>`);
    const T = el.querySelector('.clk-time'), D = el.querySelector('.clk-date'), L = A.$$('.clk-ticks line', el);
    let acc = 1, lastS = -1;
    const draw = () => {
      const d = A.now();
      T.innerHTML = num(A.pad(d.getHours())) + '<b>:</b>' + num(A.pad(d.getMinutes()));
      D.textContent = A.dateText(d);
      const sec = d.getSeconds();
      if (sec !== lastS) { lastS = sec; L.forEach((l, i) => l.classList.toggle('on', i <= sec)); }
      el.classList.toggle('awake', performance.now() - ctx.lastInput < 6000);
    };
    draw();
    return {
      el,
      tick(dt) { acc += dt; if (acc > 0.25) { acc = 0; draw(); } },
      rotate: draw, wake: draw,
      press() { if (!E.trigger('press')) draw(); },
      long() { if (node.on?.long_press) E.trigger('long_press'); },
    };
  };

  /* ================= blank (screen off) ================= */
  S.types.blank = function () {
    const el = div('');
    const w = () => E.trigger('wake');
    return { el, rotate: w, press: w, long: w, wake: w };
  };

  /* ================= menus ================= */
  function cond(c) {
    const cooking = !!(ctx.cook && ctx.cook.active);
    if (c === 'cooking') return cooking;
    if (c === '!cooking') return !cooking;
    return true;
  }
  function progDesc(pr) {
    const m = E.mode(pr.mode);
    const parts = [];
    if (m.heat !== false && pr.temp) parts.push(A.deg(pr.temp));
    parts.push(A.durText(+pr.time || 0));
    return parts.join('  ·  ');
  }
  S.menuItems = function (node) {
    const p = node.params || {};
    let arr = (node.items || []).filter((it) => !it.showIf || cond(it.showIf)).map((it) => Object.assign({}, it, { kind: 'static' }));
    const src = p.source, P = A.project;
    const fromProg = (pr) => ({ id: pr.id, label: pr.name, desc: progDesc(pr), icon: pr.image || 'mode_' + pr.mode, kind: 'src', payload: { id: pr.id } });
    if (src === 'modes') arr = arr.concat(P.modes.map((m) => ({ id: m.id, label: m.name, desc: m.desc, icon: 'mode_' + m.id, kind: 'src', payload: { id: m.id } })));
    else if (src && src.indexOf('programs:') === 0) arr = arr.concat(P.programs.filter((x) => x.group === src.split(':')[1]).map(fromProg));
    else if (src === 'saved') arr = arr.concat((P.saved || []).map(fromProg));
    return arr;
  };
  function itemSub(it) {
    if (it.sub === 'lamp') return ctx.lamp ? s('on') : s('off');
    if (it.sub === 'cook' && ctx.cook) {
      const c = ctx.cook;
      if (c.phase === 'delay') return s('waiting') + '  ' + A.mmss(c.delayLeft);
      if (c.phase === 'preheat') return s('preheating') + '  ' + A.deg(Math.round(ctx.ovenTemp));
      return c.total ? A.mmss(c.total - c.elapsed) : s('cooking');
    }
    return t(it.desc);
  }
  /* Stateful icons: an item whose sub is "lamp" shows icon_on / icon_off. */
  function itemIcon(it) {
    if (it.sub === 'lamp' && it.icon) {
      const k = it.icon.replace(/_(on|off)$/, '') + (ctx.lamp ? '_on' : '_off');
      if (A.hasAsset(k)) return k;
    }
    return it.icon;
  }
  S.itemIcon = itemIcon;

  S.types.menu = function (node) {
    const p = node.params || {};
    let layout = p.layout || 'list';
    if (layout === 'ring') layout = 'carousel'; // one dial pattern for every rotating menu
    const items = S.menuItems(node);
    const n = items.length;
    const el = div('lay-' + layout + (p.header ? ' has-head' : ''));
    let focus = enterDir === 'back' || enterDir === 'none' ? E.mem[E.cur] || 0 : +p.focus || 0;
    if (focus >= n) focus = 0;
    E.mem[E.cur] = focus; // every menu remembers its own position (a node has no id of its own, E.cur is its key)
    const isChecked = (it) => p.checkField && String(A.getPath(ctx, p.checkField)) === String(it.value != null ? it.value : it.id);
    const header = p.header ? `<div class="m-title">${A.esc(t(p.header))}</div>` : '';
    const wrap = layout !== 'list';

    if (!n) {
      el.innerHTML = `${header}${p.headerImage ? img(p.headerImage, 'empty-img') : ''}<div class="m-empty">${A.esc(t(p.empty) || '—').replace(/\n/g, '<br>')}</div>`;
      return { el, rotate() { bump(el); }, press() {}, long() { E.trigger('long_press'); } };
    }

    let update;
    if (layout === 'carousel') {
      /* Dial: title above, big icon in the centre, short description below.
         Neighbours peek from the sides; a teal dot travels the rim like the ring you turn. */
      const RD = 219;
      const step = 360 / n;
      const himg = p.headerImage ? img(p.headerImage, 'dial-himg') : ''; // big picture on top, smaller items below it
      if (himg) el.classList.add('has-himg');
      const isMode = p.source === 'modes';
      el.classList.toggle('mode-carousel', isMode);
      const gap = himg ? 92 : isMode ? 183 : 178;
      const small = himg ? 0.6 : isMode ? 0.19 : 0.24;
      el.innerHTML = `${header}${himg}
        <svg class="rim-svg" viewBox="0 0 466 466"><circle class="rim-track" cx="233" cy="233" r="${RD}"/>
          <circle class="rim-arc" cx="233" cy="233" r="${RD}" style="stroke-dasharray:${((2 * Math.PI * RD) / n).toFixed(1)} ${(2 * Math.PI * RD).toFixed(1)}"/></svg>
        <div class="dial-label"></div>
        <div class="dial-track">${items.map((it) => `<div class="di">${pic(itemIcon(it))}</div>`).join('')}</div>
        <div class="dial-sub"></div>
        <div class="dial-count"></div>`;
      const dis = A.$$('.di', el), arc = el.querySelector('.rim-arc');
      const L = el.querySelector('.dial-label'), D = el.querySelector('.dial-sub'), C = el.querySelector('.dial-count');
      const rtl = A.lang() === 'fa';
      let angle = focus * step;
      update = (d) => {
        dis.forEach((c, i) => {
          let off = (((i - focus) % n) + n) % n;
          if (off > n / 2) off -= n;
          const x = (rtl ? -1 : 1) * off * gap; // neighbours sit between the big picture and the rim
          c.style.transform = `translate(-50%,-50%) translateX(${x}px) scale(${off ? small : 1})`;
          c.style.opacity = Math.abs(off) > 1 || (n < 3 && off) ? 0 : off ? 0.22 : 1;
          c.classList.toggle('on', off === 0);
        });
        // rim segment: the selected slice of the circle (clockwise = next item)
        angle += (d || 0) * step;
        arc.style.transform = `rotate(${angle - 90 - step / 2}deg)`;
        if (d) [L, D].forEach((x) => { x.classList.remove('swap'); void x.offsetWidth; x.classList.add('swap'); });
        L.textContent = t(items[focus].label);
        fitText(L, 28);
        D.textContent = itemSub(items[focus]);
        el.classList.toggle('no-sub', !D.textContent); // no text below: the picture uses that space
        C.textContent = !isMode && n > 1 ? num(focus + 1) + ' / ' + num(n) : '';
      };
    } else if (layout === 'grid') {
      const cols = +p.cols || (n <= 4 ? 2 : 3);
      el.innerHTML = `${header}<div class="grid" style="--cols:${cols}">${items
        .map((it) => `<div class="gt">${img(itemIcon(it))}<span>${A.esc(t(it.label))}</span></div>`).join('')}</div>`;
      const gts = A.$$('.gt', el);
      update = () => gts.forEach((g, i) => g.classList.toggle('on', i === focus));
    } else {
      /* Wheel list that follows the circle: the middle row is widest, rows above/below shrink and fade
         like a drum, so nothing is ever cut by the round edge. */
      const himg = p.headerImage ? img(p.headerImage, 'list-himg') : '';
      el.innerHTML = `${himg}${header}<div class="list-win"><div class="list-sel"></div>${items
        .map((it) => `<div class="li">${it.icon ? img(itemIcon(it)) : ''}<span>${A.esc(t(it.label))}</span><i class="chk">${img('ui_check')}</i></div>`).join('')}</div>`;
      if (p.headerImage) el.classList.add('has-himg');
      const lis = A.$$('.li', el);
      const cy = p.headerImage ? 290 : p.header ? 252 : 233;
      const gap = p.headerImage ? 56 : 64;
      el.querySelector('.list-sel').style.top = cy + 'px';
      update = () => lis.forEach((li, i) => {
        const off = i - focus, ad = Math.abs(off);
        const y = cy + off * gap * (ad > 1 ? 0.92 : 1);
        const chord = 2 * Math.sqrt(Math.max(0, 226 * 226 - (y - 233) * (y - 233)));
        const sc = [1, 0.8, 0.64][ad] || 0.5;
        li.style.top = y + 'px';
        li.style.width = Math.min(310, chord - 40) / sc + 'px';
        li.style.transform = `translate(-50%,-50%) scale(${sc})`;
        li.style.opacity = ad > 2 || chord < 120 ? 0 : [1, 0.45, 0.16][ad];
        li.classList.toggle('on', off === 0);
        li.classList.toggle('checked', !!isChecked(items[i]));
      });
    }
    update(0);

    return {
      el,
      rotate(d) {
        const nf = wrap ? (focus + d + n) % n : A.clamp(focus + d, 0, n - 1);
        if (nf === focus) return bump(el);
        focus = nf;
        E.mem[E.cur] = focus;
        update(d);
      },
      press() {
        const it = items[focus];
        E.mem[E.cur] = focus;
        A.sound.select();
        const k = 'item:' + it.id;
        if (node.on && node.on[k]) E.trigger(k, it.payload || it);
        else if (it.kind === 'src') E.trigger('pick', it.payload);
        else E.trigger('press', it);
      },
      long() { E.trigger('long_press'); },
      tick() {
        if (layout === 'carousel' && items[focus].sub) el.querySelector('.dial-sub').textContent = itemSub(items[focus]);
      },
    };
  };

  /* ================= value (arc gauge) ================= */
  const GR = 204, GC = 2 * Math.PI * GR, GA = GC * 0.75;
  function gaugeSvg() {
    return `<svg class="gauge" viewBox="0 0 466 466">
      <circle class="g-track" cx="233" cy="233" r="${GR}" style="stroke-dasharray:${GA} ${GC}"/>
      <circle class="g-val" cx="233" cy="233" r="${GR}" style="stroke-dasharray:0 ${GC}"/>
      <circle class="g-dot" cx="233" cy="233" r="9"/></svg>`;
  }
  function setGauge(el, ratio) {
    ratio = A.clamp(ratio, 0, 1);
    el.querySelector('.g-val').style.strokeDasharray = `${GA * ratio} ${GC}`;
    const a = ((135 + 270 * ratio) * Math.PI) / 180;
    const dot = el.querySelector('.g-dot');
    dot.setAttribute('cx', (233 + GR * Math.cos(a)).toFixed(1));
    dot.setAttribute('cy', (233 + GR * Math.sin(a)).toFixed(1));
  }

  S.types.value = function (node) {
    E.ensureSel();
    const p = node.params || {};
    if (p.init === 'clock' || p.init === 'date') return segView(node);
    const F = E.fields[p.field || 'temp'] || E.fields.temp;
    const orig = F.get();
    let v = orig, lastT = 0;
    const isTemp = F.unit === '°C';
    const el = div(isTemp ? 'heat' : '', `${gaugeSvg()}<div class="val-label">${A.esc(t(p.label) || s(F.label))}</div>
      <div class="val-big"></div><div class="val-sub"></div>
      <div class="g-min">${F.fmt(F.min())}</div><div class="g-max">${F.fmt(F.max())}</div>`);
    const big = el.querySelector('.val-big'), sub = el.querySelector('.val-sub');
    const draw = () => {
      big.innerHTML = F.disabled && F.disabled() ? `<small>${s('noHeat')}</small>` : F.fmt(v) + (F.unit ? `<span>${F.unit}</span>` : '');
      sub.textContent = F.sub ? F.sub(v) : '';
      setGauge(el, (v - F.min()) / Math.max(1, F.max() - F.min()));
    };
    draw();
    return {
      el,
      rotate(d) {
        if (F.disabled && F.disabled()) return bump(el);
        const now = performance.now();
        const fast = now - lastT < 110;
        lastT = now;
        let st = typeof F.step === 'function' ? F.step(v, d) : F.step;
        if (fast) st *= 2;
        const nv = A.clamp(v + d * st, F.min(), F.max());
        if (nv === v) return bump(el);
        v = nv;
        F.set(v);
        draw();
      },
      press() { A.sound.select(); E.trigger('press'); },
      long() { F.set(orig); E.trigger('long_press'); },
    };
  };

  /* Clock (h:m) and date (d m y — Jalali when Persian). Click = next part, hold = previous part / back. */
  function segView(node) {
    const p = node.params || {};
    const d = A.now();
    let segs;
    if (p.init === 'clock') {
      segs = [
        { k: 'h', label: s('hour'), v: d.getHours(), min: 0, max: 23, wrap: true },
        { k: 'm', label: s('minute'), v: d.getMinutes(), min: 0, max: 59, wrap: true },
      ];
    } else {
      const fa = A.lang() === 'fa';
      const [y, m, dd] = fa ? A.g2j(d.getFullYear(), d.getMonth() + 1, d.getDate()) : [d.getFullYear(), d.getMonth() + 1, d.getDate()];
      segs = [
        { k: 'd', label: s('day'), v: dd, min: 1, max: 31, wrap: true },
        { k: 'm', label: s('month'), v: m, min: 1, max: 12, wrap: true, name: fa ? 'j' : 'g' },
        { k: 'y', label: s('year'), v: y, min: fa ? 1400 : 2020, max: fa ? 1430 : 2050 },
      ];
    }
    let idx = 0;
    const el = div('seg-view', `${gaugeSvg()}<div class="val-label">${A.esc(t(p.label))}</div>
      <div class="seg-big"></div><div class="val-sub seg-sub"></div><div class="seg-steps">${segs.map(() => '<i></i>').join('')}</div>`);
    const big = el.querySelector('.seg-big'), sub = el.querySelector('.seg-sub'), steps = A.$$('.seg-steps i', el);
    const fmtSeg = (sg) => (sg.name ? A.monthName(sg.name, sg.v) : num(sg.k === 'y' ? sg.v : A.pad(sg.v)));
    const draw = () => {
      const sep = p.init === 'clock' ? '<b>:</b>' : '<b> </b>';
      big.innerHTML = segs.map((sg, i) => `<span class="${i === idx ? 'on' : ''}">${fmtSeg(sg)}</span>`).join(sep);
      sub.textContent = segs[idx].label;
      steps.forEach((x, i) => x.classList.toggle('on', i === idx));
      setGauge(el, (segs[idx].v - segs[idx].min) / Math.max(1, segs[idx].max - segs[idx].min));
    };
    draw();
    return {
      el,
      rotate(dd) {
        const sg = segs[idx];
        let nv = sg.v + dd;
        if (nv > sg.max) nv = sg.wrap ? sg.min : sg.max;
        if (nv < sg.min) nv = sg.wrap ? sg.max : sg.min;
        sg.v = nv;
        draw();
      },
      press() {
        A.sound.select();
        if (idx < segs.length - 1) { idx++; draw(); return; }
        const o = {};
        segs.forEach((sg) => (o[sg.k] = sg.v));
        if (p.init === 'clock') ctx._clock = o;
        else ctx._date = { cal: A.lang() === 'fa' ? 'j' : 'g', y: o.y, m: o.m, d: o.d };
        E.trigger('press');
      },
      long() { if (idx > 0) { idx--; draw(); } else E.trigger('long_press'); },
    };
  }

  /* ================= summary (cooking setup) ================= */
  S.types.summary = function (node) {
    const sel = E.ensureSel();
    const p = node.params || {};
    const m = E.mode(sel.mode);
    const rows = (p.rows || []).filter((row) => row.showIf !== 'probe' || m.probeTarget != null).concat([{ id: 'go' }]);
    const hasProbeRow = rows.some((row) => row.field === 'probe');
    let focus = enterDir === 'fwd' ? rows.length - 1 : A.clamp(E.mem[E.cur] ?? rows.length - 1, 0, rows.length - 1);
    const val = (f) => {
      if (f === 'temp') return m.heat === false ? s('noHeat') : A.deg(sel.temp);
      if (f === 'probe') return A.deg(sel.probeTarget);
      if (f === 'time') return sel.time ? A.durText(sel.time) : s('noTimer');
      if (f === 'start') return sel.start === 'delay' ? s('delayed') + ' ' + A.hm(sel.delay) : s(sel.start === 'preheat' ? 'preheat' : 'now');
      if (f === 'mode') return t(m.name);
      return A.esc(A.getPath(ctx, f));
    };
    const lab = { temp: s('temp'), probe: s('probeTarget'), time: s('time'), start: s('startMode'), mode: '' };
    const el = div(hasProbeRow ? 'sum-probe' : '', `${pic(sel.image, 'sum-img')}<div class="sum-name">${A.esc(t(sel.name))}</div>
      <div class="sum-rows">${rows.slice(0, -1)
        .map((r) => `<div class="sr"><span>${A.esc(t(r.label) || lab[r.field] || r.field)}</span><b>${val(r.field)}</b></div>`).join('')}</div>
      <div class="sum-go">${A.esc(t(p.goLabel) || s('start'))}</div>`);
    const els = A.$$('.sr', el).concat([el.querySelector('.sum-go')]);
    const draw = () => els.forEach((x, i) => x.classList.toggle('on', i === focus));
    draw();
    return {
      el,
      rotate(d) { focus = (focus + d + els.length) % els.length; E.mem[E.cur] = focus; draw(); },
      press() { E.mem[E.cur] = focus; A.sound.select(); E.trigger('item:' + rows[focus].id); },
      long() { E.trigger('long_press'); },
    };
  };

  /* ================= running (cooking status) ================= */
  const RR = 221, RC = 2 * Math.PI * RR;
  const RELAY_LABEL = {
    top: { fa: 'بالا', en: 'Top', tr: 'Üst' }, bottom: { fa: 'پایین', en: 'Bottom', tr: 'Alt' }, grill: { fa: 'گریل', en: 'Grill', tr: 'Izgara' },
    ring: { fa: 'حلقوی', en: 'Ring', tr: 'Halka' }, fan: { fa: 'فن', en: 'Fan', tr: 'Fan' }, turnspit: { fa: 'سیخ', en: 'Spit', tr: 'Şiş' },
    lamp: { fa: 'چراغ', en: 'Light', tr: 'Lamba' },
  };
  S.types.running = function (node) {
    const el = div('', `<svg class="run-ring" viewBox="0 0 466 466">
        <circle class="rr-track" cx="233" cy="233" r="${RR}"/>
        <circle class="rr-val" cx="233" cy="233" r="${RR}" style="stroke-dasharray:0 ${RC}"/>
        <circle class="rr-dot" cx="233" cy="12" r="7"/></svg>
      <div class="run-mode"></div><div class="run-title"></div><div class="run-big"></div><div class="run-sub"></div><div class="run-elems"></div>`);
    const q = (c) => el.querySelector(c);
    const ring = q('.rr-val'), dot = q('.rr-dot'), modeImg = q('.run-mode'), title = q('.run-title'), big = q('.run-big'), sub = q('.run-sub'), elems = q('.run-elems');
    let acc = 1, elemKey = '';
    const draw = () => {
      const c = ctx.cook;
      if (!c) {
        title.textContent = s('noCook'); big.textContent = '—'; sub.textContent = ''; elems.innerHTML = '';
        ring.style.strokeDasharray = `0 ${RC}`;
        return;
      }
      const sel = E.ensureSel();
      if (!modeImg.firstChild) modeImg.innerHTML = pic(sel.image);
      let ratio = 0, cls = '';
      const T = Math.round(ctx.ovenTemp);
      title.textContent = t(sel.name);
      if (c.phase === 'delay') {
        big.textContent = A.mmss(c.delayLeft);
        sub.textContent = s('waiting') + ' · ' + s('startsAt') + ' ' + A.clockText(new Date(A.now().getTime() + c.delayLeft * 1000));
        ratio = 1 - c.delayLeft / Math.max(1, c.delayTotal); cls = 'dim';
      } else if (c.phase === 'preheat') {
        big.innerHTML = num(T) + '<span>°</span>';
        sub.textContent = s('preheating') + ' · ' + s('target') + ' ' + A.deg(sel.temp);
        ratio = (ctx.ovenTemp - c.startTemp) / Math.max(1, sel.temp - c.startTemp); cls = 'heat';
      } else if (c.phase === 'cook' && c.probeTemp != null) {
        big.innerHTML = num(Math.floor(c.probeTemp)) + '<span>°</span>';
        sub.textContent = s('probe') + ' · ' + s('target') + ' ' + A.deg(sel.probeTarget);
        if (c.total) sub.textContent += ' · ' + A.mmss(c.total - c.elapsed);
        ratio = (c.probeTemp - c.startProbeTemp) / Math.max(1, sel.probeTarget - c.startProbeTemp);
      } else if (c.phase === 'cook') {
        const heat = E.mode(c.mode).heat !== false;
        if (c.total) { big.textContent = A.mmss(c.total - c.elapsed); ratio = c.elapsed / c.total; }
        else { big.textContent = A.mmss(c.elapsed); ratio = 1; cls = 'spin'; }
        sub.textContent = heat ? A.deg(T) + '  ·  ' + s('target') + ' ' + A.deg(sel.temp) : s('noHeat');
      } else {
        big.textContent = A.mmss(0); ratio = 1;
      }
      ratio = A.clamp(ratio, 0, 1);
      ring.style.strokeDasharray = `${RC * ratio} ${RC}`;
      const a = (ratio * 360 - 90) * Math.PI / 180;
      dot.setAttribute('cx', (233 + RR * Math.cos(a)).toFixed(1));
      dot.setAttribute('cy', (233 + RR * Math.sin(a)).toFixed(1));
      el.classList.remove('dim', 'heat', 'spin');
      if (cls) el.classList.add(cls);

      // active elements sit on a bottom arc, following the round edge
      const r = E.relays();
      el.classList.toggle('spit-on', !!r.turnspit);
      el.classList.toggle('fan-on', !!r.fan); // the fan in the picture turns only while the real fan runs
      const keys = Object.keys(RELAY_LABEL).filter((k) => (k === 'lamp' ? true : (E.mode(c.mode).relays || []).indexOf(k) >= 0));
      const key = keys.join();
      if (key !== elemKey) {
        elemKey = key;
        const span = 15, R2 = 176;
        elems.innerHTML = keys.map((k, i) => {
          const ang = (90 + (i - (keys.length - 1) / 2) * span * (A.lang() === 'fa' ? -1 : 1)) * Math.PI / 180;
          const x = 233 + R2 * Math.cos(ang), y = 233 + R2 * Math.sin(ang);
          const kind = k === 'fan' || k === 'turnspit' ? 'air' : k === 'lamp' ? 'lamp' : 'heat';
          return `<i class="${kind}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${k === 'fan' ? MINI_FAN : ''}${A.esc(t(RELAY_LABEL[k]))}</i>`;
        }).join('');
      }
      keys.forEach((k, i) => elems.children[i].classList.toggle('on', !!r[k])); // only the state changes, so the small fan never jumps
    };
    return {
      el,
      enter() { if (ctx.cook) ctx.cook.runNode = E.cur; draw(); },
      tick(dt) { acc += dt; if (acc > 0.2) { acc = 0; draw(); } },
      rotate() {},
      press() { A.sound.select(); E.trigger('press'); },
      long() { E.trigger('long_press'); },
    };
  };

  /* ================= confirm ================= */
  S.types.confirm = function (node) {
    const p = node.params || {};
    let focus = 0; // 0 = no (safe default), 1 = yes
    const el = div('', `${p.icon ? img(p.icon, 'cf-img') : ''}<div class="cf-text">${A.esc(t(p.text) || '?')}</div>
      <div class="cf-btns"><div class="cf-b cf-no">${A.esc(t(p.no) || '✕')}</div><div class="cf-b cf-yes">${A.esc(t(p.yes) || '✓')}</div></div>`);
    const bs = [el.querySelector('.cf-no'), el.querySelector('.cf-yes')];
    const draw = () => bs.forEach((b, i) => b.classList.toggle('on', i === focus));
    draw();
    return {
      el,
      rotate() { focus = focus ? 0 : 1; draw(); },
      press() { A.sound.select(); E.trigger(focus ? 'yes' : 'no'); },
      long() { E.trigger('no'); },
    };
  };

  S.types._unknown = function (node) {
    return { el: div('scr-msg', `<div>${A.esc(node.type)}?</div>`), rotate() {}, press() { E.trigger('press'); }, long() { E.trigger('long_press'); } };
  };
  S.types._error = function (node, err) {
    return { el: div('scr-msg', `<div>⚠<br><small>${A.esc(err.message)}</small></div>`), rotate() {}, press() {}, long() { E.trigger('long_press'); } };
  };
})();

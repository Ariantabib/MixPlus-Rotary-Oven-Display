/* The 3D knob: rotating knurled bezel, push-in frame, round glass display.
   Mouse: drag the ring to turn, wheel to turn, click/hold the screen to push.
   Keyboard: ← → (or ↑ ↓) turn, Space/Enter push (hold = long press), K = knock. */
(function () {
  const A = window.App;

  /* ---------- sound ---------- */
  const SD = (A.sound = { muted: false, ac: null });
  function ac() {
    if (!SD.ac) { try { SD.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (SD.ac.state === 'suspended') SD.ac.resume();
    return SD.ac;
  }
  function blip(freq, dur, type, vol, delay) {
    if (SD.muted) return;
    const a = ac();
    if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t0 = a.currentTime + (delay || 0);
    g.gain.setValueAtTime(vol || 0.12, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }
  SD.tick = () => blip(2600, 0.018, 'square', 0.035);
  SD.press = () => blip(820, 0.045, 'triangle', 0.12);
  SD.select = () => blip(1480, 0.05, 'sine', 0.07);
  SD.long = () => { blip(660, 0.08, 'sine', 0.13); blip(990, 0.12, 'sine', 0.13, 0.08); };
  SD.beep = (n) => { for (let i = 0; i < (n || 1); i++) blip(1320, 0.12, 'sine', 0.14, i * 0.2); };
  SD.alarm = () => { for (let i = 0; i < 6; i++) blip(i % 2 ? 1560 : 1240, 0.15, 'sine', 0.15, i * 0.22); };
  SD.knock = () => { blip(150, 0.09, 'sine', 0.35); blip(130, 0.09, 'sine', 0.35, 0.13); };

  /* ---------- knob ---------- */
  const K = (A.knob = { angle: 0, detent: 15 });
  let stage, knob, bezel, lp, lpCircle, mount;
  let pressing = false, pressT0 = 0, longFired = false, rafId = 0;

  K.init = function (m) {
    mount = m;
    mount.innerHTML = `
      <div class="stage">
        <div class="knob">
          <div class="k-recess"></div>
          <div class="kbody">
            <div class="bezel"></div>
            <div class="bezel-light"></div>
            <div class="face">
              <div class="screen"><div id="display"></div></div>
              <svg class="lp" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.6"/></svg>
              <div class="glass"></div>
            </div>
          </div>
        </div>
        <img class="panel-logo" src="assets/brand-logo.webp" alt="">
      </div>`;
    stage = mount.querySelector('.stage');
    knob = mount.querySelector('.knob');
    bezel = mount.querySelector('.bezel');
    lp = mount.querySelector('.lp');
    lpCircle = lp.querySelector('circle');
    A.screens.init(mount.querySelector('#display'));
    bezel.style.backgroundImage = `url(${steelTexture()})`;
    bind();
    new ResizeObserver(K.resize).observe(mount);
    K.resize();
  };

  K.resize = function () {
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;
    const k = Math.max(220, Math.min(w * (w < 600 ? 0.9 : 0.82), h * 0.72, 600));
    mount.style.setProperty('--k', k + 'px');
    const disp = mount.querySelector('#display');
    disp.style.transform = `scale(${(k * 0.738) / 466})`;
  };

  K.step = function (d) {
    K.angle += d * K.detent;
    bezel.style.setProperty('--rot', K.angle + 'deg');
    SD.tick();
    if (K.lastPointer === 'touch' && navigator.vibrate) { try { navigator.vibrate(4); } catch (e) {} }
    A.engine.input(d > 0 ? 'cw' : 'ccw');
  };

  K.pressStart = function () {
    if (pressing) return;
    pressing = true;
    longFired = false;
    pressT0 = performance.now();
    knob.classList.add('pressed');
    SD.press();
    cancelAnimationFrame(rafId);
    const LP = (A.project && A.project.settings && A.project.settings.longPressMs) || 700;
    const loop = () => {
      if (!pressing) return;
      const el = performance.now() - pressT0;
      const f = A.clamp((el - 120) / (LP - 120), 0, 1);
      lp.style.opacity = f > 0 ? 1 : 0;
      lpCircle.style.strokeDashoffset = 305.4 * (1 - f);
      if (el >= LP && !longFired) {
        longFired = true;
        lp.classList.add('done');
        SD.long();
        A.engine.input('long');
        return;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  };
  K.pressEnd = function () {
    if (!pressing) return;
    pressing = false;
    cancelAnimationFrame(rafId);
    knob.classList.remove('pressed');
    lp.style.opacity = 0;
    lp.classList.remove('done');
    lpCircle.style.strokeDashoffset = 305.4;
    if (!longFired) A.engine.input('press');
  };
  K.knock = function () {
    knob.classList.remove('knocked');
    void knob.offsetWidth;
    knob.classList.add('knocked');
    SD.knock();
    A.engine.input('knock');
  };

  /* Brushed, scratched stainless steel ring, drawn once on a canvas.
     The scratches turn with the ring, so you can see which way it rotates. */
  function steelTexture() {
    const S = 1024, c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d');
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const cx = S / 2;
    g.fillStyle = '#7f858d';
    g.beginPath(); g.arc(cx, cx, cx, 0, Math.PI * 2); g.fill();
    // circular brushing
    for (let i = 0; i < 2600; i++) {
      const r = cx * (0.74 + rnd() * 0.26);
      const a0 = rnd() * Math.PI * 2, len = 0.2 + rnd() * 1.6;
      const light = rnd() > 0.5;
      g.strokeStyle = light ? `rgba(255,255,255,${0.05 + rnd() * 0.2})` : `rgba(30,33,38,${0.05 + rnd() * 0.2})`;
      g.lineWidth = 0.6 + rnd() * 1.6;
      g.beginPath(); g.arc(cx, cx, r, a0, a0 + len); g.stroke();
    }
    // random scratches
    const scratch = (len, alpha, w) => {
      const a = rnd() * Math.PI * 2, r = cx * (0.76 + rnd() * 0.22);
      const x = cx + r * Math.cos(a), y = cx + r * Math.sin(a);
      const d = rnd() * Math.PI * 2, l = len * (0.4 + rnd());
      const x2 = x + l * Math.cos(d), y2 = y + l * Math.sin(d);
      g.lineCap = 'round';
      g.strokeStyle = `rgba(30,32,36,${alpha})`; g.lineWidth = w;
      g.beginPath(); g.moveTo(x + 1, y + 1); g.lineTo(x2 + 1, y2 + 1); g.stroke();
      g.strokeStyle = `rgba(255,255,255,${alpha * 1.3})`; g.lineWidth = w * 0.7;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    };
    for (let i = 0; i < 260; i++) scratch(20, 0.2 + rnd() * 0.3, 0.9);
    for (let i = 0; i < 40; i++) scratch(52, 0.35 + rnd() * 0.3, 1.5);
    // speckle
    for (let i = 0; i < 1800; i++) {
      const a = rnd() * Math.PI * 2, r = cx * (0.74 + rnd() * 0.26);
      g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.18)';
      g.fillRect(cx + r * Math.cos(a), cx + r * Math.sin(a), 1.2, 1.2);
    }
    return c.toDataURL('image/png');
  }

  /* Cancel a press without firing it (finger started on the screen, then swiped). */
  K.pressCancel = function () {
    if (!pressing) return;
    pressing = false;
    cancelAnimationFrame(rafId);
    knob.classList.remove('pressed');
    lp.style.opacity = 0;
    lp.classList.remove('done');
    lpCircle.style.strokeDashoffset = 305.4;
  };

  function bind() {
    /* One gesture model for mouse, pen and touch:
       - drag on the steel ring            -> turn
       - swipe in a circle on the screen   -> turn (easier with a finger on a phone)
       - tap the screen                    -> click / select
       - hold the screen                   -> back (long press)               */
    const face = mount.querySelector('.face');
    let mode = null, lastA = 0, acc = 0, sx = 0, sy = 0, armTimer = 0, pid = null;
    const center = () => {
      const r = bezel.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };
    const angleAt = (e) => {
      const [cx, cy] = center();
      return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
    };
    const startTurn = (e) => {
      mode = 'turn';
      lastA = angleAt(e);
      acc = 0;
      stage.classList.add('turning');
    };

    stage.addEventListener('pointerdown', (e) => {
      if (pid !== null) return;
      if (e.button !== undefined && e.button > 0) return;
      pid = e.pointerId;
      K.lastPointer = e.pointerType;
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
      sx = e.clientX; sy = e.clientY;
      e.preventDefault();
      if (face.contains(e.target)) {
        mode = 'press?';
        // arm the press a moment later so a swipe can still become a turn
        armTimer = setTimeout(() => { if (mode === 'press?') { mode = 'press'; K.pressStart(); } }, 90);
      } else if (bezel.contains(e.target) || e.target === bezel) {
        startTurn(e);
      } else {
        pid = null;
      }
    });
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pid || !mode) return;
      if (mode === 'press?' || mode === 'press') {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 12 && !longFiredNow()) {
          clearTimeout(armTimer);
          K.pressCancel();
          startTurn(e);
        }
        return;
      }
      if (mode !== 'turn') return;
      const a = angleAt(e);
      let da = a - lastA;
      if (da > 180) da -= 360;
      if (da < -180) da += 360;
      lastA = a;
      acc += da;
      while (acc >= K.detent * 0.9) { acc -= K.detent; K.step(1); }
      while (acc <= -K.detent * 0.9) { acc += K.detent; K.step(-1); }
    });
    const end = (e, cancelled) => {
      if (e.pointerId !== pid) return;
      clearTimeout(armTimer);
      if (mode === 'press?' && !cancelled) { K.pressStart(); K.pressEnd(); }
      else if (mode === 'press') cancelled ? K.pressCancel() : K.pressEnd();
      mode = null;
      pid = null;
      stage.classList.remove('turning');
    };
    stage.addEventListener('pointerup', (e) => end(e, false));
    stage.addEventListener('pointercancel', (e) => end(e, true));
    stage.addEventListener('contextmenu', (e) => e.preventDefault());
    const longFiredNow = () => longFired;

    // mouse wheel / trackpad
    let wAcc = 0, wLast = 0;
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const now = performance.now();
      if (now - wLast > 250) wAcc = 0;
      wLast = now;
      wAcc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      while (wAcc >= 40) { wAcc -= 40; K.step(1); }
      while (wAcc <= -40) { wAcc += 40; K.step(-1); }
    }, { passive: false });
  }
})();

(function () {
  const unit = document.getElementById('tvUnit');
  const prods = window.__PRODS;
  if (!unit || !Array.isArray(prods) || !prods.length) return;

  // Map each product ID to its YouTube URL or video ID (watch, shorts, or youtu.be).
  // Leave empty string while pending to render the live TE broadcast test signal.
  const YT_LINKS = {
    'MF-13': 'https://www.youtube.com/watch?v=6VQdFjdvgeo', // Pocket Chord
    'MF-12': 'https://www.youtube.com/watch?v=KhG35iD0QTs', // Pocket Synthesizer
    'MF-11': 'https://www.youtube.com/watch?v=qPY4rtgYUDM', // Black Box
    'MF-10': 'https://www.youtube.com/watch?v=B5VCT99iP54', // UPS Control
    'MF-08': 'https://www.youtube.com/watch?v=IPnfUwFYKro', // RetroDeck OS
    'MF-09': 'https://www.youtube.com/watch?v=GYdEH8PJbAo', // CyberDeck OS
    'MF-01': 'https://www.youtube.com/watch?v=QHsdbte_4hE', // Meta Box
    'MF-03': 'https://www.youtube.com/watch?v=Rpyaqd-wQNo', // Mindhouse
    'MF-07': 'https://www.youtube.com/watch?v=qqsZsQnJCsw', // Mindbook
    'MF-06': 'https://www.youtube.com/watch?v=8GS1UYy7ni8', // Mindbook Lite
    'MF-05': 'https://www.youtube.com/watch?v=o9VNnQPFcYk', // FocusTabs
    'MF-04': 'https://www.youtube.com/watch?v=riP2Pdgaqxk', // Divergent AI
    'MF-02': 'https://www.youtube.com/watch?v=SFg5xbNXMcE', // Neurodivergence
  };

  const CHANNEL_FALLBACK = 'https://www.youtube.com/@MetaFrameLabs';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const screenEl = document.getElementById('tvScreen');
  const testCv = document.getElementById('tvCanvas');
  const staticCv = document.getElementById('tvStatic');
  const embedWrap = document.getElementById('tvEmbedWrap');
  const iframe = document.getElementById('tvIframe');
  const osdEl = document.getElementById('tvOsd');
  const osdChEl = document.getElementById('tvOsdCh');
  const osdNameEl = document.getElementById('tvOsdName');
  const tallyEl = document.getElementById('tvTallyText');

  const oledChEl = document.getElementById('tvOledCh');
  const oledIdEl = document.getElementById('tvOledId');
  const oledTitleEl = document.getElementById('tvOledTitle');
  const oledSubEl = document.getElementById('tvOledSub');

  const dialBtn = document.getElementById('tvDial');
  const prevBtn = document.getElementById('tvPrev');
  const nextBtn = document.getElementById('tvNext');
  const powerBtn = document.getElementById('tvPower');
  const scanBtn = document.getElementById('tvScan');
  const muteBtn = document.getElementById('tvMute');
  const playBtn = document.getElementById('tvPlay');
  const volDownBtn = document.getElementById('tvVolDown');
  const volUpBtn = document.getElementById('tvVolUp');
  const volBarsEl = document.getElementById('tvVolBars');
  const volValEl = document.getElementById('tvVolVal');
  const inspectBtn = document.getElementById('tvInspect3D');
  const ytLinkEl = document.getElementById('tvYtLink');
  const matrixEl = document.getElementById('tvMatrix');

  const channels = prods.map((p, idx) => ({
    ch: idx + 1,
    code: String(idx + 1).padStart(2, '0'),
    prod: p,
    ytRaw: YT_LINKS[p.id] || '',
  }));

  let activeIdx = 0;
  let powerOn = true;
  let scanOn = true;
  let muted = false;
  let playing = false;
  let volume = 80;
  let loadedYtId = '';
  let userInteracted = false;
  let inView = true;
  let osdTimer = 0;
  let staticTimer = 0;
  let rafId = 0;
  let staticRaf = 0;
  let flashTimer = 0;
  const iconCache = new Map();

  function parseYouTubeId(input) {
    if (!input) return '';
    const s = String(input).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    ];
    for (const re of patterns) {
      const m = s.match(re);
      if (m) return m[1];
    }
    return '';
  }

  function getIcon(path) {
    if (iconCache.has(path)) return iconCache.get(path);
    const img = new Image();
    img.onload = () => {
      if (!rafId && powerOn) drawTestCard(performance.now(), true);
    };
    img.src = (window.__ICONS && window.__ICONS[path]) || path;
    iconCache.set(path, img);
    return img;
  }

  function playStaticBurst() {
    const s = window.__snd;
    const gainScale = muted ? 0 : volume / 100;
    if (!s || !s.on || gainScale <= 0 || !s.ctx || !s.noiseBuf) return;
    if (s.ctx.state === 'suspended') s.ctx.resume();
    const c = s.ctx;
    const t = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = s.noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1850;
    bp.Q.value = 0.85;
    const g = c.createGain();
    g.gain.setValueAtTime(0.055 * gainScale, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
    src.connect(bp).connect(g).connect(c.destination);
    src.start(t);
    src.stop(t + 0.2);
  }

  function playSwitchTone(freq) {
    const s = window.__snd;
    const gainScale = muted ? 0 : volume / 100;
    if (!s || !s.on || gainScale <= 0) return;
    s.tone(freq, 0.05, 'triangle', 0.045 * gainScale);
  }

  function showOsd(chLabel, nameLabel) {
    if (!osdEl) return;
    osdChEl.textContent = chLabel;
    osdNameEl.textContent = nameLabel;
    osdEl.classList.add('visible');
    clearTimeout(osdTimer);
    osdTimer = setTimeout(() => osdEl.classList.remove('visible'), 2300);
  }

  function triggerStatic(ms = 260) {
    if (!staticCv || reduceMotion || !powerOn) return;
    const ctx = staticCv.getContext('2d');
    if (!ctx) return;
    staticCv.width = 240;
    staticCv.height = 135;
    staticCv.classList.add('active');
    const start = performance.now();
    cancelAnimationFrame(staticRaf);

    const drawSnow = (now) => {
      if (now - start >= ms || !powerOn) {
        staticCv.classList.remove('active');
        ctx.clearRect(0, 0, staticCv.width, staticCv.height);
        return;
      }
      const w = staticCv.width;
      const h = staticCv.height;
      const img = ctx.createImageData(w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 225;
      }
      ctx.putImageData(img, 0, 0);
      // Horizontal sync tear bar
      const bandY = ((now * 0.45) % h) | 0;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(0, bandY, w, 4);
      staticRaf = requestAnimationFrame(drawSnow);
    };

    staticRaf = requestAnimationFrame(drawSnow);
    clearTimeout(staticTimer);
    staticTimer = setTimeout(() => staticCv.classList.remove('active'), ms + 40);
  }

  function triggerPowerFlash() {
    unit.classList.remove('power-flash');
    void unit.offsetWidth;
    unit.classList.add('power-flash');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => unit.classList.remove('power-flash'), 400);
  }

  // ---------- 11-Key Channel Matrix ----------
  const matrixButtons = [];
  if (matrixEl) {
    channels.forEach((entry, idx) => {
      const well = document.createElement('span');
      well.className = 'key-well';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'key tv-ch-key';
      btn.dataset.chIndex = String(idx);
      btn.title = `CH ${entry.code} — ${entry.prod.name}`;
      btn.setAttribute('aria-label', `Channel ${entry.code}: ${entry.prod.name}`);
      btn.innerHTML = `<i class="led"></i><span>${entry.code}</span>`;
      btn.addEventListener('click', () => tuneTo(idx));
      well.appendChild(btn);
      matrixEl.appendChild(well);
      matrixButtons.push(btn);
    });
  }

  const volPips = [];
  if (volBarsEl) {
    for (let i = 0; i < 10; i++) {
      const pip = document.createElement('span');
      pip.className = 'tv-vol-pip';
      volBarsEl.appendChild(pip);
      volPips.push(pip);
    }
  }

  function postYT(func, args = []) {
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function syncYouTubeAudio() {
    postYT('setVolume', [volume]);
    postYT(muted || volume === 0 ? 'mute' : 'unMute');
    postYT('unloadModule', ['captions']);
    postYT('unloadModule', ['cc']);
  }

  iframe?.addEventListener('load', () => {
    if (loadedYtId) {
      syncYouTubeAudio();
      if (!playing) postYT('pauseVideo');
    }
  });

  function updateEmbed(entry) {
    if (!embedWrap || !iframe) return;
    const ytId = parseYouTubeId(entry.ytRaw);
    if (!powerOn || !ytId || !userInteracted) {
      loadedYtId = '';
      embedWrap.hidden = true;
      if (iframe.getAttribute('src')) iframe.removeAttribute('src');
      return;
    }
    embedWrap.hidden = false;
    if (loadedYtId !== ytId) {
      loadedYtId = ytId;
      const nextSrc = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&controls=0&fs=0&cc_load_policy=0&iv_load_policy=3&disablekb=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&mute=${muted || volume === 0 ? 1 : 0}`;
      iframe.setAttribute('src', nextSrc);
    } else {
      syncYouTubeAudio();
    }
  }

  function renderDeck() {
    const entry = channels[activeIdx];
    const p = entry.prod;
    const ytId = parseYouTubeId(entry.ytRaw);
    const dialDeg = -130 + (activeIdx / Math.max(1, channels.length - 1)) * 260;

    unit.dataset.power = powerOn ? 'on' : 'off';
    unit.dataset.scan = scanOn ? 'on' : 'off';
    unit.dataset.stream = powerOn && ytId && !userInteracted ? 'standby' : 'live';
    unit.dataset.playing = powerOn && ytId && userInteracted && playing ? 'true' : 'false';
    dialBtn?.style.setProperty('--dial-rot', `${dialDeg.toFixed(1)}deg`);

    if (tallyEl) {
      tallyEl.textContent = !powerOn
        ? 'STANDBY'
        : ytId && userInteracted
        ? playing
          ? 'ON AIR'
          : 'PAUSED'
        : 'SIGNAL';
    }
    if (oledChEl) oledChEl.textContent = `CH ${entry.code}`;
    if (oledIdEl) oledIdEl.textContent = p.id;
    if (oledTitleEl) oledTitleEl.textContent = powerOn ? p.name : 'POWER OFF';
    if (oledSubEl) {
      oledSubEl.textContent = !powerOn
        ? 'TUBE STANDBY · PRESS PWR'
        : ytId && userInteracted
        ? `${playing ? 'YT STREAM' : 'PAUSED'} · ${p.tag.toUpperCase()}`
        : ytId
        ? `READY · CLICK CRT OR PLAY`
        : `TEST SIGNAL · ${p.tag.toUpperCase()}`;
    }

    if (powerBtn) {
      powerBtn.classList.toggle('latched', powerOn);
      powerBtn.setAttribute('aria-pressed', String(powerOn));
    }
    if (scanBtn) {
      scanBtn.classList.toggle('latched', scanOn);
      scanBtn.setAttribute('aria-pressed', String(scanOn));
    }
    if (playBtn) {
      const hasStream = powerOn && !!ytId;
      const isPlaying = hasStream && userInteracted && playing;
      playBtn.classList.toggle('latched', isPlaying);
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      playBtn.disabled = !hasStream;
      playBtn.querySelector('.lbl').textContent = isPlaying ? 'PAUSE' : 'PLAY';
    }
    if (muteBtn) {
      const isMuted = muted || volume === 0;
      muteBtn.classList.toggle('latched', isMuted);
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.querySelector('.lbl').textContent = isMuted ? 'MUTED' : 'MUTE';
    }
    if (volValEl) {
      volValEl.textContent = muted ? 'MUTE' : `${volume}%`;
    }
    volValEl?.parentElement?.classList.toggle('muted', muted || volume === 0);
    const activePips = muted ? 0 : Math.round(volume / 10);
    volPips.forEach((pip, idx) => pip.classList.toggle('on', idx < activePips));
    if (volDownBtn) volDownBtn.disabled = volume <= 0 && !muted;
    if (volUpBtn) volUpBtn.disabled = volume >= 100 && !muted;
    if (ytLinkEl) {
      ytLinkEl.href = ytId ? `https://www.youtube.com/watch?v=${ytId}` : CHANNEL_FALLBACK;
      ytLinkEl.querySelector('.lbl').textContent = ytId ? 'YT ↗' : '@MF';
    }

    matrixButtons.forEach((btn, idx) => {
      const active = powerOn && idx === activeIdx;
      btn.classList.toggle('latched', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateEmbed(entry);
  }

  function tuneTo(idx, opts = {}) {
    userInteracted = true;
    playing = true;
    const nextIdx = ((idx % channels.length) + channels.length) % channels.length;
    const wasOff = !powerOn;
    if (wasOff) {
      powerOn = true;
      triggerPowerFlash();
    }
    activeIdx = nextIdx;
    const entry = channels[activeIdx];
    triggerStatic(wasOff ? 340 : 250);
    playStaticBurst();
    playSwitchTone(520 + activeIdx * 38);
    renderDeck();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    drawTestCard(performance.now(), true);
    startTestLoop();
    showOsd(`CH ${entry.code}`, `${entry.prod.name.toUpperCase()} · ${entry.prod.id}`);
    if (opts.scroll) {
      document.getElementById('broadcast')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }
  }

  // ---------- Live 60FPS Test Card / Broadcast Telemetry Canvas ----------
  function drawTestCard(now, forceOnce = false) {
    if (!testCv) return;
    rafId = 0;
    const entry = channels[activeIdx];
    const ytId = parseYouTubeId(entry.ytRaw);
    if (!powerOn || (!forceOnce && (!inView || document.hidden || (ytId && userInteracted && playing)))) {
      return;
    }

    const rect = screenEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(320, Math.round(rect.width * dpr));
    const H = Math.max(180, Math.round(rect.height * dpr));
    if (testCv.width !== W || testCv.height !== H) {
      testCv.width = W;
      testCv.height = H;
    }

    const c = testCv.getContext('2d');
    const p = entry.prod;
    const accent = p.color === '#e8e8e8' ? '#ffb21e' : p.color;
    const t = now * 0.001;

    // Deep CRT phosphor backdrop
    c.fillStyle = '#0d0f0e';
    c.fillRect(0, 0, W, H);

    // Subtle broadcast calibration grid
    const step = Math.max(24, Math.round(W / 18));
    c.strokeStyle = 'rgba(235, 234, 228, 0.055)';
    c.lineWidth = Math.max(1, dpr * 0.8);
    c.beginPath();
    for (let x = step; x < W; x += step) {
      c.moveTo(x, 0);
      c.lineTo(x, H);
    }
    for (let y = step; y < H; y += step) {
      c.moveTo(0, y);
      c.lineTo(W, y);
    }
    c.stroke();

    // Top SMPTE / Teenage Engineering color calibration strip
    const bars = ['#ebeae4', '#ff5500', accent, '#27e39a', '#00e5ff', '#5b7bff', '#262724'];
    const barH = Math.max(6, Math.round(H * 0.042));
    const barW = W / bars.length;
    bars.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(i * barW, 0, Math.ceil(barW), barH);
    });

    // Safe-frame corner reticles
    const pad = Math.round(W * 0.045);
    const arm = Math.round(W * 0.032);
    c.strokeStyle = 'rgba(235, 234, 228, 0.28)';
    c.lineWidth = Math.max(1.5, dpr);
    c.beginPath();
    // Top-left
    c.moveTo(pad, pad + barH + arm);
    c.lineTo(pad, pad + barH);
    c.lineTo(pad + arm, pad + barH);
    // Bottom-left
    c.moveTo(pad, H - pad - arm);
    c.lineTo(pad, H - pad);
    c.lineTo(pad + arm, H - pad);
    // Bottom-right
    c.moveTo(W - pad - arm, H - pad);
    c.lineTo(W - pad, H - pad);
    c.lineTo(W - pad, H - pad - arm);
    c.stroke();

    // Center studio signal badge & icon
    const cx = W * 0.5;
    const cy = H * 0.44;
    const boxR = Math.round(Math.min(W, H) * 0.14);

    // Pulsing broadcast ring
    const ringPulse = reduceMotion ? 0 : Math.sin(t * 2.4) * 0.04;
    c.strokeStyle = accent;
    c.globalAlpha = 0.28;
    c.lineWidth = Math.max(1.5, dpr * 1.4);
    c.beginPath();
    c.arc(cx, cy, boxR * (1.42 + ringPulse), 0, Math.PI * 2);
    c.stroke();
    c.globalAlpha = 1;

    // App icon inside rounded square
    const ico = getIcon(p.icon);
    const icoSize = boxR * 1.55;
    const rx = cx - icoSize / 2;
    const ry = cy - icoSize / 2;
    const rad = icoSize * 0.22;
    c.save();
    c.beginPath();
    c.moveTo(rx + rad, ry);
    c.arcTo(rx + icoSize, ry, rx + icoSize, ry + icoSize, rad);
    c.arcTo(rx + icoSize, ry + icoSize, rx, ry + icoSize, rad);
    c.arcTo(rx, ry + icoSize, rx, ry, rad);
    c.arcTo(rx, ry, rx + icoSize, ry, rad);
    c.closePath();
    c.fillStyle = '#181a19';
    c.fill();
    c.clip();
    if (ico.complete && ico.naturalWidth > 0) {
      c.drawImage(ico, rx, ry, icoSize, icoSize);
    }
    c.restore();
    c.strokeStyle = accent;
    c.lineWidth = Math.max(1.5, dpr * 1.4);
    c.stroke();

    // App Title & Tagline below icon
    const titleSz = Math.round(Math.max(15, W * 0.036));
    const subSz = Math.round(Math.max(10, W * 0.017));
    c.textAlign = 'center';
    c.fillStyle = '#ebeae4';
    c.font = `700 ${titleSz}px "Space Grotesk", sans-serif`;
    c.fillText(p.name, cx, cy + icoSize * 0.85);

    c.fillStyle = accent;
    c.font = `600 ${subSz}px "JetBrains Mono", monospace`;
    c.fillText(`${p.id}  ·  ${p.tag.toUpperCase()}`, cx, cy + icoSize * 0.85 + subSz * 1.55);

    // Live audio/telemetry oscilloscope across lower third
    const waveY = H * 0.78;
    const waveW = W * 0.56;
    const waveX0 = (W - waveW) / 2;
    c.strokeStyle = 'rgba(235, 234, 228, 0.14)';
    c.lineWidth = Math.max(1, dpr);
    c.beginPath();
    c.moveTo(waveX0, waveY);
    c.lineTo(waveX0 + waveW, waveY);
    c.stroke();

    c.strokeStyle = accent;
    c.lineWidth = Math.max(1.5, dpr * 1.3);
    c.beginPath();
    const pts = 72;
    for (let i = 0; i <= pts; i++) {
      const u = i / pts;
      const env = Math.sin(u * Math.PI);
      const amp = reduceMotion
        ? 0
        : (Math.sin(u * 18 + t * 5.2) * 0.55 + Math.cos(u * 31 - t * 3.1) * 0.45) *
          env *
          (H * 0.055);
      const px = waveX0 + u * waveW;
      const py = waveY + amp;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();

    // Bottom status bar
    const footSz = Math.round(Math.max(9, W * 0.0145));
    c.font = `600 ${footSz}px "JetBrains Mono", monospace`;
    c.textAlign = 'left';
    c.fillStyle = 'rgba(235, 234, 228, 0.58)';
    c.fillText(
      ytId && userInteracted
        ? `CH ${entry.code} // PAUSED · CLICK SCREEN OR PLAY`
        : ytId
        ? `CH ${entry.code} // STANDBY · CLICK SCREEN OR PLAY`
        : `CH ${entry.code} // TEST CARD · VIDEO LINK PENDING`,
      pad + 8,
      H - pad - 8,
    );

    c.textAlign = 'right';
    c.fillStyle = '#39ff88';
    const frameNum = String(Math.floor(t * 24) % 1000).padStart(3, '0');
    c.fillText(`PAL 16:9 · F:${frameNum}`, W - pad - 8, H - pad - 8);

    if (!reduceMotion && !(ytId && userInteracted && playing)) {
      rafId = requestAnimationFrame(drawTestCard);
    }
  }

  function startTestLoop() {
    const entry = channels[activeIdx];
    const ytId = parseYouTubeId(entry.ytRaw);
    if (!powerOn || !inView || (ytId && userInteracted && playing)) return;
    if (!rafId) rafId = requestAnimationFrame(drawTestCard);
  }

  // ---------- Controls Wiring ----------
  function togglePlay() {
    if (!powerOn) return;
    const entry = channels[activeIdx];
    const ytId = parseYouTubeId(entry.ytRaw);
    if (!ytId) {
      playSwitchTone(300);
      showOsd(`CH ${entry.code}`, 'TEST SIGNAL ONLY');
      return;
    }
    if (!userInteracted) {
      userInteracted = true;
      playing = true;
      triggerStatic(240);
      playStaticBurst();
      playSwitchTone(620);
      renderDeck();
      startTestLoop();
      showOsd(`CH ${entry.code}`, `${entry.prod.name.toUpperCase()} · LIVE`);
      return;
    }
    playing = !playing;
    triggerStatic(140);
    playSwitchTone(playing ? 620 : 420);
    postYT(playing ? 'playVideo' : 'pauseVideo');
    renderDeck();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    drawTestCard(performance.now(), true);
    startTestLoop();
    showOsd('TRANSPORT', playing ? 'PLAYING' : 'PAUSED');
  }

  screenEl?.addEventListener('click', togglePlay);
  playBtn?.addEventListener('click', togglePlay);

  prevBtn?.addEventListener('click', () => tuneTo(activeIdx - 1));
  nextBtn?.addEventListener('click', () => tuneTo(activeIdx + 1));

  dialBtn?.addEventListener('click', () => tuneTo(activeIdx + 1));
  let wheelLock = 0;
  dialBtn?.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLock < 110) return;
      wheelLock = now;
      tuneTo(activeIdx + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: false }
  );

  powerBtn?.addEventListener('click', () => {
    userInteracted = true;
    powerOn = !powerOn;
    triggerPowerFlash();
    if (powerOn) {
      playing = true;
      triggerStatic(320);
      playStaticBurst();
      playSwitchTone(640);
      const entry = channels[activeIdx];
      showOsd(`CH ${entry.code}`, `${entry.prod.name.toUpperCase()} · ON`);
    } else {
      playSwitchTone(240);
    }
    renderDeck();
    startTestLoop();
  });

  scanBtn?.addEventListener('click', () => {
    scanOn = !scanOn;
    playSwitchTone(scanOn ? 760 : 480);
    renderDeck();
    if (powerOn) showOsd('SCANLINES', scanOn ? 'CRT MASK ON' : 'CRT MASK OFF');
  });

  muteBtn?.addEventListener('click', () => {
    muted = !muted;
    if (!muted && volume === 0) volume = 30;
    playSwitchTone(420);
    renderDeck();
    if (powerOn) showOsd('AUDIO', muted ? 'MUTED' : `VOL ${volume}%`);
  });

  function stepVolume(delta) {
    const next = Math.max(0, Math.min(100, volume + delta));
    if (delta > 0 && muted) muted = false;
    volume = next;
    if (volume === 0) muted = true;
    playSwitchTone(420 + volume * 3);
    renderDeck();
    if (powerOn) showOsd('VOLUME', muted ? 'MUTED' : `${volume}%`);
  }

  volDownBtn?.addEventListener('click', () => stepVolume(-10));
  volUpBtn?.addEventListener('click', () => stepVolume(10));

  inspectBtn?.addEventListener('click', () => {
    const p = channels[activeIdx].prod;
    if (window.__openProduct3D) window.__openProduct3D(p);
  });

  unit.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      tuneTo(activeIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      tuneTo(activeIdx - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      stepVolume(10);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      stepVolume(-10);
    } else if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      togglePlay();
    }
  });

  // Pause test-card canvas when offscreen or tab hidden
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) startTestLoop();
        else {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.08 }
    );
    io.observe(unit);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startTestLoop();
  });

  // Expose public tuner hook for catalog cards & console/paste updates
  window.__tuneTV = (idOrIndex, shouldScroll = false) => {
    let targetIdx = -1;
    if (typeof idOrIndex === 'number') {
      targetIdx = idOrIndex;
    } else {
      targetIdx = channels.findIndex((c) => c.prod.id === idOrIndex || c.prod.name === idOrIndex);
    }
    if (targetIdx !== -1) {
      tuneTo(targetIdx, { scroll: shouldScroll });
      startTestLoop();
    }
  };

  window.__setTVLinks = (map) => {
    if (!map || typeof map !== 'object') return;
    channels.forEach((c) => {
      if (Object.prototype.hasOwnProperty.call(map, c.prod.id)) {
        c.ytRaw = map[c.prod.id] || '';
      }
    });
    renderDeck();
    startTestLoop();
  };

  // Boot monitor
  renderDeck();
  startTestLoop();
  showOsd(`CH ${channels[activeIdx].code}`, `${channels[activeIdx].prod.name.toUpperCase()} · READY`);
})();

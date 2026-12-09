(function () {
  const PRODS = [
    {
      index: 10,
      id: 'MF-11',
      cat: 'tools',
      featured: true,
      name: 'Black Box',
      tag: 'Offline notification archive',
      color: '#FF5500',
      icon: 'icons/BlackBox.png',
      desc: 'Zero-internet notification black box. Captures transient alerts cleared automatically, searches full text locally, and guards privacy inside an industrial OLED shell.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.blackbox',
      cta: 'Google Play',
    },
    {
      index: 9,
      id: 'MF-10',
      cat: 'tools',
      name: 'UPS Control',
      tag: 'Power monitor & telemetry',
      color: '#00E5FF',
      icon: 'icons/UPSControl.png',
      desc: 'Real-time UPS battery, AC voltage and load monitor with outage alerts, event timeline, and multi-provider BYOK diagnostics.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.upscore',
      cta: 'Google Play',
    },
    {
      index: 7,
      id: 'MF-08',
      cat: 'retro',
      name: 'RetroDeck OS',
      tag: 'Nokia 3310 OS & 100-in-1',
      color: '#94B07C',
      icon: 'icons/RetroDeck.png',
      desc: 'Monochrome LCD firmware, 60 FPS arcade cartridges, WAP 1.1 browser, piezo ringtone synthesizer, and BYOK AI client.',
      url: 'https://github.com/neurodivergent-dev/retrodeck-arcade',
      cta: 'GitHub',
    },
    {
      index: 8,
      id: 'MF-09',
      cat: 'tools',
      name: 'CyberDeck OS',
      tag: 'Programmable launcher',
      color: '#00f0ff',
      icon: 'icons/CyberDeck.png',
      desc: 'Programmable Android launcher with live TSX/XML widget studio, coding agent, procedural synth, and terminal telemetry.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.cyberdeck',
      cta: 'Google Play',
    },
    {
      index: 0,
      id: 'MF-01',
      cat: 'ai',
      name: 'Meta Box',
      tag: 'Create apps with AI',
      color: '#27e39a',
      icon: 'icons/MetaBox.png',
      desc: 'Describe an app or mini game and get it built on-device. The flagship mobile app builder of the lab.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.metabox',
      cta: 'Google Play',
    },
    {
      index: 2,
      id: 'MF-03',
      cat: 'ai',
      name: 'Mindhouse',
      tag: 'AI study companion',
      color: '#5b7bff',
      icon: 'icons/Mindhouse.png',
      desc: 'Adaptive study partner and tutor tuned to your personal pace and retention rhythm.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.mindhouse',
      cta: 'Google Play',
    },
    {
      index: 6,
      id: 'MF-07',
      cat: 'ai',
      name: 'Mindbook',
      tag: 'Markdown cloud notes',
      color: '#3d8bff',
      icon: 'icons/MindbookPro.png',
      desc: 'Clean Markdown notes and code blocks that sync cleanly across all your devices.',
      url: 'https://play.google.com/store/apps/details?id=com.melihcandemir.mindbook',
      cta: 'Google Play',
    },
    {
      index: 5,
      id: 'MF-06',
      cat: 'ai',
      name: 'Mindbook Lite',
      tag: 'Lightweight offline notes',
      color: '#27e39a',
      icon: 'icons/Mindbook-Lite.png',
      desc: 'Fast, minimal, zero-distraction scratchpad built for instant local capture.',
      url: 'https://play.google.com/store/apps/details?id=com.melihcandemir.mindbook.free',
      cta: 'Google Play',
    },
    {
      index: 4,
      id: 'MF-05',
      cat: 'ai',
      name: 'FocusTabs',
      tag: 'Attention & timer tool',
      color: '#b06bff',
      icon: 'icons/FocusTabs.png',
      desc: 'Tame browser clutter, run deep-focus intervals, and keep active sessions calm.',
      url: 'https://play.google.com/store/apps/details?id=com.melihcandemir.focustabs',
      cta: 'Google Play',
    },
    {
      index: 3,
      id: 'MF-04',
      cat: 'ai',
      name: 'Divergent AI',
      tag: 'Non-linear thinking',
      color: '#a84dff',
      icon: 'icons/Divergentai.png',
      desc: 'An AI workspace shaped around associative and non-linear exploration.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.divergentai',
      cta: 'Google Play',
    },
    {
      index: 1,
      id: 'MF-02',
      cat: 'ai',
      name: 'Neurodivergence',
      tag: 'Mind & mood awareness',
      color: '#e8e8e8',
      icon: 'icons/Neurodivergence.png',
      desc: 'Empathetic tools designed around focus, calm, and how different minds work.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.neurodivergence',
      cta: 'Google Play',
    },
  ];

  // ---------- Tactile WebAudio switch synth ----------
  const snd = {
    on: false,
    ctx: null,
    init() {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      this.ctx = new A();
      return true;
    },
    click(kind) {
      if (!this.on) return;
      if (!this.ctx && !this.init()) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(kind === 'up' ? 920 : 620, t);
      o.frequency.exponentialRampToValueAtTime(kind === 'up' ? 420 : 210, t + 0.032);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + 0.04);
    },
    tone(freq, dur = 0.14, type = 'sine', vol = 0.05, when = 0) {
      if (!this.on) return;
      if (!this.ctx && !this.init()) return;
      const t = this.ctx.currentTime + when;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    },
  };
  window.__snd = snd;

  const soundBtn = document.getElementById('soundBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      snd.on = !snd.on;
      if (snd.on) snd.click('up');
      soundBtn.classList.toggle('latched', snd.on);
      soundBtn.querySelector('.lbl').textContent = snd.on ? 'Sound: On' : 'Sound: Off';
    });
  }

  document.addEventListener('pointerdown', (e) => {
    const k = e.target.closest('.key');
    if (k && snd.on) snd.click('down');
  });

  // ---------- Featured Interactive Black Box Hardware Unit ----------
  const unit = document.getElementById('bbUnit');
  const feedEl = document.getElementById('bbFeed');
  const recEl = document.getElementById('bbRec');
  const pktEl = document.getElementById('bbPkt');
  const memEl = document.getElementById('bbMem');
  const pauseBtn = document.getElementById('bbPause');
  const clearedBtn = document.getElementById('bbCleared');
  const pingBtn = document.getElementById('bbPing');

  const SAMPLES = [
    { app: 'Bank OTP', msg: 'One-time code 482910 expires in 3 min', auto: true },
    { app: 'Messages', msg: 'Did you push the Android bundle?', auto: false },
    { app: 'Calendar', msg: 'Hardware bench review in 15 min', auto: true },
    { app: 'Signal', msg: 'Archived locally · 0 network calls', auto: false },
    { app: 'Parcel', msg: 'Courier cleared gate 02 · delivered', auto: true },
    { app: 'GitHub', msg: 'metaframe/notification-black-box pushed', auto: false },
  ];

  let paused = false;
  let onlyCleared = false;
  let pktCount = 214;
  let memBytes = 148240;
  let sampleIdx = 0;

  const fmtTime = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };

  let packetList = [
    { app: 'Bank OTP', msg: 'Verification code: 482910', time: '04:12:08', auto: true },
    { app: 'Messages', msg: 'Meet at studio at 10:00?', time: '04:11:42', auto: false },
    { app: 'Calendar', msg: 'Release check starts in 15m', time: '04:09:15', auto: true },
  ];

  function renderUnit() {
    if (!unit || !feedEl) return;
    unit.classList.toggle('paused', paused);
    recEl.textContent = paused ? 'REC // PAUSED' : 'REC // ACTIVE';
    pktEl.textContent = `${pktCount} PKT`;
    memEl.textContent = `${(memBytes / 1024).toFixed(1)} KB`;
    pauseBtn.classList.toggle('latched', paused);
    pauseBtn.querySelector('.lbl').textContent = paused ? 'Paused' : 'Pause';
    clearedBtn.classList.toggle('latched', onlyCleared);

    const rows = onlyCleared ? packetList.filter((x) => x.auto) : packetList;
    feedEl.innerHTML = rows
      .slice(0, 3)
      .map(
        (r) => `
      <div class="pkt">
        <div class="pkt-head">
          <span class="pkt-app">${r.app}</span>
          ${r.auto ? '<span class="pkt-badge">AUTO-CLEARED</span>' : ''}
          <span class="pkt-time">${r.time}</span>
        </div>
        <div class="pkt-msg">${r.msg}</div>
      </div>`
      )
      .join('');
  }

  function pushSample(forceAuto) {
    if (paused && !forceAuto) return;
    const item = SAMPLES[sampleIdx++ % SAMPLES.length];
    const auto = forceAuto ? true : item.auto;
    packetList.unshift({ app: item.app, msg: item.msg, time: fmtTime(), auto });
    if (packetList.length > 12) packetList.length = 12;
    pktCount += 1;
    memBytes += item.msg.length + item.app.length + 48;
    renderUnit();
  }

  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    renderUnit();
  });
  clearedBtn?.addEventListener('click', () => {
    onlyCleared = !onlyCleared;
    renderUnit();
  });
  pingBtn?.addEventListener('click', () => {
    if (paused) paused = false;
    pushSample(onlyCleared);
  });

  renderUnit();
  setInterval(() => {
    if (!document.hidden && !paused) pushSample(false);
  }, 3800);

  // ---------- Catalog Grid ----------
  const grid = document.getElementById('modGrid');
  const filterBtns = [...document.querySelectorAll('[data-filter]')];
  let curFilter = 'all';

  function iconSrc(path) {
    return (window.__ICONS && window.__ICONS[path]) || path;
  }

  function renderGrid() {
    if (!grid) return;
    const items = curFilter === 'all' ? PRODS : PRODS.filter((p) => p.cat === curFilter);
    grid.innerHTML = '';
    items.forEach((p) => {
      const card = document.createElement('article');
      card.className = `module${p.featured ? ' featured' : ''}`;
      card.innerHTML = `
        <div class="mod-head">
          <img class="mod-ico" src="${iconSrc(p.icon)}" alt="${p.name}" loading="lazy">
          <div class="mod-title">
            <h3>${p.name}</h3>
            <span>${p.tag}</span>
          </div>
          <span class="mod-id">${p.id}</span>
        </div>
        <p class="mod-desc">${p.desc}</p>
        <div class="mod-acts">
          <span class="key-well">
            <button type="button" class="key" data-3d="${p.index}">
              <i class="led"></i><span>View in 3D</span>
            </button>
          </span>
          <span class="key-well">
            <a class="key${p.featured ? ' solid' : ''}" href="${p.url}" target="_blank" rel="noopener">
              <i class="led"></i><span>${p.cta}</span>
            </a>
          </span>
        </div>`;
      card.querySelector('[data-3d]')?.addEventListener('click', () => {
        if (window.__open3D) {
          window.__open3D({
            id: p.id,
            index: p.index,
            name: p.name,
            tag: p.tag,
            desc: p.desc,
            color: p.color,
            icon: p.icon,
            url: p.url,
            status: 'live',
          });
        }
      });
      grid.appendChild(card);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      curFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('latched', b === btn));
      renderGrid();
    });
  });

  renderGrid();

  // Year stamp
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();

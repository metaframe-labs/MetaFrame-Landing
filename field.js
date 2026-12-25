(function () {
  const PRODS = [
    {
      index: 12,
      id: 'MF-13',
      cat: 'tools',
      featured: true,
      name: 'Pocket Chord',
      tag: '12-string chord instrument',
      color: '#D9A441',
      icon: 'icons/PocketChord.png',
      desc: 'Tactile 12-string Omnichord-inspired pocket instrument — 15 acoustic & vocal voices, 12 vintage rhythms with Auto-Bass, brushed-brass strumplate, 16 cassettes & Stereo WAV export.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.pocketchord',
      cta: 'Google Play',
    },
    {
      index: 10,
      id: 'MF-11',
      cat: 'tools',
      name: 'Black Box',
      tag: 'Offline notification archive',
      color: '#FF5500',
      icon: 'icons/BlackBox.png',
      desc: 'Zero-internet notification black box. Captures transient alerts cleared automatically, searches full text locally, and guards privacy inside an industrial OLED shell.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.blackbox',
      cta: 'Google Play',
    },
    {
      index: 11,
      id: 'MF-12',
      cat: 'tools',
      name: 'Pocket Synthesizer',
      tag: 'Offline polyphonic synth',
      color: '#F2501A',
      icon: 'icons/PocketSynthizer.png',
      desc: '100% offline polyphonic synthesizer in a tactile OP-1 shell — 1-bit OLED oscilloscope, resonant LP/HP filter, ADSR, LFO, echo, step arp & 44.1kHz WAV export.',
      url: 'https://play.google.com/store/apps/details?id=com.metaframe.pocketsynth',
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
      color: '#FF5C1A',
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
  window.__PRODS = PRODS;
  window.__openProduct3D = (p) => {
    if (window.__open3D && p) {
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
  };

  // ---------- Teenage Engineering OP-1 / Pocket Operator WebAudio Synth ----------
  const snd = {
    on: false,
    ctx: null,
    master: null,
    musicBus: null,
    noiseBuf: null,
    timer: 0,
    step: 0,
    nextTime: 0,
    init() {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      const c = (this.ctx = new A());
      const master = (this.master = c.createGain());
      master.gain.value = 0;
      master.connect(c.destination);

      // Warm tape-filtered music bus + dotted-8th echo
      const bpm = 108;
      const sp = 60 / bpm / 4;
      const bus = (this.musicBus = c.createGain());
      bus.gain.value = 0.65;

      const toneLP = c.createBiquadFilter();
      toneLP.type = 'lowpass';
      toneLP.frequency.value = 2200;
      bus.connect(toneLP);
      toneLP.connect(master);

      const dly = c.createDelay();
      dly.delayTime.value = sp * 3;
      const dlyLP = c.createBiquadFilter();
      dlyLP.type = 'lowpass';
      dlyLP.frequency.value = 1500;
      const fb = c.createGain();
      fb.gain.value = 0.28;
      const dlyWet = c.createGain();
      dlyWet.gain.value = 0.24;
      toneLP.connect(dly);
      dly.connect(dlyLP).connect(fb).connect(dly);
      dlyLP.connect(dlyWet).connect(master);

      const nz = (this.noiseBuf = c.createBuffer(1, Math.floor(c.sampleRate * 0.25), c.sampleRate));
      const nd = nz.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      this.sp = sp;
      return true;
    },
    hz: (midi) => 440 * Math.pow(2, (midi - 69) / 12),
    playPluck(freq, t, dur, vol, fmAmt = 0.35) {
      const c = this.ctx;
      const car = c.createOscillator();
      const mod = c.createOscillator();
      const modG = c.createGain();
      const g = c.createGain();
      car.type = 'sine';
      car.frequency.setValueAtTime(freq, t);
      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * 2, t);
      modG.gain.setValueAtTime(freq * fmAmt, t);
      modG.gain.exponentialRampToValueAtTime(1, t + Math.min(0.14, dur * 0.45));
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      mod.connect(modG).connect(car.frequency);
      car.connect(g).connect(this.musicBus);
      mod.start(t);
      car.start(t);
      mod.stop(t + dur + 0.03);
      car.stop(t + dur + 0.03);
    },
    playPad(notes, t, dur) {
      notes.forEach((m, idx) => {
        const c = this.ctx;
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = idx === 0 ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(this.hz(m), t);
        const v = idx === 0 ? 0.036 : 0.017;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v, t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(this.musicBus);
        o.start(t);
        o.stop(t + dur + 0.04);
      });
    },
    playKick(t) {
      const c = this.ctx;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(118, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.095);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
      o.connect(g).connect(this.master);
      o.start(t);
      o.stop(t + 0.21);
    },
    playRim(t, vol = 0.03) {
      const c = this.ctx;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(840, t);
      o.frequency.exponentialRampToValueAtTime(340, t + 0.025);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      o.connect(g).connect(this.musicBus);
      o.start(t);
      o.stop(t + 0.04);
    },
    playHat(t, vol = 0.018) {
      const c = this.ctx;
      const src = c.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = c.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6800;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
      src.connect(hp).connect(g).connect(this.master);
      src.start(t);
      src.stop(t + 0.035);
    },
    scheduleStep(step, t) {
      const chords = [
        [53, 60, 64, 67, 72], // Fmaj9
        [52, 59, 62, 67, 71], // Em7
        [50, 57, 60, 64, 69], // Dm9
        [48, 55, 59, 62, 67], // Cmaj9
      ];
      const bar = (step >> 4) % 4;
      const s = step % 16;
      const ch = chords[bar];

      if (s === 0) this.playPad(ch.slice(0, 4), t, this.sp * 15.5);
      if (s === 0 || s === 6 || s === 10) this.playKick(t);
      if (s === 4 || s === 12) this.playRim(t, 0.032);
      if (s === 2 || s === 5 || s === 8 || s === 11 || s === 14) this.playHat(t, s === 14 ? 0.024 : 0.014);

      const arpSteps = [0, 3, 6, 8, 11, 14];
      const arpIdx = arpSteps.indexOf(s);
      if (arpIdx !== -1) {
        const note = ch[1 + ((arpIdx + bar) % 4)] + (bar === 3 && s === 14 ? 12 : 0);
        this.playPluck(this.hz(note), t, this.sp * 2.2, 0.042, 0.45);
      }
      if (s === 0 || s === 8) {
        this.playPluck(this.hz(ch[0]), t, this.sp * 3.5, 0.055, 0.18);
      }
    },
    startSeq() {
      if (this.timer) return;
      this.nextTime = this.ctx.currentTime + 0.05;
      this.timer = setInterval(() => {
        if (!this.on || document.hidden) return;
        if (this.nextTime < this.ctx.currentTime) this.nextTime = this.ctx.currentTime + 0.04;
        while (this.nextTime < this.ctx.currentTime + 0.22) {
          this.scheduleStep(this.step++, this.nextTime);
          this.nextTime += this.sp;
        }
      }, 65);
    },
    stopSeq() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = 0;
      }
    },
    set(next) {
      if (next && !this.ctx && !this.init()) return;
      this.on = next;
      const c = this.ctx;
      if (!c) return;
      if (next && c.state === 'suspended') c.resume();
      this.master.gain.cancelScheduledValues(c.currentTime);
      this.master.gain.setValueAtTime(this.master.gain.value, c.currentTime);
      this.master.gain.linearRampToValueAtTime(next ? 0.55 : 0, c.currentTime + (next ? 0.5 : 0.22));
      if (next) {
        this.click('up');
        this.startSeq();
      } else {
        this.stopSeq();
      }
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
      snd.set(!snd.on);
      soundBtn.classList.toggle('latched', snd.on);
      soundBtn.querySelector('.lbl').textContent = snd.on ? 'Sound: On' : 'Sound: Off';
    });
  }

  document.addEventListener('pointerdown', (e) => {
    const k = e.target.closest('.key');
    if (k && k.id !== 'soundBtn' && snd.on) snd.click('down');
  });

  // ---------- Putty / Night Hardware Chassis Toggle ----------
  const themeBtn = document.getElementById('themeBtn');
  function syncThemeBtn() {
    if (!themeBtn) return;
    const isNight = document.documentElement.dataset.theme === 'night';
    themeBtn.classList.toggle('latched', isNight);
    const lbl = themeBtn.querySelector('.lbl');
    if (lbl) lbl.textContent = isNight ? 'Night' : 'Putty';
  }
  themeBtn?.addEventListener('click', () => {
    const isNight = document.documentElement.dataset.theme === 'night';
    if (isNight) {
      delete document.documentElement.dataset.theme;
      try { localStorage.setItem('mf_theme', 'putty'); } catch {}
    } else {
      document.documentElement.dataset.theme = 'night';
      try { localStorage.setItem('mf_theme', 'night'); } catch {}
    }
    syncThemeBtn();
  });
  syncThemeBtn();

  // ---------- Featured Interactive Pocket Chord (MF-13) Hardware Unit ----------
  const pcUnit = document.getElementById('pcUnit');
  const pcChordName = document.getElementById('pcChordName');
  const pcVoiceLbl = document.getElementById('pcVoiceLbl');
  const pcBpmLbl = document.getElementById('pcBpmLbl');
  const pcWave = document.getElementById('pcWave');
  const pcChordsEl = document.getElementById('pcChords');
  const pcStrumEl = document.getElementById('pcStrum');
  const pcVoiceBtn = document.getElementById('pcVoiceBtn');
  const pcBassBtn = document.getElementById('pcBassBtn');
  const pcStrumBtn = document.getElementById('pcStrumBtn');

  if (pcUnit && pcWave) {
    const CHORDS = {
      C:  { label: 'C MAJ',  bass: 130.81, notes: [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00, 2637.02, 3135.96] },
      Am: { label: 'A MIN',  bass: 110.00, notes: [220.00, 261.63, 329.63, 440.00, 523.25, 659.25, 880.00, 1046.50, 1318.51, 1760.00, 2093.00, 2637.02] },
      F:  { label: 'F MAJ',  bass: 87.31,  notes: [174.61, 220.00, 261.63, 349.23, 440.00, 523.25, 698.46, 880.00, 1046.50, 1396.91, 1760.00, 2093.00] },
      G7: { label: 'G 7',    bass: 98.00,  notes: [196.00, 246.94, 293.66, 349.23, 392.00, 493.88, 587.33, 698.46, 783.99, 987.77, 1174.66, 1396.91] },
      Dm: { label: 'D MIN',  bass: 146.83, notes: [293.66, 349.23, 440.00, 587.33, 698.46, 880.00, 1174.66, 1396.91, 1760.00, 2349.32, 2793.83, 3520.00] },
      Em: { label: 'E MIN',  bass: 82.41,  notes: [164.81, 196.00, 246.94, 329.63, 392.00, 493.88, 659.25, 783.99, 987.77, 1318.51, 1567.98, 1975.53] },
    };

    const VOICES = [
      { name: 'Harp',  type: 'triangle', dur: 0.36, gain: 0.042 },
      { name: 'Brass', type: 'sawtooth', dur: 0.28, gain: 0.024 },
      { name: 'Synth', type: 'sine',     dur: 0.44, gain: 0.048 },
    ];

    let curChord = 'C';
    let voiceIdx = 0;
    let bassOn = false;
    let bassTimer = null;
    let bassStep = 0;
    let waveEnergy = 0.25;
    let waveFreq = 3.2;
    let wavePhase = 0;

    function playNote(freq, delay = 0, mult = 1) {
      const v = VOICES[voiceIdx];
      snd.tone(freq, v.dur, v.type, v.gain * mult, delay);
    }

    function flashString(idx) {
      const bar = pcStrumEl?.querySelector(`[data-s="${idx}"]`);
      if (!bar) return;
      bar.classList.add('hit');
      setTimeout(() => bar.classList.remove('hit'), 140);
    }

    function triggerStrum() {
      const ch = CHORDS[curChord];
      ch.notes.forEach((f, i) => {
        playNote(f, i * 0.024, 0.78);
        setTimeout(() => flashString(i), i * 24);
      });
      waveEnergy = 1.0;
      waveFreq = 2.6 + (Object.keys(CHORDS).indexOf(curChord) % 4) * 0.6;
    }

    function selectChord(key, play = true) {
      if (!CHORDS[key]) return;
      curChord = key;
      pcChordName.textContent = CHORDS[key].label;
      pcChordsEl.querySelectorAll('.pc-key').forEach((b) => {
        b.classList.toggle('active', b.dataset.chord === key);
      });
      if (play) {
        const ch = CHORDS[key];
        [0, 1, 2, 3].forEach((i) => playNote(ch.notes[i], i * 0.012, 0.85));
        waveEnergy = 0.85;
        waveFreq = 2.4 + (Object.keys(CHORDS).indexOf(key) % 5) * 0.45;
      }
    }

    pcChordsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('.pc-key');
      if (btn) selectChord(btn.dataset.chord, true);
    });

    let strumming = false;
    let lastStrIdx = -1;
    function hitFromPoint(clientX, clientY) {
      const el = document.elementFromPoint(clientX, clientY);
      if (!el || !pcStrumEl.contains(el) || !el.dataset.s) return;
      const idx = Number(el.dataset.s);
      if (idx === lastStrIdx) return;
      lastStrIdx = idx;
      const ch = CHORDS[curChord];
      playNote(ch.notes[idx], 0, 0.95);
      flashString(idx);
      waveEnergy = Math.min(1.0, waveEnergy + 0.45);
      waveFreq = 2.2 + idx * 0.25;
    }

    pcStrumEl?.addEventListener('pointerdown', (e) => {
      strumming = true;
      lastStrIdx = -1;
      hitFromPoint(e.clientX, e.clientY);
    });
    window.addEventListener('pointermove', (e) => {
      if (strumming) hitFromPoint(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      strumming = false;
      lastStrIdx = -1;
    });

    pcVoiceBtn?.addEventListener('click', () => {
      voiceIdx = (voiceIdx + 1) % VOICES.length;
      const v = VOICES[voiceIdx];
      pcVoiceBtn.querySelector('.lbl').textContent = v.name;
      pcVoiceLbl.textContent = `VOICE: ${v.name.toUpperCase()}`;
      triggerStrum();
    });

    pcBassBtn?.addEventListener('click', () => {
      bassOn = !bassOn;
      pcBassBtn.classList.toggle('latched', bassOn);
      pcBpmLbl.textContent = bassOn ? 'AUTO-BASS · 120 BPM' : '12-STR · 44.1kHz';
      if (bassTimer) {
        clearInterval(bassTimer);
        bassTimer = null;
      }
      if (bassOn) {
        const tick = () => {
          const ch = CHORDS[curChord];
          const f = bassStep % 2 === 0 ? ch.bass : ch.bass * 1.498;
          snd.tone(f, 0.18, 'triangle', 0.055);
          waveEnergy = Math.max(waveEnergy, 0.55);
          bassStep += 1;
        };
        tick();
        bassTimer = setInterval(() => {
          if (!document.hidden && bassOn) tick();
        }, 500);
      }
    });

    pcStrumBtn?.addEventListener('click', () => triggerStrum());

    // Live 1-bit OLED oscilloscope loop
    const ctx = pcWave.getContext('2d');
    function drawWave() {
      const w = pcWave.width;
      const h = pcWave.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle center baseline
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Damped harmonic waveform
      ctx.strokeStyle = '#f2f1eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const amp = 4 + waveEnergy * 24;
      for (let x = 0; x <= w; x += 2) {
        const t = x / w;
        const env = Math.sin(Math.PI * t);
        const y =
          h / 2 +
          Math.sin(t * Math.PI * 2 * waveFreq + wavePhase) * amp * env +
          Math.sin(t * Math.PI * 4 * waveFreq - wavePhase * 1.3) * (amp * 0.28) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      wavePhase += 0.11;
      waveEnergy = Math.max(0.14, waveEnergy * 0.965);
      requestAnimationFrame(drawWave);
    }
    drawWave();
  }

  // ---------- Catalog Grid ----------
  const grid = document.getElementById('modGrid');
  const filterBtns = [...document.querySelectorAll('[data-filter]')];
  let curFilter = 'all';

  function iconSrc(path) {
    return (window.__ICONS && window.__ICONS[path]) || path;
  }

  function faceplate(p) {
    const c = p.color === '#e8e8e8' ? '#d4d4ce' : p.color;
    switch (p.index) {
      case 12: // Pocket Chord: 1-bit OLED + Omnichord pads + 12-string brass strumplate
        return `<svg viewBox="0 0 96 68">
          <rect x="8" y="6" width="80" height="22" rx="3.5" fill="#050605" stroke="#2f322c" stroke-width="1.2"/>
          <text x="14" y="21" fill="#F0EDE4" font-size="9" font-family="monospace" font-weight="700">Cmaj7</text>
          <rect x="54" y="16" width="3" height="8" fill="#E6EFE0"/>
          <rect x="59" y="12" width="3" height="12" fill="#D9A441"/>
          <rect x="64" y="14" width="3" height="10" fill="#E6EFE0"/>
          <rect x="69" y="10" width="3" height="14" fill="#D9A441"/>
          <rect x="74" y="15" width="3" height="9" fill="#E6EFE0"/>
          <rect x="79" y="18" width="3" height="6" fill="#E6EFE0"/>
          <rect x="9" y="34" width="9" height="8" rx="2" fill="#ECE4D6"/>
          <rect x="21" y="34" width="9" height="8" rx="2" fill="#FF4B1F"/>
          <rect x="33" y="34" width="9" height="8" rx="2" fill="#ECE4D6"/>
          <rect x="9" y="45" width="9" height="8" rx="2" fill="#D4CBB8"/>
          <rect x="21" y="45" width="9" height="8" rx="2" fill="#D4CBB8"/>
          <rect x="33" y="45" width="9" height="8" rx="2" fill="#D4CBB8"/>
          <rect x="9" y="56" width="9" height="8" rx="2" fill="#BFB59F"/>
          <rect x="21" y="56" width="9" height="8" rx="2" fill="#BFB59F"/>
          <rect x="33" y="56" width="9" height="8" rx="2" fill="#BFB59F"/>
          <rect x="48" y="34" width="40" height="30" rx="4" fill="#D9A441" stroke="#8C641D" stroke-width="1.2"/>
          <line x1="52" y1="40" x2="84" y2="40" stroke="#4A340E" stroke-width="1"/>
          <line x1="52" y1="45" x2="84" y2="45" stroke="#4A340E" stroke-width="1"/>
          <line x1="52" y1="50" x2="84" y2="50" stroke="#FFF6D6" stroke-width="1.6"/>
          <line x1="52" y1="55" x2="84" y2="55" stroke="#4A340E" stroke-width="1"/>
          <line x1="52" y1="60" x2="84" y2="60" stroke="#4A340E" stroke-width="1"/>
        </svg>`;
      case 11: // Pocket Synthesizer: 1-bit OLED saw/scope + 4 OP-1 encoder caps
        return `<svg viewBox="0 0 96 68">
          <rect x="8" y="8" width="80" height="32" rx="4" fill="#050605" stroke="#2f322c" stroke-width="1.2"/>
          <polyline points="12,30 22,16 22,30 32,16 32,30 42,16 42,30 52,16 52,30 62,16 62,30 72,16 72,30 84,18" fill="none" stroke="#E6EFE0" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="20" cy="54" r="6" fill="#2F5BE0"/>
          <circle cx="39" cy="54" r="6" fill="#2FA66A"/>
          <circle cx="57" cy="54" r="6" fill="#E9E8E0"/>
          <circle cx="76" cy="54" r="6" fill="#F2501A"/>
          <circle cx="20" cy="54" r="1.5" fill="#fff"/>
          <circle cx="39" cy="54" r="1.5" fill="#fff"/>
          <circle cx="57" cy="54" r="1.5" fill="#1d1e1b"/>
          <circle cx="76" cy="54" r="1.5" fill="#fff"/>
        </svg>`;
      case 10: // Black Box: 6-spoke magnetic tape reel + log bars
        return `<svg viewBox="0 0 96 68">
          <circle cx="32" cy="34" r="24" fill="#1d1d1d" stroke="#454540" stroke-width="1.5"/>
          <path d="M32 34 L41 19 A18 18 0 0 1 49 32 Z" fill="#ff5500"/>
          <circle cx="32" cy="34" r="18" fill="none" stroke="#d8d7d1" stroke-width="4" stroke-dasharray="8 11"/>
          <circle cx="32" cy="34" r="6" fill="#d8d7d1"/>
          <rect x="64" y="16" width="24" height="5" rx="2" fill="#ff5500"/>
          <rect x="64" y="26" width="20" height="4" rx="2" fill="#6b6b66"/>
          <rect x="64" y="35" width="26" height="4" rx="2" fill="#464642"/>
          <rect x="64" y="44" width="16" height="4" rx="2" fill="#ff5500" opacity=".6"/>
        </svg>`;
      case 9: // UPS Control: sine oscilloscope + reserve ring
        return `<svg viewBox="0 0 96 68">
          <circle cx="24" cy="34" r="16" fill="none" stroke="#282826" stroke-width="4"/>
          <circle cx="24" cy="34" r="16" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="86 100" stroke-linecap="round" transform="rotate(-90 24 34)"/>
          <text x="24" y="37" fill="#ebeae4" font-size="9" font-family="monospace" text-anchor="middle" font-weight="700">94%</text>
          <path d="M46 34 Q54 14 62 34 T78 34 T94 34" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
          <line x1="46" y1="50" x2="90" y2="50" stroke="#2f2f2c" stroke-width="1"/>
          <text x="46" y="59" fill="#8c8b85" font-size="7.5" font-family="monospace">230V · 50Hz</text>
        </svg>`;
      case 7: // RetroDeck OS: Nokia monochrome LCD + pixel snake
        return `<svg viewBox="0 0 96 68">
          <rect x="6" y="8" width="84" height="52" rx="6" fill="#94B07C"/>
          <text x="48" y="20" fill="#172616" font-size="8" font-family="monospace" text-anchor="middle" font-weight="700">NOKIA 3310</text>
          <rect x="18" y="30" width="8" height="8" rx="1.5" fill="#172616"/>
          <rect x="28" y="30" width="8" height="8" rx="1.5" fill="#172616"/>
          <rect x="38" y="30" width="8" height="8" rx="1.5" fill="#172616"/>
          <rect x="38" y="40" width="8" height="8" rx="1.5" fill="#172616"/>
          <rect x="66" y="40" width="7" height="7" rx="1.5" fill="#172616"/>
          <line x1="14" y1="53" x2="82" y2="53" stroke="#172616" stroke-width="1" opacity=".4"/>
        </svg>`;
      case 8: // CyberDeck OS: shader grid + telemetry bars
        return `<svg viewBox="0 0 96 68">
          <rect x="8" y="10" width="80" height="48" rx="4" fill="#0d1417" stroke="${c}" stroke-opacity=".4"/>
          <path d="M8 26 H88 M8 42 H88 M28 10 V58 M48 10 V58 M68 10 V58" stroke="${c}" stroke-opacity=".2" stroke-width="1"/>
          <polyline points="12,46 26,30 40,38 56,18 72,32 84,22" fill="none" stroke="${c}" stroke-width="2"/>
          <text x="14" y="21" fill="${c}" font-size="7.5" font-family="monospace">&gt;_ LAUNCHER</text>
        </svg>`;
      case 0: // Meta Box: 4-step pipeline + build block
        return `<svg viewBox="0 0 96 68">
          <circle cx="18" cy="22" r="5" fill="${c}"/><line x1="25" y1="22" x2="40" y2="22" stroke="#3c3c38" stroke-width="2"/>
          <circle cx="46" cy="22" r="5" fill="${c}"/><line x1="53" y1="22" x2="68" y2="22" stroke="#3c3c38" stroke-width="2"/>
          <circle cx="74" cy="22" r="5" fill="${c}" opacity=".45"/>
          <rect x="14" y="35" width="68" height="20" rx="5" fill="#1e1e1d" stroke="${c}" stroke-opacity=".5"/>
          <text x="48" y="48" fill="${c}" font-size="8" font-family="monospace" text-anchor="middle">BUILD → APK</text>
        </svg>`;
      case 2: // Mindhouse: 7-bar study EQ
        return `<svg viewBox="0 0 96 68">
          ${[20, 32, 24, 40, 28, 36, 46].map((h, idx) => `<rect x="${11 + idx * 11}" y="${54 - h}" width="7" height="${h}" rx="2" fill="${idx === 6 ? c : '#3d4c85'}"/>`).join('')}
        </svg>`;
      case 6: // Mindbook: markdown code block
      case 5: // Mindbook Lite
        return `<svg viewBox="0 0 96 68">
          <rect x="10" y="12" width="76" height="44" rx="5" fill="#1d1e20" stroke="${c}" stroke-opacity=".45"/>
          <rect x="16" y="19" width="32" height="4" rx="2" fill="${c}"/>
          <rect x="16" y="28" width="58" height="3.5" rx="1.5" fill="#8c8b85"/>
          <rect x="16" y="36" width="46" height="3.5" rx="1.5" fill="#5e5d58"/>
          <rect x="16" y="44" width="24" height="3.5" rx="1.5" fill="${c}" opacity=".7"/>
        </svg>`;
      case 4: // FocusTabs: Pomodoro dial
        return `<svg viewBox="0 0 96 68">
          <circle cx="34" cy="34" r="20" fill="none" stroke="#282826" stroke-width="5"/>
          <circle cx="34" cy="34" r="20" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="92 130" stroke-linecap="round" transform="rotate(-90 34 34)"/>
          <text x="34" y="37" fill="#ebeae4" font-size="8.5" font-family="monospace" text-anchor="middle" font-weight="700">25:00</text>
          <rect x="62" y="22" width="24" height="5" rx="2" fill="${c}"/>
          <rect x="62" y="32" width="20" height="5" rx="2" fill="#444"/>
          <rect x="62" y="42" width="16" height="5" rx="2" fill="#333"/>
        </svg>`;
      case 3: // Divergent AI: connected idea constellation
        return `<svg viewBox="0 0 96 68">
          <g stroke="${c}" stroke-opacity=".45" stroke-width="1.3">
            <line x1="48" y1="34" x2="20" y2="18"/><line x1="48" y1="34" x2="76" y2="18"/>
            <line x1="48" y1="34" x2="22" y2="52"/><line x1="48" y1="34" x2="74" y2="50"/>
          </g>
          <circle cx="20" cy="18" r="4" fill="#ebeae4"/><circle cx="76" cy="18" r="4" fill="${c}"/>
          <circle cx="22" cy="52" r="4" fill="${c}"/><circle cx="74" cy="50" r="4" fill="#ebeae4"/>
          <circle cx="48" cy="34" r="10" fill="${c}"/>
          <text x="48" y="37" fill="#000" font-size="8" font-family="monospace" text-anchor="middle" font-weight="700">AI</text>
        </svg>`;
      default: // Neurodivergence: concentric calm rings
        return `<svg viewBox="0 0 96 68">
          <circle cx="48" cy="34" r="24" fill="none" stroke="${c}" stroke-opacity=".22" stroke-width="2"/>
          <circle cx="48" cy="34" r="16" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="2"/>
          <circle cx="48" cy="34" r="8" fill="${c}"/>
        </svg>`;
    }
  }

  function renderGrid() {
    if (!grid) return;
    const items = curFilter === 'all' ? PRODS : PRODS.filter((p) => p.cat === curFilter);
    grid.innerHTML = '';
    items.forEach((p, idx) => {
      const card = document.createElement('article');
      const accent = p.color === '#e8e8e8' ? '#ffb21e' : p.color;
      const rot = ((idx * 37) % 100) - 50;
      card.className = `device${p.featured ? ' featured' : ''}`;
      card.style.setProperty('--dev-accent', accent);
      card.style.setProperty('--krot', `${rot}deg`);
      card.innerHTML = `
        <div class="dev-top">
          <div class="dev-screws">
            <i class="screw-dot" aria-hidden="true"></i>
            <div class="dev-grille" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <span class="dev-id">${p.id}</span>
        </div>

        <div class="dev-bay" role="button" tabindex="0" aria-label="Inspect ${p.name} in 3D">
          <div class="dev-face">${faceplate(p)}</div>
          <div class="dev-readout">
            <div class="dev-readout-top">
              <img class="dev-ico" src="${iconSrc(p.icon)}" alt="${p.name}" loading="lazy">
              <h3 class="dev-name">${p.name}</h3>
            </div>
            <div class="dev-tag">${p.tag}</div>
            <div class="dev-sig"><i class="dev-led"></i><span>TAP OLED FOR 3D</span></div>
          </div>
        </div>

        <p class="dev-desc">${p.desc}</p>

        <div class="dev-ctrl">
          <div class="dev-acts">
            <span class="key-well">
              <button type="button" class="key" data-3d="${p.index}">
                <i class="led"></i><span>3D View</span>
              </button>
            </span>
            <span class="key-well">
              <button type="button" class="key" data-tv="${p.id}" title="Watch on Broadcast CRT">
                <i class="led"></i><span>TV</span>
              </button>
            </span>
            <span class="key-well">
              <a class="key${p.featured ? ' solid' : ''}" href="${p.url}" target="_blank" rel="noopener">
                <i class="led"></i><span>${p.cta}</span>
              </a>
            </span>
          </div>
          <div class="dev-dial" aria-hidden="true">
            <i class="knob"></i>
            <i class="screw-dot"></i>
          </div>
        </div>`;

      const open3D = () => window.__openProduct3D(p);
      card.querySelector('[data-3d]')?.addEventListener('click', open3D);
      card.querySelector('[data-tv]')?.addEventListener('click', () => {
        if (window.__tuneTV) window.__tuneTV(p.id, true);
      });
      const bay = card.querySelector('.dev-bay');
      bay?.addEventListener('click', () => {
        if (snd.on) snd.click('down');
        open3D();
      });
      bay?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open3D();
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

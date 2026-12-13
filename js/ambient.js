/* Musique d'ambiance : un instrumental doux d'inspiration afro, joué par le navigateur (Web Audio).
   Aucune piste audio à télécharger, aucun droit d'auteur tiers. Coupée par défaut : le visiteur la lance
   avec le bouton ♪, et son choix est mémorisé d'une page à l'autre. */
(function () {
  'use strict';
  var KEY = 'bk-music';
  var BPM = 84;
  var S16 = 60 / BPM / 4;          // durée d'une double-croche
  var VOLUME = 0.6;

  // Ré majeur : Dmaj7 · Bm7 · Gmaj7 · A6
  var CHORDS = [
    { bass: 50, pad: [62, 66, 69, 73], arp: [69, 73, 74, 78, 81] },
    { bass: 47, pad: [59, 62, 66, 69], arp: [66, 69, 71, 74, 78] },
    { bass: 43, pad: [55, 59, 62, 66], arp: [67, 71, 74, 78, 79] },
    { bass: 45, pad: [57, 61, 64, 66], arp: [69, 73, 76, 78, 81] }
  ];
  // motifs de kalimba sur 16 pas (indice dans arp, -1 = silence), rythme 3-3-2
  var PATTERNS = [
    [0, -1, -1, 2, -1, -1, 1, -1, 3, -1, -1, 2, -1, 1, -1, -1],
    [0, -1, 2, -1, -1, 3, -1, -1, 4, -1, -1, 3, -1, -1, 2, -1],
    [1, -1, -1, 3, -1, -1, 2, -1, 0, -1, 2, -1, 4, -1, -1, -1]
  ];
  var BASS = { 0: 0, 7: 0, 10: 7, 14: 12 };   // pas : intervalle depuis la fondamentale

  var ctx, master, verb, noise, timer = null, nextTime = 0, step = 0, playing = false, pending = false;

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function build() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 3;
    comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = 0; master.connect(comp);

    // réverbération douce : réponse impulsionnelle générée
    var len = Math.floor(ctx.sampleRate * 2.8);
    var ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = ir.getChannelData(c);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    var conv = ctx.createConvolver(); conv.buffer = ir;
    verb = ctx.createGain(); verb.gain.value = 0.32;
    verb.connect(conv); conv.connect(master);

    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var nd = noise.getChannelData(0);
    for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
    return true;
  }

  function out(node, wet) {
    node.connect(master);
    if (wet) { var s = ctx.createGain(); s.gain.value = wet; node.connect(s); s.connect(verb); }
  }

  function pluck(t, m, vel) {                       // kalimba
    var f = mtof(m), g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
    var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 5.4;
    var g2 = ctx.createGain();
    g2.gain.setValueAtTime(vel * 0.25, t);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o1.connect(g); o2.connect(g2); g2.connect(g);
    out(g, 0.5);
    o1.start(t); o2.start(t); o1.stop(t + 1.4); o2.stop(t + 0.2);
  }

  function pad(t, notes, dur) {                     // nappe chaude, filtrée
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1000; lp.Q.value = 0.4;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.028, t + 0.9);
    g.gain.setValueAtTime(0.028, t + dur - 0.2);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.0);
    lp.connect(g); out(g, 0.6);
    notes.forEach(function (m) {
      [-6, 6].forEach(function (cents) {
        var o = ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.value = mtof(m); o.detune.value = cents;
        o.connect(lp); o.start(t); o.stop(t + dur + 1.1);
      });
    });
  }

  function bass(t, m, long) {
    var g = ctx.createGain(), d = long ? 0.9 : 0.35;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.34, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
    var o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
    o.connect(lp); lp.connect(g); out(g, 0);
    o.start(t); o.stop(t + d + 0.05);
  }

  function shaker(t, vel) {
    var src = ctx.createBufferSource(); src.buffer = noise;
    var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000;
    var g = ctx.createGain();
    g.gain.setValueAtTime(vel, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp); hp.connect(g); out(g, 0.15);
    src.start(t, Math.random() * 0.5, 0.08);
  }

  function playStep(s, t) {
    var bar = Math.floor(s / 16), k = s % 16;
    var ch = CHORDS[bar % 4];
    var pat = PATTERNS[(bar * 7 + Math.floor(bar / 4)) % 3];
    var h = t + rnd(-0.006, 0.006);                 // léger jeu humain
    if (k === 0) pad(t, ch.pad, S16 * 16);
    if (BASS[k] !== undefined) bass(h, ch.bass + BASS[k], k === 0);
    if (pat[k] >= 0) pluck(h, ch.arp[pat[k]], rnd(0.09, 0.14));
    // mélodie clairsemée, une phrase sur deux
    if (bar % 8 >= 4 && (k === 4 || k === 12) && Math.random() < 0.55) pluck(h + 0.01, ch.arp[4] + 12, 0.05);
    if (k % 2 === 0) shaker(h, k % 4 === 2 ? 0.035 : 0.015);
  }

  function tick() {
    while (nextTime < ctx.currentTime + 0.15) {
      playStep(step, nextTime);
      nextTime += S16 * (step % 2 === 0 ? 1.08 : 0.92);   // swing doux
      step++;
    }
  }

  function run() {
    if (timer) return;
    nextTime = ctx.currentTime + 0.1;
    timer = setInterval(tick, 25);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 2.5);
  }
  function halt(fade) {
    if (!ctx) return;
    clearInterval(timer); timer = null;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + (fade || 0.6));
    setTimeout(function () { if (!playing && ctx) ctx.suspend(); }, (fade || 0.6) * 1000 + 100);
  }

  function start() {
    if (!ctx && !build()) return;
    playing = true; pending = false;
    ctx.resume().then(run);
    sync();
  }
  function stop() { playing = false; halt(0.8); sync(); }

  var btn;
  function sync() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.classList.toggle('on', playing);
  }

  document.addEventListener('DOMContentLoaded', function () {
    btn = document.querySelector('.music-toggle');
    if (!btn) return;
    btn.addEventListener('mouseenter', function () { btn.title = btn.getAttribute('aria-label') || ''; });
    btn.addEventListener('click', function () {
      if (playing && !pending) { stop(); localStorage.setItem(KEY, 'off'); }
      else { start(); localStorage.setItem(KEY, 'on'); }
    });
    // Choix mémorisé : le navigateur exige un geste du visiteur, donc on reprend au premier clic ou touche.
    if (localStorage.getItem(KEY) === 'on') {
      playing = true; pending = true; sync();
      var resume = function (e) {
        if (e.target.closest && e.target.closest('.music-toggle')) return;
        if (pending) start();
        ['pointerdown', 'keydown'].forEach(function (ev) { document.removeEventListener(ev, resume, true); });
      };
      ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, resume, true); });
    }
  });

  // onglet masqué : on met en pause, puis on reprend au retour
  document.addEventListener('visibilitychange', function () {
    if (!ctx || !playing) return;
    if (document.hidden) halt(0.3);
    else ctx.resume().then(run);
  });
})();

// Audio: deck recordings for single words, the browser's German text-to-speech for sentences,
// and short feedback sounds.

let voice = null;
let voicesReady = null;

/** Resolves once the browser's voice list is known (some browsers load it asynchronously). */
export function loadVoices() {
  if (voicesReady) return voicesReady;
  voicesReady = new Promise(resolve => {
    if (!('speechSynthesis' in window)) return resolve(null);
    const choose = () => {
      const all = speechSynthesis.getVoices();
      const de = all.filter(v => /^de(-|_|$)/i.test(v.lang));
      // Prefer natural-sounding voices when present.
      voice = de.find(v => /natural|neural|online/i.test(v.name) && /de-DE/i.test(v.lang))
        || de.find(v => /google/i.test(v.name))
        || de.find(v => /de-DE/i.test(v.lang))
        || de[0] || null;
      return voice;
    };
    if (choose()) return resolve(voice);
    const done = () => resolve(choose());
    speechSynthesis.addEventListener('voiceschanged', done, { once: true });
    setTimeout(done, 2500);
  });
  return voicesReady;
}

export function ttsAvailable() {
  return !!voice;
}

let currentAudio = null;

export function stopAudio() {
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/** Speak German text. slow = for the turtle button. */
export function speak(text, { slow = false } = {}) {
  stopAudio();
  if (!voice) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = slow ? 0.6 : 0.95;
    speechSynthesis.speak(u);
  } catch { /* speech failed; the exercise still works with the replay button */ }
}

/** Play a recording (deck audio). */
export function playUrl(url, { slow = false } = {}) {
  stopAudio();
  const a = new Audio(url);
  a.playbackRate = slow ? 0.7 : 1;
  a.preservesPitch = true;
  currentAudio = a;
  a.play().catch(() => {});
}

/** Play whatever an exercise or item has: a recording or text to speak. */
export function playItem(item, opts) {
  if (item.audioUrl) playUrl(item.audioUrl, opts);
  else if (item.speak) speak(item.speak, opts);
}

// ---- feedback sounds (generated, no files) ----

let ctx = null;
function tone(freqs, dur = 0.12) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    for (const f of freqs) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur);
      t += dur * 0.9;
    }
  } catch { /* audio not available */ }
}

export const sounds = {
  correct: () => tone([660, 880]),
  wrong: () => tone([300, 220], 0.16),
  done: () => tone([523, 659, 784, 1047], 0.14),
};

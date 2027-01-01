/* Petit piano synthétisé (Web Audio). Aucun fichier son, rien n'est chargé.
   Le contexte audio n'existe pas tant que le visiteur n'a pas demandé le son. */
const MAX_VOICES = 12;
let ctx = null;
let out = null;
let wave = null;
let voices = [];
let on = false;
const listeners = new Set();

const emit = () => listeners.forEach(f => f());
export const subscribe = f => { listeners.add(f); return () => listeners.delete(f); };
export const isOn = () => on;
export const now = () => (ctx ? ctx.currentTime : 0);

function build() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  ctx = new Ctx();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 5;
  out = ctx.createGain();
  out.gain.value = 0;
  out.connect(comp).connect(ctx.destination);
  // harmoniques d'une corde frappée : la 7e est presque absente, comme sur un vrai piano
  const amp = [0, 1, 0.52, 0.34, 0.2, 0.13, 0.08, 0.015, 0.045, 0.03, 0.02];
  wave = ctx.createPeriodicWave(new Float32Array(amp.length), new Float32Array(amp));
  return true;
}

/* À appeler depuis un clic. Renvoie false si le navigateur refuse le son. */
export async function enable() {
  try {
    if (!ctx && !build()) return false;
    // certains navigateurs laissent resume() sans réponse : on n'attend pas plus d'une seconde
    await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 1000))]);
    if (ctx.state !== 'running') return false;
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setTargetAtTime(0.5, ctx.currentTime, 0.02);
    on = true;
    emit();
    return true;
  } catch (e) {
    return false;
  }
}

export function mute() {
  if (out) out.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
  if (on) { on = false; emit(); }
}

export function play(midi, when = 0, velocity = 0.7) {
  if (!on || !ctx) return;
  const t = Math.max(ctx.currentTime, when);
  const f = 440 * 2 ** ((midi - 69) / 12);
  const length = Math.min(4.5, 2.6 * (261 / f) ** 0.45);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 0.4;
  filter.frequency.setValueAtTime(Math.min(9000, f * (4 + velocity * 9)), t);
  filter.frequency.exponentialRampToValueAtTime(f * 1.6, t + length * 0.7);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(velocity * 0.42, t + 0.006);
  gain.gain.exponentialRampToValueAtTime(velocity * 0.16, t + 0.28);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  filter.connect(gain).connect(out);
  // deux cordes légèrement désaccordées
  const strings = [-1.6, 1.8].map(cents => {
    const o = ctx.createOscillator();
    o.setPeriodicWave(wave);
    o.frequency.value = f;
    o.detune.value = cents;
    o.connect(filter);
    o.start(t);
    o.stop(t + length + 0.05);
    return o;
  });
  const voice = { gain, strings };
  strings[0].onended = () => { voices = voices.filter(v => v !== voice); gain.disconnect(); };
  voices.push(voice);
  if (voices.length > MAX_VOICES) silence(voices.shift());
}

function silence(v) {
  const t = ctx.currentTime;
  try {
    v.gain.gain.cancelScheduledValues(t);
    v.gain.gain.setTargetAtTime(0, t, 0.03);
    v.strings.forEach(s => s.stop(t + 0.2));
  } catch (e) { /* déjà terminée */ }
}

export function stopAll() {
  if (!ctx) return;
  voices.forEach(silence);
  voices = [];
}

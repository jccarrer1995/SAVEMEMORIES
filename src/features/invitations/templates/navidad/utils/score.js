/**
 * Piano suave y campanas, generados con Web Audio (sin archivos).
 * Melodía: «Stille Nacht» (F. X. Gruber, 1818), de dominio público, con armonía propia.
 */
const BEAT = 60 / 76
const BAR = BEAT * 3
/** @param {number} midi */
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

/** [melodía (nota, pulsos), bajo, acorde] por compás de 3/4, en do mayor. */
const BARS = [
  [[[67, 1.5], [69, 0.5], [67, 1]], 36, [55, 59, 64]],
  [[[64, 3]], 45, [55, 60, 64]],
  [[[67, 1.5], [69, 0.5], [67, 1]], 41, [57, 60, 64]],
  [[[64, 3]], 36, [55, 59, 62]],
  [[[74, 2], [74, 1]], 38, [57, 60, 65]],
  [[[71, 3]], 43, [57, 59, 65]],
  [[[72, 2], [72, 1]], 45, [55, 60, 64]],
  [[[67, 3]], 36, [55, 58, 64]],
  [[[69, 2], [69, 1]], 41, [57, 60, 64]],
  [[[72, 1.5], [71, 0.5], [69, 1]], 38, [57, 60, 65]],
  [[[67, 1.5], [69, 0.5], [67, 1]], 40, [55, 59, 62]],
  [[[64, 3]], 45, [55, 60, 61]],
  [[[69, 2], [69, 1]], 38, [57, 60, 65]],
  [[[72, 1.5], [71, 0.5], [69, 1]], 41, [56, 60, 62]],
  [[[67, 1.5], [69, 0.5], [67, 1]], 36, [55, 59, 64]],
  [[[64, 3]], 45, [55, 60, 64]],
  [[[74, 2], [74, 1]], 38, [57, 60, 65]],
  [[[77, 1.5], [74, 0.5], [71, 1]], 43, [59, 62, 65]],
  [[[72, 3]], 45, [55, 60, 64]],
  [[[76, 3]], 41, [57, 60, 64]],
  [[[72, 1.5], [67, 0.5], [64, 1]], 43, [55, 60, 64]],
  [[[67, 1.5], [65, 0.5], [62, 1]], 43, [53, 57, 59]],
  [[[60, 3]], 41, [57, 60, 64]],
  [[], 36, [55, 59, 62]],
]
const SHIMMER = [72, 76, 79, 83, 84, 88, 91, 95, 96]
export const BAR_SECONDS = BAR

/** @param {BaseAudioContext} ctx */
export function createScore(ctx) {
  const master = ctx.createGain()
  const wet = ctx.createGain()
  const room = ctx.createConvolver()
  const limiter = ctx.createDynamicsCompressor()
  master.gain.value = 1
  wet.gain.value = 0.55
  limiter.threshold.value = -8

  const length = Math.floor(ctx.sampleRate * 2.8)
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel)
    let smooth = 0
    for (let i = 0; i < length; i += 1) {
      smooth += ((Math.random() * 2 - 1) - smooth) * 0.35
      data[i] = smooth * (1 - i / length) ** 3.2
    }
  }
  room.buffer = impulse
  master.connect(limiter)
  master.connect(room).connect(wet).connect(limiter)
  limiter.connect(ctx.destination)

  /** Nota con ataque y caída; `partials` = [múltiplo, nivel, caída relativa]. */
  function strike(at, midi, level, decay, partials, attack = 0.008) {
    partials.forEach(([multiple, amount, fade]) => {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      const end = at + decay * fade
      osc.frequency.value = hz(midi) * multiple
      env.gain.setValueAtTime(0.0001, at)
      env.gain.exponentialRampToValueAtTime(level * amount, at + attack)
      env.gain.exponentialRampToValueAtTime(0.0001, end)
      osc.connect(env).connect(master)
      osc.start(at)
      osc.stop(end + 0.02)
    })
  }
  const PIANO = [[1, 1, 1], [2, 0.32, 0.6], [3, 0.12, 0.4], [4.01, 0.05, 0.25]]
  const BELL = [[1, 1, 1], [2.76, 0.35, 0.5], [5.4, 0.14, 0.28]]
  const piano = (at, midi, level, decay) => strike(at, midi, level, decay, PIANO)
  const bell = (at, midi, level) => strike(at, midi, level, 2.2, BELL, 0.004)

  function pad(at, midi, level) {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = hz(midi)
    env.gain.setValueAtTime(0.0001, at)
    env.gain.linearRampToValueAtTime(level, at + BAR * 0.45)
    env.gain.linearRampToValueAtTime(0.0001, at + BAR * 1.25)
    osc.connect(env).connect(master)
    osc.start(at)
    osc.stop(at + BAR * 1.3)
  }

  return {
    /** Destello suelto mientras se enciende el árbol; sube con `progress`. */
    shimmer(progress) {
      const top = 3 + progress * (SHIMMER.length - 3)
      bell(ctx.currentTime + 0.01, SHIMMER[Math.floor(Math.random() * top)], 0.05 + progress * 0.05)
    },
    chime() {
      ;[60, 67, 72, 76, 79, 83, 88].forEach((note, i) => bell(ctx.currentTime + 0.01 + i * 0.075, note, 0.13))
    },
    /** @param {number} index @param {number} at */
    scheduleBar(index, at) {
      const [melody, bass, chord] = BARS[index % BARS.length]
      const again = Math.floor(index / BARS.length) % 2 === 1
      let time = at
      melody.forEach(([note, beats]) => {
        piano(time + Math.random() * 0.012, note, 0.24, 1.4 + beats * 0.9)
        if (again) bell(time, note + 12, 0.035)
        time += beats * BEAT
      })
      piano(at, bass, 0.17, 3.4)
      chord.forEach((note, i) => {
        piano(at + BEAT * (0.5 + i * 0.5) + Math.random() * 0.02, note, 0.075, 2.2)
        pad(at, note, 0.022)
      })
      piano(at + BEAT * 2, chord[1] + 12, 0.045, 1.6)
    },
  }
}

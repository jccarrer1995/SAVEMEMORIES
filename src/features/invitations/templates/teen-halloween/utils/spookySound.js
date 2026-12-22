/**
 * Sonido de la plantilla generado con Web Audio (sin archivos): un vals de caja
 * de música y efectos cortos. Todo es original, no necesita licencias.
 */

const BEAT = 0.5
const NOTE = { A2: 110, D3: 146.83, E3: 164.81, F2: 87.31, A3: 220, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Gs3: 207.65, Gs4: 415.3, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, Ds5: 622.25, E5: 659.25, F5: 698.46, Gs5: 830.61, A5: 880 }

/** Un compás por fila: [melodía de 3 tiempos, bajo, acorde]. */
const WALTZ = [
  [['A4', 'C5', 'E5'], 'A2', ['C4', 'E4']],
  [['Ds5', 'E5', 'C5'], 'A2', ['C4', 'E4']],
  [['B4', 'D5', 'F5'], 'D3', ['D4', 'F4']],
  [['E5', null, 'B4'], 'E3', ['Gs3', 'D4']],
  [['C5', 'E5', 'A5'], 'A2', ['A3', 'E4']],
  [['Gs5', 'F5', 'D5'], 'F2', ['A3', 'D4']],
  [['E5', 'C5', 'B4'], 'E3', ['Gs3', 'D4']],
  [['A4', null, null], 'A2', ['C4', 'E4']],
]

export function createSpookySound() {
  /** @type {AudioContext | null} */
  let ctx = null
  /** @type {GainNode | null} */
  let master = null
  let timer = 0
  let nextBar = 0
  let bar = 0

  function ensure() {
    if (ctx) return true
    const Ctor = window.AudioContext ?? window.webkitAudioContext
    if (!Ctor) return false
    ctx = new Ctor()
    master = ctx.createGain()
    master.gain.value = 0.6
    master.connect(ctx.destination)
    return true
  }

  /** @param {{ freq: number, to?: number, at?: number, length: number, gain: number, type?: OscillatorType }} o */
  function tone({ freq, to, at = 0, length, gain, type = 'sine' }) {
    const start = ctx.currentTime + at
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + length)
    env.gain.setValueAtTime(0.0001, start)
    env.gain.exponentialRampToValueAtTime(gain, start + 0.012)
    env.gain.exponentialRampToValueAtTime(0.0001, start + length)
    osc.connect(env).connect(master)
    osc.start(start)
    osc.stop(start + length + 0.05)
  }

  /** @param {{ cutoff: number, at?: number, length: number, gain: number }} o */
  function noise({ cutoff, at = 0, length, gain }) {
    const start = ctx.currentTime + at
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2
    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const env = ctx.createGain()
    source.buffer = buffer
    filter.type = 'lowpass'
    filter.frequency.value = cutoff
    env.gain.value = gain
    source.connect(filter).connect(env).connect(master)
    source.start(start)
  }

  const EFFECTS = {
    knock() {
      tone({ freq: 130, to: 48, length: 0.22, gain: 0.9 })
      noise({ cutoff: 900, length: 0.08, gain: 0.7 })
    },
    thunder() {
      noise({ cutoff: 260, at: 0.12, length: 2.6, gain: 1.3 })
    },
    creak() {
      for (let i = 0; i < 16; i += 1) {
        tone({ freq: 170 + i * 9 + (i % 3) * 14, at: i * 0.075, length: 0.06, gain: 0.06, type: 'sawtooth' })
      }
    },
    cackle() {
      ;[620, 560, 600, 500, 540, 430].forEach((freq, i) => {
        tone({ freq, to: freq * 0.72, at: i * 0.12, length: 0.11, gain: 0.12, type: 'sawtooth' })
      })
    },
    bubble() {
      for (let i = 0; i < 9; i += 1) {
        tone({ freq: 180 + ((i * 97) % 260), to: 620 + ((i * 61) % 300), at: i * 0.1, length: 0.09, gain: 0.2 })
      }
    },
    found() {
      ;[523.25, 622.25, 880].forEach((freq, i) => tone({ freq, at: i * 0.09, length: 0.7, gain: 0.18 }))
    },
    boo() {
      tone({ freq: 280, to: 620, length: 0.35, gain: 0.3 })
      tone({ freq: 620, to: 190, at: 0.33, length: 0.7, gain: 0.3 })
    },
  }

  /** @param {string} name @param {number} at @param {number} gain @param {number} length */
  function pluck(name, at, gain, length) {
    tone({ freq: NOTE[name], at, gain, length })
    tone({ freq: NOTE[name] * 3, at, gain: gain * 0.18, length: length * 0.4 })
  }

  function schedule() {
    while (nextBar < ctx.currentTime + 1) {
      const at = Math.max(0, nextBar - ctx.currentTime)
      const [melody, bass, chord] = WALTZ[bar % WALTZ.length]
      melody.forEach((name, i) => name && pluck(name, at + i * BEAT, 0.13, 1.3))
      pluck(bass, at, 0.16, 1.2)
      ;[1, 2].forEach((beat) => chord.forEach((name) => pluck(name, at + beat * BEAT, 0.045, 0.5)))
      nextBar += BEAT * 3
      bar += 1
    }
  }

  return {
    /** @param {keyof typeof EFFECTS} name */
    play(name) {
      if (!ensure()) return
      void ctx.resume()
      EFFECTS[name]?.()
    },
    startMusic() {
      if (!ensure() || timer) return
      void ctx.resume()
      nextBar = ctx.currentTime + 0.1
      schedule()
      timer = window.setInterval(schedule, 300)
    },
    /** Corta la música y cualquier efecto en curso. */
    silence() {
      window.clearInterval(timer)
      timer = 0
      if (ctx) void ctx.suspend()
    },
    close() {
      window.clearInterval(timer)
      timer = 0
      if (ctx) void ctx.close()
      ctx = null
    },
  }
}

/**
 * Efectos de sonido cortos generados con Web Audio (sin archivos).
 * La música es un mp3 aparte (ver HalloweenInvitationView).
 */

export function createSpookySound() {
  /** @type {AudioContext | null} */
  let ctx = null
  /** @type {GainNode | null} */
  let master = null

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

  return {
    /** @param {keyof typeof EFFECTS} name */
    play(name) {
      if (!ensure()) return
      void ctx.resume()
      EFFECTS[name]?.()
    },
    /** Corta cualquier efecto en curso. */
    silence() {
      if (ctx) void ctx.suspend()
    },
    close() {
      if (ctx) void ctx.close()
      ctx = null
    },
  }
}

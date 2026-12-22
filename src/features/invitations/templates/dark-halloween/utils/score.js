/**
 * Música sombría original generada con Web Audio (sin archivos ni licencias):
 * cuerdas graves, piano muy espaciado, una campana y viento, con mucha reverberación.
 * Trabaja sobre cualquier BaseAudioContext para poder medirla con OfflineAudioContext.
 */

const N = {
  D2: 73.42, A2: 110, Cs3: 138.59, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220, Bb3: 233.08,
  Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, Bb4: 466.16, D5: 587.33, Eb5: 622.25,
}

/** Duración de cada parte, en segundos. */
export const PART_SECONDS = 12

/** Re menor. Cada parte: acorde de cuerdas y notas de piano [segundo, nota, volumen]. */
const PARTS = [
  { chord: ['D3', 'F3', 'A3'], piano: [[1, 'A4', 1], [4, 'F4', 0.8], [7, 'E4', 0.8], [9, 'D4', 0.9]], bell: true },
  { chord: ['D3', 'F3', 'Bb3'], piano: [[1, 'D5', 0.7], [5, 'Bb4', 0.8], [8.5, 'A4', 0.7]] },
  { chord: ['D3', 'G3', 'Bb3'], piano: [[1, 'G4', 0.9], [4, 'F4', 0.7], [6.5, 'E4', 0.8], [10, 'Eb5', 0.35]] },
  { chord: ['Cs3', 'G3', 'Bb3'], piano: [[1, 'Cs4', 1], [5, 'E4', 0.7], [8, 'Cs4', 0.6]] },
  { chord: ['D3', 'A3', 'E4'], piano: [[2, 'D4', 0.9], [2.06, 'A2', 0.8], [8, 'Eb5', 0.3]], bell: true },
  { chord: ['E3', 'G3', 'Cs4'], piano: [[1, 'Bb4', 0.7], [4.5, 'A4', 0.7], [8, 'G4', 0.6]] },
]

/** @param {BaseAudioContext} ctx @param {number} seconds */
function noiseBuffer(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1
  return buffer
}

/** Eco de sala grande y oscura. @param {BaseAudioContext} ctx */
function roomImpulse(ctx) {
  const length = Math.ceil(ctx.sampleRate * 4.5)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel)
    let smooth = 0
    for (let i = 0; i < length; i += 1) {
      smooth += ((Math.random() * 2 - 1) - smooth) * 0.22
      data[i] = smooth * (1 - i / length) ** 3.2
    }
  }
  return buffer
}

/** @param {BaseAudioContext} ctx */
export function createScore(ctx) {
  const master = ctx.createGain()
  const limiter = ctx.createDynamicsCompressor()
  const music = ctx.createGain()
  const wet = ctx.createConvolver()
  const wetGain = ctx.createGain()
  const noise = noiseBuffer(ctx, 3)
  master.gain.value = 0.9
  limiter.threshold.value = -9
  limiter.ratio.value = 8
  wet.buffer = roomImpulse(ctx)
  wetGain.gain.value = 0.9
  music.connect(master)
  music.connect(wet)
  wet.connect(wetGain).connect(master)
  master.connect(limiter).connect(ctx.destination)

  /** Cuerda: sierras desafinadas detrás de un filtro, con entrada y salida lentas. */
  function strings(freq, at, length, level) {
    const filter = ctx.createBiquadFilter()
    const env = ctx.createGain()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(380, at)
    filter.frequency.linearRampToValueAtTime(860, at + length * 0.5)
    filter.frequency.linearRampToValueAtTime(340, at + length)
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + 4)
    env.gain.setValueAtTime(level, at + length - 4.5)
    env.gain.linearRampToValueAtTime(0, at + length)
    ;[-9, 0, 7].forEach((cents) => {
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = freq
      osc.detune.value = cents
      osc.connect(filter)
      osc.start(at)
      osc.stop(at + length)
    })
    filter.connect(env).connect(music)
  }

  /** Golpe con parciales: sirve de piano apagado y de campana según las proporciones. */
  function struck(freq, at, level, length, ratios) {
    ratios.forEach((ratio, i) => {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      const decay = length / (1 + i * 0.7)
      osc.frequency.value = freq * ratio
      env.gain.setValueAtTime(0.0001, at)
      env.gain.exponentialRampToValueAtTime(level / (1 + i * 1.6), at + 0.008)
      env.gain.exponentialRampToValueAtTime(0.0001, at + decay)
      osc.connect(env).connect(music)
      osc.start(at)
      osc.stop(at + decay + 0.05)
    })
  }

  /** Ruido filtrado: viento, respiración, fósforo. */
  function air({ at, length, level, from, to = from, q = 1, type = 'bandpass', attack = 0.4 }) {
    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const env = ctx.createGain()
    source.buffer = noise
    source.loop = true
    filter.type = type
    filter.Q.value = q
    filter.frequency.setValueAtTime(from, at)
    filter.frequency.exponentialRampToValueAtTime(to, at + length)
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + length * attack)
    env.gain.linearRampToValueAtTime(0, at + length)
    source.connect(filter).connect(env).connect(music)
    source.start(at)
    source.stop(at + length)
  }

  const EFFECTS = {
    match(at) {
      air({ at, length: 0.5, level: 0.5, from: 5200, to: 1800, q: 0.7, attack: 0.08 })
      air({ at: at + 0.3, length: 2.4, level: 0.05, from: 900, to: 600, attack: 0.2 })
    },
    breath(at) {
      air({ at, length: 1.1, level: 0.5, from: 520, to: 1300, q: 2.4, attack: 0.75 })
      air({ at: at + 1.25, length: 1.5, level: 0.42, from: 1000, to: 380, q: 2.4, attack: 0.15 })
    },
    /** Único golpe fuerte de la invitación. */
    scare(at) {
      ;[184, 195, 277, 293, 415, 440].forEach((freq) => {
        const osc = ctx.createOscillator()
        const env = ctx.createGain()
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(freq * 1.05, at)
        osc.frequency.exponentialRampToValueAtTime(freq * 0.94, at + 1.3)
        env.gain.setValueAtTime(0.0001, at)
        env.gain.exponentialRampToValueAtTime(0.13, at + 0.02)
        env.gain.exponentialRampToValueAtTime(0.0001, at + 1.4)
        osc.connect(env).connect(music)
        osc.start(at)
        osc.stop(at + 1.5)
      })
      struck(58, at, 0.8, 2.6, [1, 1.5, 2.1])
    },
  }

  return {
    /** @param {keyof typeof EFFECTS} name */
    play(name) {
      EFFECTS[name]?.(ctx.currentTime + 0.02)
    },
    /** Programa una parte de la pieza en el instante `at`. */
    schedulePart(index, at) {
      const part = PARTS[index % PARTS.length]
      const length = PART_SECONDS + 4.5
      strings(N.D2, at, length, 0.075)
      strings(N.A2, at, length, 0.045)
      part.chord.forEach((note) => strings(N[note], at, length, 0.04))
      part.piano.forEach(([time, note, level]) => struck(N[note], at + time, 0.15 * level, 5, [1, 2.003, 3.01, 4.03]))
      if (part.bell) struck(N.D3, at + 0.2, 0.12, 8, [1, 2.76, 1.19, 5.4])
      air({ at, length, level: 0.05, from: 340, to: 620, q: 3, attack: 0.5 })
    },
  }
}

/**
 * Figuras hechas de puntos de luz, en un espacio de aprox. -1 a 1.
 * Cada luz tiene un papel fijo (guirnalda, ramas, esferas…) según su índice,
 * así conserva su color al pasar de una figura a otra.
 */
export const ROLES = /** @type {const} */ (['guirnalda', 'ramas', 'esferas', 'estrella', 'piso', 'polvo'])
const SHARE = [0.27, 0.37, 0.12, 0.05, 0.09, 0.1]
const TAU = Math.PI * 2
const TREE_WIDTH = 0.76

/** @param {number} count */
export function assignRoles(count) {
  const roles = new Uint8Array(count)
  let start = 0
  SHARE.forEach((share, role) => {
    const end = role === SHARE.length - 1 ? count : start + Math.round(count * share)
    roles.fill(role, start, end)
    start = end
  })
  return roles
}

const rand = (min, max) => min + Math.random() * (max - min)

function onSphere(radius) {
  const u = rand(-1, 1)
  const a = rand(0, TAU)
  const r = Math.sqrt(1 - u * u) * radius
  return [Math.cos(a) * r, u * radius, Math.sin(a) * r]
}

/** Estrella de ocho puntas; `tail` alarga la de abajo. */
function onStar(size, tail) {
  const ray = Math.floor(rand(0, 8))
  const angle = (ray / 8) * TAU + Math.PI / 2
  const length = ray % 2 ? 0.4 : ray === 4 ? tail : 1
  const u = Math.random() ** 1.5
  const side = rand(-1, 1) * (1 - u) * 0.085
  return [
    (Math.cos(angle) * u * length - Math.sin(angle) * side) * size,
    (Math.sin(angle) * u * length + Math.cos(angle) * side) * size,
    rand(-1, 1) * (1 - u) * 0.09 * size,
  ]
}

function dust() {
  return [rand(-1.9, 1.9), rand(-1.5, 1.5), rand(-1.2, 0.9)]
}

/** @param {number} count @param {(role: string, u: number) => number[]} place `u` avanza de 0 a 1 dentro del papel. */
function build(count, place) {
  const roles = assignRoles(count)
  const totals = ROLES.map((_, role) => roles.filter((r) => r === role).length)
  const seen = ROLES.map(() => 0)
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const role = roles[i]
    out.set(place(ROLES[role], seen[role] / totals[role]), i * 3)
    seen[role] += 1
  }
  return out
}

/** Radio del árbol a la altura t (0 abajo, 1 en la punta). */
const treeRadius = (t) => TREE_WIDTH * (1 - t) + 0.015

function tree(count) {
  const baubles = Array.from({ length: 44 }, (_, i) => {
    const t = 0.04 + 0.86 * (1 - Math.sqrt(1 - i / 44))
    const a = i * 2.39996
    const r = treeRadius(t) * 0.97
    return [Math.cos(a) * r, -0.95 + t * 1.8, Math.sin(a) * r]
  })
  return build(count, (role, u) => {
    if (role === 'guirnalda') {
      if (u > 0.62) {
        // Bombillos sueltos entre las ramas.
        const t = 1 - Math.sqrt(Math.random())
        const a = rand(0, TAU)
        const r = treeRadius(t) * rand(0.8, 1.04)
        return [Math.cos(a) * r, -0.95 + t * 1.85, Math.sin(a) * r]
      }
      const t = 0.97 * (1 - Math.sqrt(1 - u / 0.62))
      const a = t * TAU * 6.5
      const r = treeRadius(t) * 1.03
      const sag = Math.sin(a * 5) * 0.012 * (1 - t)
      return [Math.cos(a) * r + rand(-0.008, 0.008), -0.95 + t * 1.85 + sag, Math.sin(a) * r + rand(-0.008, 0.008)]
    }
    if (role === 'ramas') {
      const t = 1 - Math.sqrt(Math.random())
      const tier = (t * 9) % 1
      const reach = Math.sqrt(rand(0.12, 1))
      const r = treeRadius(t) * (1.06 - 0.36 * tier) * reach
      const a = Math.round(rand(0, 26)) * (TAU / 26) + t * 4 + rand(-0.07, 0.07)
      return [Math.cos(a) * r, -0.95 + t * 1.85 - reach * 0.05, Math.sin(a) * r]
    }
    if (role === 'esferas') {
      const [x, y, z] = baubles[Math.floor(u * baubles.length)]
      const [dx, dy, dz] = onSphere(0.034)
      return [x + dx, y + dy, z + dz]
    }
    if (role === 'estrella') {
      const [x, y, z] = onStar(0.21, 1)
      return [x, y + 1.02, z]
    }
    if (role === 'piso') {
      const a = rand(0, TAU)
      const r = 0.25 + 1.15 * Math.random() ** 1.3
      return [Math.cos(a) * r, -1.0 + rand(-0.01, 0.01), Math.sin(a) * r]
    }
    return dust()
  })
}

/** Copa de champaña: pie, tallo, cristal y vino. */
const bowl = (u) => 0.3 * Math.sin(Math.min(1, u) * 1.95 + 0.12) ** 0.62
export const WINE = { bottom: -0.12, top: 0.62 }

function glass(count) {
  const wall = (u) => {
    const a = rand(0, TAU)
    const r = bowl(u)
    return [Math.cos(a) * r, -0.2 + u * 1.15, Math.sin(a) * r]
  }
  return build(count, (role, u) => {
    if (role === 'guirnalda') {
      const a = rand(0, TAU)
      if (u < 0.2) return [Math.cos(a) * bowl(1), 0.95, Math.sin(a) * bowl(1)]
      if (u < 0.36) return [Math.cos(a) * bowl(0.71) * 0.97, WINE.top, Math.sin(a) * bowl(0.71) * 0.97]
      if (u < 0.54) return [Math.cos(a) * 0.34, -0.99, Math.sin(a) * 0.34]
      if (u < 0.72) return [Math.cos(a) * 0.017, rand(-0.97, -0.2), Math.sin(a) * 0.017]
      return wall(Math.random())
    }
    if (role === 'ramas') {
      if (u < 0.45) return wall(Math.random())
      const y = rand(WINE.bottom, WINE.top)
      const a = rand(0, TAU)
      const r = bowl((y + 0.2) / 1.15) * 0.93 * Math.sqrt(Math.random())
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    }
    if (role === 'esferas') {
      const a = rand(0, TAU)
      const r = 0.34 * Math.sqrt(Math.random())
      return [Math.cos(a) * r, -0.97 - r * 0.05, Math.sin(a) * r]
    }
    if (role === 'estrella') {
      const a = rand(0, TAU)
      const r = 0.2 * Math.sqrt(Math.random())
      return [Math.cos(a) * r, rand(WINE.bottom, WINE.top), Math.sin(a) * r]
    }
    if (role === 'piso') {
      const a = rand(0, TAU)
      const r = 0.36 + 0.9 * Math.random() ** 1.6
      return [Math.cos(a) * r, -1.01, Math.sin(a) * r]
    }
    return dust()
  })
}

function star(count) {
  return build(count, (role, u) => {
    if (role === 'piso') {
      const a = u * TAU
      return [Math.cos(a) * 0.62, Math.sin(a) * 0.62 + 0.18, rand(-0.02, 0.02)]
    }
    if (role === 'polvo') return dust()
    const [x, y, z] = onStar(0.92, 1.3)
    return [x, y + 0.18, z]
  })
}

function ornament(count) {
  const R = 0.7
  const Y = -0.16
  return build(count, (role, u) => {
    if (role === 'guirnalda') {
      const band = Math.floor(u * 6)
      const a = u * 6 * TAU
      const lat = [-0.62, -0.42, -0.12, 0.12, 0.42, 0.62][band] + (band === 2 || band === 3 ? Math.sin(a * 12) * 0.09 : 0)
      const r = Math.cos(lat) * R * 1.01
      return [Math.cos(a) * r, Y + Math.sin(lat) * R, Math.sin(a) * r]
    }
    if (role === 'ramas') {
      const [x, y, z] = onSphere(R)
      return [x, y + Y, z]
    }
    if (role === 'esferas') {
      const lat = rand(-0.05, 0.05)
      const a = rand(0, TAU)
      return [Math.cos(a) * R * Math.cos(lat), Y + Math.sin(lat) * R, Math.sin(a) * R * Math.cos(lat)]
    }
    if (role === 'estrella') {
      const a = rand(0, TAU)
      return u < 0.55
        ? [Math.cos(a) * 0.1, Y + R + rand(-0.01, 0.1), Math.sin(a) * 0.1]
        : [Math.cos(a) * 0.06, Y + R + 0.16 + Math.sin(a) * 0.06, 0]
    }
    if (role === 'piso') return [0, Y + R + 0.22 + u * 1.6, 0]
    return dust()
  })
}

/** Convierte un texto corto en puntos. */
function text(count, value) {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 420
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const spots = []
  if (ctx) {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    let size = 420
    do {
      ctx.font = `600 ${size}px "Bodoni Moda", Didot, serif`
      size -= 20
    } while (ctx.measureText(value).width > 600 && size > 60)
    ctx.fillText(value, 320, 225)
    const { data } = ctx.getImageData(0, 0, 640, 420)
    for (let y = 0; y < 420; y += 2) {
      for (let x = 0; x < 640; x += 2) if (data[(y * 640 + x) * 4 + 3] > 128) spots.push([(x - 320) / 330, (210 - y) / 330])
    }
  }
  return build(count, (role) => {
    if (role === 'polvo' || role === 'piso' || spots.length === 0) return dust()
    const [x, y] = spots[Math.floor(Math.random() * spots.length)]
    return [x + rand(-0.004, 0.004), y + rand(-0.004, 0.004), rand(-0.07, 0.07)]
  })
}

/** @param {string} name @param {number} count @param {string} [value] */
export function createShape(name, count, value = '') {
  if (name === 'arbol') return tree(count)
  if (name === 'copa') return glass(count)
  if (name === 'estrella') return star(count)
  if (name === 'esfera') return ornament(count)
  if (name === 'texto') return text(count, value)
  return build(count, dust)
}

/** Lugar de la luz del invitado, al frente del árbol. */
export const GUEST_SPOT = { angle: 1.15, y: -0.18, radius: treeRadius((-0.18 + 0.95) / 1.85) * 1.08 }

import { assignRoles, createShape, GUEST_SPOT, ROLES, WINE } from './shapes.js'

const DEPTH = 3.6
const BOKEH = 46

const VERTEX = `
attribute vec3 aPos; attribute vec3 aColor; attribute vec3 aLook;
uniform float uAngle, uTime, uPx, uAspect, uScale, uLight; uniform vec2 uOffset;
varying vec3 vColor; varying float vSoft;
void main(){
  float c = cos(uAngle), s = sin(uAngle);
  vec3 p = vec3(aPos.x*c + aPos.z*s, aPos.y, aPos.z*c - aPos.x*s);
  float tc = 0.988, ts = 0.155;
  p = vec3(p.x, p.y*tc - p.z*ts, p.z*tc + p.y*ts);
  float near = ${DEPTH.toFixed(1)} / (${DEPTH.toFixed(1)} - p.z);
  gl_Position = vec4(p.x*uScale*near/uAspect + uOffset.x, p.y*uScale*near + uOffset.y, 0.0, 1.0);
  gl_PointSize = max(1.5, aLook.x*uPx*near);
  float twinkle = 0.72 + 0.28*sin(uTime*(0.8 + aLook.y*2.6) + aLook.y*40.0);
  vColor = aColor * twinkle * uLight * mix(0.45, 1.15, smoothstep(0.75, 1.3, near));
  vSoft = aLook.z;
}`

const FRAGMENT = `
precision mediump float;
varying vec3 vColor; varying float vSoft;
void main(){
  float r = length(gl_PointCoord - 0.5)*2.0;
  if (r > 1.0) discard;
  float spark = exp(-r*r*26.0) + 0.34*exp(-r*r*5.0)*(1.0 - r);
  float disc = 0.05*smoothstep(1.0, 0.9, r)*(0.7 + 0.5*r);
  gl_FragColor = vec4(vColor*mix(spark, disc, vSoft), 0.0);
}`

const GOLD = [1, 0.68, 0.27]
const COLORS = {
  guirnalda: [1.25, 0.9, 0.46],
  ramas: [0.3, 0.56, 0.3],
  esferas: [1.05, 0.13, 0.15],
  estrella: [1.35, 1.15, 0.82],
  piso: [0.62, 0.4, 0.16],
  polvo: [0.62, 0.42, 0.2],
}
const SIZES = { guirnalda: 15, ramas: 10, esferas: 10, estrella: 17, piso: 7, polvo: 8 }
/** Fuera del árbol, las luces de ramas y esferas pasan a dorado. */
const GOLDEN = [0.8, 0.53, 0.2]

/** Figuras planas: se mecen en lugar de girar para que se lean. */
const SWAYING = new Set(['texto', 'estrella'])

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

/**
 * Miles de luces en 3D que se reacomodan de una figura a otra.
 * Devuelve null si el navegador no tiene WebGL; la invitación funciona igual sin ellas.
 * @param {HTMLCanvasElement} canvas
 */
export function createLightScene(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true })
  if (!gl) return null

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const count = window.innerWidth < 768 ? 7500 : 11000
  const total = count + BOKEH + 1
  const guest = total - 1
  const roles = assignRoles(count)
  const pos = new Float32Array(total * 3)
  const color = new Float32Array(total * 3)
  const look = new Float32Array(total * 3)
  const speed = new Float32Array(total)
  const cloud = createShape('polvo', total)
  const cache = new Map([['arbol', createShape('arbol', count)]])
  const rank = new Float32Array(count)
  pos.set(cloud)

  for (let i = 0; i < total; i += 1) {
    speed[i] = 1.5 + Math.random() * 2.4
    look[i * 3 + 1] = Math.random()
    if (i < count) {
      const role = ROLES[roles[i]]
      const shade = 0.7 + Math.random() * 0.5
      color.set(COLORS[role].map((c) => c * shade), i * 3)
      look[i * 3] = SIZES[role] * (0.7 + Math.random() * 0.7)
      // El árbol se enciende de abajo hacia arriba.
      rank[i] = role === 'polvo' ? 2 : Math.min(1, Math.max(0, (cache.get('arbol')[i * 3 + 1] + 1) / 2.15)) * 0.94 + Math.random() * 0.06
    } else {
      color.set(i % 5 === 0 ? [0.9, 0.2, 0.16] : GOLD, i * 3)
      look[i * 3] = 50 + Math.random() * 110
      look[i * 3 + 2] = 1
    }
  }
  color.set([1.6, 1.5, 1.35], guest * 3)
  look.set([0, 0.2, 0], guest * 3)

  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)

  function attribute(name, data, usage) {
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, usage)
    const place = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(place)
    gl.vertexAttribPointer(place, 3, gl.FLOAT, false, 0, 0)
    return buffer
  }
  const colorBuffer = attribute('aColor', color, gl.DYNAMIC_DRAW)
  const lookBuffer = attribute('aLook', look, gl.DYNAMIC_DRAW)
  const posBuffer = attribute('aPos', pos, gl.DYNAMIC_DRAW)
  const uniform = Object.fromEntries(
    ['uAngle', 'uTime', 'uPx', 'uAspect', 'uScale', 'uLight', 'uOffset'].map((name) => [name, gl.getUniformLocation(program, name)]),
  )

  const view = { x: 0, y: 0, scale: 0.5, light: 1 }
  const aim = { x: 0, y: 0, scale: 0.5, light: 1 }
  let shape = 'arbol'
  let targets = cache.get('arbol')
  let gather = 0
  let greens = 1
  let reds = 1
  let angle = 0
  let spin = 0
  let flash = 0
  let time = 0
  let last = performance.now()
  let frame = 0
  let guestLit = false
  /** @type {HTMLElement | null} */
  let label = null

  function paintLights() {
    for (let i = 0; i < count; i += 1) {
      const role = ROLES[roles[i]]
      if (role !== 'ramas' && role !== 'esferas') continue
      const keep = role === 'ramas' ? greens : reds
      const shade = 0.7 + look[i * 3 + 1] * 0.5
      for (let c = 0; c < 3; c += 1) color[i * 3 + c] = (COLORS[role][c] * keep + GOLDEN[c] * (1 - keep)) * shade
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, color)
  }

  function move(dt) {
    const rises = shape === 'copa' && !calm
    for (let i = 0; i < total; i += 1) {
      const k = i * 3
      const loose = i >= count || rank[i] > gather * 1.02
      const source = loose ? cloud : targets
      let tx = source[k]
      let ty = source[k + 1]
      const tz = source[k + 2]
      if (loose) {
        if (i === guest) continue
        tx += Math.sin(time * 0.17 + i) * 0.12
        ty += Math.sin(time * 0.13 + i * 1.7) * 0.12
      } else if (rises && ROLES[roles[i]] === 'estrella') {
        // Burbujas: suben y vuelven a empezar en el fondo de la copa.
        const span = WINE.top - WINE.bottom
        ty = WINE.bottom + ((ty - WINE.bottom + time * (0.09 + look[k + 1] * 0.13)) % span)
        if (pos[k + 1] - ty > span * 0.5 && Math.abs(pos[k] - tx) < 0.1) pos[k + 1] = ty
      }
      const dx = tx - pos[k]
      const dy = ty - pos[k + 1]
      const dz = tz - pos[k + 2]
      const ease = calm ? 1 : 1 - Math.exp(-speed[i] * dt)
      pos[k] += dx * ease
      pos[k + 1] += dy * ease
      pos[k + 2] += dz * ease
      if (loose || calm) continue
      // Mientras viajan, las luces giran alrededor del eje.
      const swirl = Math.min(1, Math.abs(dx) + Math.abs(dy) + Math.abs(dz)) * 1.9 * dt
      const x = pos[k]
      pos[k] -= pos[k + 2] * swirl
      pos[k + 2] += x * swirl
    }
  }

  function moveGuest(dt) {
    if (!guestLit) return
    const k = guest * 3
    // Va siempre al frente: se descuenta el giro del árbol.
    const a = GUEST_SPOT.angle + angle
    const goal = [Math.cos(a) * GUEST_SPOT.radius, GUEST_SPOT.y, Math.sin(a) * GUEST_SPOT.radius]
    const ease = calm ? 1 : 1 - Math.exp(-1.7 * dt)
    for (let c = 0; c < 3; c += 1) pos[k + c] += (goal[c] - pos[k + c]) * ease
    look[k] = 74 + Math.sin(time * 2.4) * 8
    gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, k * 4, look.subarray(k, k + 3))
    if (!label) return
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const x = pos[k] * c + pos[k + 2] * s
    const z = pos[k + 2] * c - pos[k] * s
    const near = DEPTH / (DEPTH - (z * 0.988 + pos[k + 1] * 0.155))
    const px = ((x * view.scale * near * canvas.clientHeight) / canvas.clientWidth + view.x + 1) / 2
    const py = (1 - ((pos[k + 1] * 0.988 - z * 0.155) * view.scale * near + view.y)) / 2
    label.style.transform = `translate(${(px * canvas.clientWidth).toFixed(1)}px, ${(py * canvas.clientHeight).toFixed(1)}px)`
    label.style.opacity = shape === 'arbol' && Math.abs(pos[k + 1] - goal[1]) < 0.12 ? '1' : '0'
  }

  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    const ratio = Math.min(1.75, window.devicePixelRatio || 1)
    const width = Math.round(canvas.clientWidth * ratio)
    const height = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    }

    const glide = calm ? 1 : 1 - Math.exp(-2.6 * dt)
    Object.keys(view).forEach((key) => {
      view[key] += (aim[key] - view[key]) * glide
    })
    if (SWAYING.has(shape)) {
      angle = Math.atan2(Math.sin(angle), Math.cos(angle))
      angle += ((calm ? 0 : Math.sin(time * 0.6) * 0.32) + spin * 0.2 - angle) * glide
    } else if (!calm) {
      angle += (0.2 + (1 - gather) * 0.25) * dt
    }
    angle += spin * dt
    spin *= Math.exp(-2.2 * dt)
    flash *= Math.exp(-1.5 * dt)

    const green = shape === 'arbol' ? 1 : 0
    const red = shape === 'arbol' || shape === 'esfera' ? 1 : 0
    if (Math.abs(greens - green) > 0.01 || Math.abs(reds - red) > 0.01) {
      greens += (green - greens) * glide
      reds += (red - reds) * glide
      paintLights()
    }

    move(dt)
    moveGuest(dt)
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uniform.uAngle, angle)
    gl.uniform1f(uniform.uTime, calm ? 0 : time)
    gl.uniform1f(uniform.uPx, height / 820)
    gl.uniform1f(uniform.uAspect, width / height)
    gl.uniform1f(uniform.uScale, view.scale)
    gl.uniform1f(uniform.uLight, view.light * (1 + flash))
    gl.uniform2f(uniform.uOffset, view.x, view.y)
    gl.drawArrays(gl.POINTS, 0, total)
    frame = window.requestAnimationFrame(draw)
  }
  frame = window.requestAnimationFrame(draw)

  return {
    /** Parte del árbol ya encendida, de 0 a 1. */
    setGather(value) {
      gather = value
    },
    /** @param {string} name @param {string} [value] texto a dibujar cuando la figura es `texto` */
    setShape(name, value = '') {
      const key = name === 'texto' ? `texto:${value}` : name
      if (!cache.has(key)) cache.set(key, createShape(name, count, value))
      shape = name
      targets = cache.get(key)
    },
    /** @param {Partial<typeof aim>} next */
    frameTo(next) {
      Object.assign(aim, next)
    },
    push(amount) {
      spin += amount
    },
    flare(amount = 1.6) {
      flash = amount
    },
    /** Sube la luz del invitado desde abajo hasta su lugar en el árbol. */
    lightGuest(element) {
      label = element
      if (!guestLit) pos.set([0, -2.2, 0.8], guest * 3)
      guestLit = true
    },
    destroy() {
      window.cancelAnimationFrame(frame)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

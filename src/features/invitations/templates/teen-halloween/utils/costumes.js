const CHARACTERS = ['Vampiro', 'Bruja', 'Momia', 'Fantasma', 'Esqueleto', 'Zombi', 'Hombre lobo', 'Frankenstein', 'Calabaza', 'Catrina', 'Gato negro', 'Espantapájaros']

const TWISTS = [
  'en pijama',
  'que le teme a la oscuridad',
  'de oficina un lunes',
  'en plenas vacaciones',
  'que solo vino por la comida',
  'en noche de karaoke',
  'de los años 80',
  'que se quedó sin wifi',
  'en alfombra roja',
  'que llegó tarde al susto',
]

/** @param {string} [previous] evita repetir el último resultado */
export function brewCostume(previous = '') {
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  let next = previous
  while (next === previous) next = `${pick(CHARACTERS)} ${pick(TWISTS)}`
  return next
}

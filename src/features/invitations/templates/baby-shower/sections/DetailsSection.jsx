import { motion } from 'framer-motion'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { GiftBox } from '../components/Illustrations.jsx'
import { parsePalette } from '../utils/babyContent.js'

/** Regalos, paleta de colores y nota para familias. */
export function DetailsSection() {
  const project = useInvitationProject()
  const palette = parsePalette(project.dressCode?.detalle)
  const regalos = project.regalos?.texto
  const estilo = project.dressCode?.estilo
  if (!regalos && !estilo && palette.length === 0 && !project.noNinos) return null

  return (
    <section className="bb-section bb-details">
      {regalos ? (
        <div className="bb-gifts">
          <motion.div initial="closed" whileInView="open" viewport={{ once: true, amount: 0.6 }}>
            <motion.div
              className="bb-gift-wrap"
              variants={{ closed: { '--open': 0 }, open: { '--open': 1 } }}
              transition={{ type: 'spring', stiffness: 120, damping: 9, delay: 0.25 }}
            >
              <GiftBox />
            </motion.div>
          </motion.div>
          <Reveal>
            <h2 className="bb-title">Regalos</h2>
            <p className="bb-lead bb-prewrap">{regalos}</p>
          </Reveal>
        </div>
      ) : null}

      {estilo || palette.length > 0 ? (
        <Reveal className="bb-palette">
          <h2 className="bb-title bb-title--sm">Qué ponerse</h2>
          {estilo ? <p className="bb-lead">{estilo}</p> : null}
          {palette.length > 0 ? (
            <ul>
              {palette.map((color) => (
                <li key={color.name}>
                  {color.hex ? <span style={{ background: color.hex }} aria-hidden="true" /> : null}
                  {color.name}
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      ) : null}

      {project.noNinos ? (
        <Reveal>
          <p className="bb-note">{project.noNinos}</p>
        </Reveal>
      ) : null}
    </section>
  )
}

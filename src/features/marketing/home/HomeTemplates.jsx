import { Link } from 'react-router-dom'
import { TEMPLATES } from '../data/siteContent.js'
import { publicUrl } from '../../invitations/core/utils/publicUrl.js'
import { ArrowIcon, Reveal, SplitText } from './HomeMotion.jsx'
import { TemplateKeepsake } from './TemplateKeepsake.jsx'

/** Captura real de la demo de cada plantilla (390 × 844). */
const TEMPLATE_SCREENS = {
  boda: publicUrl('/home/plantilla-boda.webp'),
  xv: publicUrl('/home/plantilla-xv.webp'),
  despedida: publicUrl('/home/plantilla-despedida.webp'),
  baby: publicUrl('/home/plantilla-baby.webp'),
  'teen-halloween': publicUrl('/home/plantilla-teen-halloween.webp'),
  'dark-halloween': publicUrl('/home/plantilla-dark-halloween.webp'),
  navidad: publicUrl('/home/plantilla-navidad.webp'),
}

export function HomeTemplates() {
  return (
    <section id="plantillas" className="sm-section">
      <div className="sm-container">
        <div className="sm-section-head sm-section-head--split">
          <div>
            <Reveal>
              <p className="sm-eyebrow">
                <span className="sm-dot" /> Estilos
              </p>
            </Reveal>
            <h2 className="sm-display sm-h2">
              <SplitText text="Plantillas para *cada* celebración." inView />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="sm-lead sm-lead--narrow">
              Sobre animado, cuenta regresiva, galería, mapa y confirmación. Elige una base y la
              vestimos con tus colores, fotos y música.
            </p>
          </Reveal>
        </div>

        <div className="sm-showcase">
          {TEMPLATES.map((template, index) => {
            const content = (
              <>
                <div className="sm-showcase-stage">
                  <TemplateKeepsake templateId={template.id} />
                  <div className="sm-showcase-phone">
                    <img
                      src={TEMPLATE_SCREENS[template.id]}
                      alt={`Invitación de ${template.name} en un teléfono`}
                      width="390"
                      height="844"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  {template.available ? null : <span className="sm-showcase-soon">Próximamente</span>}
                </div>
                <h3 className="sm-display sm-showcase-name">{template.name}</h3>
                <p className="sm-showcase-text">{template.description}</p>
                {template.available ? (
                  <span className="sm-showcase-link" aria-hidden>
                    Ver demo <ArrowIcon />
                  </span>
                ) : null}
              </>
            )

            return (
              <Reveal key={template.id} delay={index * 0.1}>
                {template.available && template.demoPath ? (
                  <Link to={template.demoPath} className="sm-showcase-card" aria-label={`Ver demo de ${template.name}`}>
                    {content}
                  </Link>
                ) : (
                  <div className="sm-showcase-card">{content}</div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

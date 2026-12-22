import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { getBabyPhotos } from '../utils/babyContent.js'

export function GallerySection() {
  const project = useInvitationProject()
  const { galeria } = getBabyPhotos(project.fotos)
  if (galeria.length === 0) return null

  return (
    <section className="bb-section bb-gallery">
      <Reveal>
        <h2 className="bb-title">Momentos tiernos</h2>
      </Reveal>
      <div className="bb-polaroids">
        {galeria.map((src, index) => (
          <Reveal key={src} delay={(index % 2) * 0.12} className="bb-polaroid">
            <img src={src} alt={`Foto ${index + 1} de ${project.novio}`} loading="lazy" decoding="async" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

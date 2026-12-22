import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'

/** Fotos opcionales, p. ej. de la fiesta anterior. */
export function GallerySection() {
  const project = useInvitationProject()
  const photos = [project.fotos?.hero, ...(project.fotos?.galeria ?? [])].filter(Boolean)
  if (photos.length === 0) return null

  return (
    <section className="hw-section hw-gallery">
      <Reveal>
        <h2 className="hw-title">Vistos por última vez</h2>
      </Reveal>
      <div className="hw-photos">
        {photos.map((src, index) => (
          <Reveal key={src} delay={(index % 3) * 0.1} className="hw-photo">
            <img src={src} alt={`Foto ${index + 1} de la fiesta`} loading="lazy" decoding="async" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

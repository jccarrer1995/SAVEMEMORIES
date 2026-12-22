import { serverTimestamp } from 'firebase/firestore'
import {
  fetchProjectRecord,
  listProjectRecords,
  persistProjectRecord,
} from '../../../lib/firebase/projectStore.js'
import { asText } from '../../../shared/utils/asText.js'
import { createDefaultBabyShowerContent } from '../data/defaultBabyShowerContent.js'
import { createDefaultBodaContent } from '../data/defaultBodaContent.js'
import { createDefaultDarkHalloweenContent } from '../data/defaultDarkHalloweenContent.js'
import { createDefaultNavidadContent } from '../data/defaultNavidadContent.js'
import { createDefaultDespedidaContent } from '../data/defaultDespedidaContent.js'
import { createDefaultHalloweenContent } from '../data/defaultHalloweenContent.js'
import { createDefaultXvContent } from '../data/defaultXvContent.js'
import { getTemplateFormFeatures } from '../data/templateOptions.js'
import { cronogramaToText, textToCronograma } from '../utils/cronogramaText.js'
import { applyLegacyDespedidaContent } from '../../invitations/templates/despedida/utils/legacyContent.js'
import { joinFechaIso, splitFechaIso } from '../utils/eventDateTime.js'

/**
 * @param {import('../types/projectRecord.js').ProjectFormValues} values
 */
function buildContentFromForm(values) {
  return {
    novio: values.novio.trim(),
    novia: values.novia.trim(),
    iniciales: values.iniciales.trim(),
    fechaLabel: values.fechaLabel.trim(),
    fechaIso: joinFechaIso(values.fechaEvento, values.horaEvento),
    cita: values.cita.trim(),
    padres: {
      novio: values.padresNovio.split('\n').map((line) => line.trim()).filter(Boolean),
      novia: values.padresNovia.split('\n').map((line) => line.trim()).filter(Boolean),
    },
    recepcion: {
      titulo: values.recepcionTitulo.trim(),
      hora: values.recepcionHora.trim(),
      lugar: values.recepcionLugar.trim(),
      direccion: values.recepcionDireccion.trim(),
      mapsUrl: values.recepcionMapsUrl.trim(),
    },
    ...(getTemplateFormFeatures(values.templateId).showCeremonia
      ? {
          ceremonia: {
            titulo: (values.ceremoniaTitulo ?? '').trim(),
            hora: (values.ceremoniaHora ?? '').trim(),
            lugar: (values.ceremoniaLugar ?? '').trim(),
            direccion: (values.ceremoniaDireccion ?? '').trim(),
            mapsUrl: (values.ceremoniaMapsUrl ?? '').trim(),
          },
        }
      : {}),
    cronograma: getTemplateFormFeatures(values.templateId).editableCronograma
      ? textToCronograma(values.cronogramaTexto ?? '')
      : getDefaultContentForTemplate(values.templateId).cronograma,
    regalos: { texto: values.regalosTexto.trim() },
    dressCode: {
      estilo: values.dressCodeEstilo.trim(),
      detalle: values.dressCodeDetalle.trim(),
      mujeres: values.dressCodeMujeres?.trim() ?? '',
      mujeresEvitar: values.dressCodeMujeresEvitar?.trim() ?? '',
      hombres: values.dressCodeHombres?.trim() ?? '',
      hombresEvitar: values.dressCodeHombresEvitar?.trim() ?? '',
    },
    noNinos: values.noNinos.trim(),
    invitadosPorDefecto: {
      nombre: values.invitadoDefault.trim(),
      cupos: values.cuposDefault,
    },
    fotos: {
      hero: values.fotoHero.trim(),
      galeria: values.fotosGaleria.split('\n').map((line) => line.trim()).filter(Boolean),
    },
    musicaSrc: values.musicaSrc.trim(),
  }
}

/**
 * @param {import('../types/projectRecord.js').ProjectRecord} project
 * @returns {import('../types/projectRecord.js').ProjectFormValues}
 */
export function projectToFormValues(project) {
  const content =
    project.templateId === 'despedida' ? applyLegacyDespedidaContent(project.content) : project.content
  const padres = /** @type {{ novio?: string[], novia?: string[] }} */ (content.padres ?? {})
  const recepcion = /** @type {Record<string, string>} */ (content.recepcion ?? {})
  const ceremonia = /** @type {Record<string, string>} */ (content.ceremonia ?? {})
  const regalos = /** @type {{ texto?: string }} */ (content.regalos ?? {})
  const dressCode = /** @type {{ estilo?: string, detalle?: string, mujeres?: string, mujeresEvitar?: string, hombres?: string, hombresEvitar?: string }} */ (
    content.dressCode ?? {}
  )
  const invitados = /** @type {{ nombre?: string, cupos?: number }} */ (content.invitadosPorDefecto ?? {})
  const fotos = /** @type {{ hero?: string, galeria?: string[] }} */ (content.fotos ?? {})
  const { fechaEvento, horaEvento } = splitFechaIso(asText(content.fechaIso))

  return {
    slug: project.slug,
    templateId: project.templateId,
    status: project.status,
    title: project.title,
    ownerId: project.ownerId,
    linkLimit: project.linkLimit,
    novio: asText(content.novio),
    novia: asText(content.novia),
    iniciales: asText(content.iniciales),
    fechaLabel: asText(content.fechaLabel),
    fechaEvento,
    horaEvento,
    cita: asText(content.cita),
    padresNovio: (padres.novio ?? []).join('\n'),
    padresNovia: (padres.novia ?? []).join('\n'),
    recepcionTitulo: recepcion.titulo ?? '',
    recepcionHora: recepcion.hora ?? '',
    recepcionLugar: recepcion.lugar ?? '',
    recepcionDireccion: recepcion.direccion ?? '',
    recepcionMapsUrl: recepcion.mapsUrl ?? '',
    ceremoniaTitulo: ceremonia.titulo ?? '',
    ceremoniaHora: ceremonia.hora ?? '',
    ceremoniaLugar: ceremonia.lugar ?? '',
    ceremoniaDireccion: ceremonia.direccion ?? '',
    ceremoniaMapsUrl: ceremonia.mapsUrl ?? '',
    regalosTexto: regalos.texto ?? '',
    cronogramaTexto: cronogramaToText(content.cronograma),
    dressCodeEstilo: dressCode.estilo ?? '',
    dressCodeDetalle: dressCode.detalle ?? '',
    dressCodeMujeres: dressCode.mujeres ?? '',
    dressCodeMujeresEvitar: dressCode.mujeresEvitar ?? '',
    dressCodeHombres: dressCode.hombres ?? '',
    dressCodeHombresEvitar: dressCode.hombresEvitar ?? '',
    noNinos: asText(content.noNinos),
    invitadoDefault: invitados.nombre ?? '',
    cuposDefault: Number(invitados.cupos ?? 1),
    fotoHero: fotos.hero ?? '',
    fotosGaleria: (fotos.galeria ?? []).join('\n'),
    musicaSrc: asText(content.musicaSrc),
  }
}

/** @param {string} templateId */
function getDefaultContentForTemplate(templateId) {
  if (templateId === 'babyshower') return createDefaultBabyShowerContent()
  if (templateId === 'despedida') return createDefaultDespedidaContent()
  if (templateId === 'navidad') return createDefaultNavidadContent()
  if (templateId === 'dark-halloween') return createDefaultDarkHalloweenContent()
  if (templateId === 'teen-halloween') return createDefaultHalloweenContent()
  if (templateId === 'xv') return createDefaultXvContent()
  return createDefaultBodaContent()
}

/** @returns {import('../types/projectRecord.js').ProjectFormValues} */
export function createEmptyProjectForm(templateId = 'boda') {
  const content = getDefaultContentForTemplate(templateId)
  return projectToFormValues({
    id: '',
    slug: '',
    templateId,
    status: 'draft',
    title: '',
    ownerId: '',
    linkLimit: 20,
    content,
  })
}

export async function listProjects() {
  return listProjectRecords()
}

export async function getProjectById(projectId) {
  return fetchProjectRecord(projectId)
}

/**
 * @param {import('../types/projectRecord.js').ProjectFormValues} values
 * @param {boolean} isNew
 */
export async function saveProject(values, isNew) {
  const slug = values.slug.trim()
  if (!slug) throw new Error('El identificador (slug) es obligatorio.')

  const payload = {
    slug,
    templateId: values.templateId,
    status: values.status,
    title: values.title.trim(),
    ownerId: values.ownerId.trim(),
    linkLimit: Number(values.linkLimit) || 0,
    content: buildContentFromForm(values),
    updatedAt: serverTimestamp(),
  }

  return persistProjectRecord(slug, payload, isNew)
}

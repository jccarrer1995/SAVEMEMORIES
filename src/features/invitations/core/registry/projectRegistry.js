import { demoBabyShowerProject } from '../../templates/baby-shower/config/demoBabyShower.js'
import { demoBodaProject } from '../../templates/boda/config/demoBoda.js'
import { demoDarkHalloweenProject } from '../../templates/dark-halloween/config/demoDarkHalloween.js'
import { demoNavidadProject } from '../../templates/navidad/config/demoNavidad.js'
import { demoDespedidaProject } from '../../templates/despedida/config/demoDespedida.js'
import { demoHalloweenProject } from '../../templates/teen-halloween/config/demoHalloween.js'
import { demoXvProject } from '../../templates/xv/config/demoXv.js'

/** @type {Record<string, import('../types/invitationProject.js').RegisteredProject>} */
const PROJECTS = {
  [demoBodaProject.id]: {
    templateId: demoBodaProject.templateId,
    config: demoBodaProject,
  },
  [demoBabyShowerProject.id]: {
    templateId: demoBabyShowerProject.templateId,
    config: demoBabyShowerProject,
  },
  [demoDespedidaProject.id]: {
    templateId: demoDespedidaProject.templateId,
    config: demoDespedidaProject,
  },
  [demoXvProject.id]: {
    templateId: demoXvProject.templateId,
    config: demoXvProject,
  },
  [demoHalloweenProject.id]: {
    templateId: demoHalloweenProject.templateId,
    config: demoHalloweenProject,
  },
  [demoNavidadProject.id]: {
    templateId: demoNavidadProject.templateId,
    config: demoNavidadProject,
  },
  [demoDarkHalloweenProject.id]: {
    templateId: demoDarkHalloweenProject.templateId,
    config: demoDarkHalloweenProject,
  },
}

/**
 * @param {string} projectId
 * @returns {import('../types/invitationProject.js').RegisteredProject | null}
 */
export function getProjectById(projectId) {
  return PROJECTS[projectId] ?? null
}

export function listProjectIds() {
  return Object.keys(PROJECTS)
}

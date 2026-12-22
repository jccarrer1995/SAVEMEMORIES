import {
  buildHalloweenProjectConfig,
  createDefaultHalloweenContent,
} from '../../../../admin/data/defaultHalloweenContent.js'

export const demoHalloweenProject = buildHalloweenProjectConfig(
  'demo-teen-halloween',
  'La noche sin fin · Fiesta de Halloween',
  createDefaultHalloweenContent(),
)

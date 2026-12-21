import {
  buildDespedidaProjectConfig,
  createDefaultDespedidaContent,
} from '../../../../admin/data/defaultDespedidaContent.js'

/** Demo pública del home: datos ficticios, misma música que las despedidas reales. */
export const demoDespedidaProject = buildDespedidaProjectConfig(
  'demo-despedida',
  'Despedida de soltera · Valentina',
  {
    ...createDefaultDespedidaContent(),
    musicaSrc: '/despedida/Beyonce-Crazy-In-Love.mp3',
  },
)

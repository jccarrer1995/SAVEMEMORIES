/** @typedef {{ id: string, label: string, available: boolean }} TemplateOption */

/** @type {TemplateOption[]} */
export const TEMPLATE_OPTIONS = [
  { id: 'boda', label: 'Boda', available: true },
  { id: 'xv', label: 'Quinceañera Elegante', available: true },
  { id: 'babyshower', label: 'Baby shower', available: true },
  { id: 'despedida', label: 'Despedida de soltera Juvenil', available: true },
  { id: 'teen-halloween', label: 'Teen halloween', available: true },
  { id: 'dark-halloween', label: 'Dark halloween (adultos)', available: true },
  { id: 'navidad', label: 'Navidad (adultos)', available: true },
]

/**
 * Qué bloques del formulario usa cada plantilla.
 * @param {string} templateId
 */
export function getTemplateFormFeatures(templateId) {
  const base = {
    singlePerson: false,
    showPadres: true,
    showDressCode: true,
    showPaleta: false,
    paletaEstiloPlaceholder: 'Tonos pasteles',
    paletaDetalleLabel: 'Colores sugeridos (separados por coma)',
    paletaDetallePlaceholder: 'Rosa, menta, lavanda',
    musicaLabel: 'Música (URL)',
    showNinos: true,
    showCeremonia: false,
    regalosLabel: 'Regalos',
    editableCronograma: false,
    padresNovioLabel: 'Padres del novio (una línea por persona)',
    padresNoviaLabel: 'Padres de la novia (una línea por persona)',
    cronogramaLabel: 'Plan de la noche (una línea por momento: hora - actividad)',
    cronogramaPlaceholder: '18:00 - Llegada y brindis\n19:00 - Juegos y retos\n20:00 - Cena',
  }

  if (templateId === 'despedida') {
    return {
      ...base,
      singlePerson: true,
      showPadres: false,
      showDressCode: false,
      showNinos: false,
      regalosLabel: 'Traer (una cosa por línea: snacks, bebidas…)',
      editableCronograma: true,
    }
  }

  if (templateId === 'babyshower') {
    return {
      ...base,
      showDressCode: false,
      showPaleta: true,
      editableCronograma: true,
      regalosLabel: 'Regalos (p. ej. pañales, sobres)',
      padresNovioLabel: 'Familia materna (una línea por persona)',
      padresNoviaLabel: 'Familia paterna (una línea por persona)',
      cronogramaLabel: 'Plan del día (una línea por momento: hora - actividad)',
      cronogramaPlaceholder: '15:00 - Bienvenida\n16:00 - Juegos\n17:00 - Regalos',
    }
  }

  if (templateId === 'navidad') {
    return {
      ...base,
      showPadres: false,
      showDressCode: false,
      showPaleta: true,
      showNinos: false,
      editableCronograma: true,
      paletaEstiloPlaceholder: 'De gala',
      paletaDetalleLabel: 'Detalle de vestimenta',
      paletaDetallePlaceholder: 'Negro, verde profundo o un toque de dorado',
      musicaLabel: 'Música (URL). Vacía: suena el piano incluido',
      regalosLabel: 'Intercambio y detalles (uno por línea)',
      cronogramaPlaceholder: '20:00 - Bienvenida\n21:00 - Cena\n00:00 - Brindis',
    }
  }

  if (templateId === 'dark-halloween') {
    return {
      ...base,
      showPadres: false,
      showDressCode: false,
      showPaleta: true,
      showNinos: false,
      editableCronograma: true,
      paletaEstiloPlaceholder: 'Negro riguroso',
      paletaDetalleLabel: 'Detalle de vestimenta (máscara, tema…)',
      paletaDetallePlaceholder: 'Con máscara hasta la medianoche',
      musicaLabel: 'Música (URL). Vacía: suena la música sombría incluida',
      regalosLabel: 'Condiciones para entrar (una por línea)',
      cronogramaPlaceholder: '21:00 - Recepción\n22:00 - Cena\n00:00 - Se abre la última puerta',
    }
  }

  if (templateId === 'teen-halloween') {
    return {
      ...base,
      showPadres: false,
      showDressCode: false,
      showPaleta: true,
      showNinos: false,
      editableCronograma: true,
      paletaEstiloPlaceholder: 'Disfraz obligatorio',
      paletaDetalleLabel: 'Detalle del disfraz (premio, tema…)',
      paletaDetallePlaceholder: 'Hay premio para el mejor disfraz',
      musicaLabel: 'Música (URL). Vacía: suena la de la plantilla',
      regalosLabel: 'Reglas de la fiesta (una por línea)',
      cronogramaPlaceholder: '20:00 - Se abren las puertas\n21:00 - Desfile de disfraces\n23:00 - Baile',
    }
  }

  if (templateId === 'xv') {
    return {
      ...base,
      singlePerson: true,
      showNinos: false,
      showCeremonia: true,
      editableCronograma: true,
      regalosLabel: 'Regalos (p. ej. lluvia de sobres)',
      padresNovioLabel: 'Padres de la quinceañera (una línea por persona)',
      padresNoviaLabel: 'Padrinos (una línea por persona)',
      cronogramaLabel: 'Programa (una línea por momento: hora - actividad)',
      cronogramaPlaceholder: '17:00 - Misa de acción de gracias\n19:30 - Recepción\n20:30 - Entrada y vals',
    }
  }

  return base
}

/** @param {string} templateId */
export function getTemplateLabel(templateId) {
  return TEMPLATE_OPTIONS.find((item) => item.id === templateId)?.label ?? templateId
}

/** @param {string} templateId */
export function getProjectFieldLabels(templateId) {
  if (templateId === 'babyshower') {
    return {
      novio: 'Bebé',
      novia: 'Mamita',
      coupleSection: 'Bebé y mamita',
    }
  }

  if (templateId === 'despedida') {
    return {
      novio: '',
      novia: 'Nombre de la novia',
      coupleSection: 'Persona',
    }
  }

  if (templateId === 'navidad') {
    return {
      novio: 'Nombre de la celebración',
      novia: 'Quién invita',
      coupleSection: 'Celebración y fecha',
    }
  }

  if (templateId === 'teen-halloween' || templateId === 'dark-halloween') {
    return {
      novio: 'Nombre de la fiesta',
      novia: 'Quién invita',
      coupleSection: 'Fiesta y fecha',
    }
  }

  if (templateId === 'xv') {
    return {
      novio: '',
      novia: 'Nombre de la quinceañera',
      coupleSection: 'Quinceañera y fecha',
    }
  }

  return {
    novio: 'Novio',
    novia: 'Novia',
    coupleSection: 'Pareja y fecha',
  }
}

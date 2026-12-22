/** @type {readonly string[]} */
export const SUPPORTED_TEMPLATE_IDS = ['boda', 'babyshower', 'despedida', 'xv', 'teen-halloween', 'dark-halloween', 'navidad']

/** @param {string} templateId */
export function isSupportedTemplateId(templateId) {
  return SUPPORTED_TEMPLATE_IDS.includes(templateId)
}

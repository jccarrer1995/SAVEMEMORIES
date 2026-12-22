import { Link } from 'react-router-dom'
import '../../marketing/styles/marketing.css'
import { LEGACY_BODA_PROJECT_ID } from '../../../app/router/routes.js'
import { InvitationLoadingScreen } from '../components/InvitationLoadingScreen.jsx'
import { useGuestLinkValidation } from '../core/hooks/useGuestLinkValidation.js'
import { useProjectLoader } from '../core/hooks/useProjectLoader.js'
import { getDefaultGuestInvite } from '../core/utils/guestInvite.js'
import { BabyShowerInvitationView } from '../templates/baby-shower/pages/BabyShowerInvitationView.jsx'
import { BodaInvitationView } from '../templates/boda/pages/BodaInvitationView.jsx'
import { BodaResponsesView } from '../templates/boda/pages/BodaResponsesView.jsx'
import { DarkHalloweenInvitationView } from '../templates/dark-halloween/pages/DarkHalloweenInvitationView.jsx'
import { NavidadInvitationView } from '../templates/navidad/pages/NavidadInvitationView.jsx'
import { DespedidaInvitationView } from '../templates/despedida/pages/DespedidaInvitationView.jsx'
import { HalloweenInvitationView } from '../templates/teen-halloween/pages/HalloweenInvitationView.jsx'
import { XvInvitationView } from '../templates/xv/pages/XvInvitationView.jsx'
import { isSupportedTemplateId } from '../core/constants/supportedTemplates.js'

/**
 * @param {{
 *   project: import('../core/types/invitationProject.js').RegisteredProject,
 *   validatedInvite: import('../core/types/invitationProject.js').GuestInvite | null,
 *   linkCode?: string,
 *   allowQueryParams?: boolean,
 * }} props
 */
function TemplateInvitationView({ project, validatedInvite, linkCode, allowQueryParams = false }) {
  const guestInvite = linkCode && validatedInvite ? validatedInvite : getDefaultGuestInvite(project.config)
  const viewProps = {
    project: project.config,
    guestInvite,
    allowQueryParams: allowQueryParams && !linkCode,
  }

  if (project.templateId === 'babyshower') {
    return <BabyShowerInvitationView {...viewProps} />
  }

  if (project.templateId === 'despedida') {
    return <DespedidaInvitationView {...viewProps} />
  }

  if (project.templateId === 'xv') {
    return <XvInvitationView {...viewProps} />
  }

  if (project.templateId === 'teen-halloween') {
    return <HalloweenInvitationView {...viewProps} />
  }

  if (project.templateId === 'navidad') {
    return <NavidadInvitationView {...viewProps} />
  }

  if (project.templateId === 'dark-halloween') {
    return <DarkHalloweenInvitationView {...viewProps} />
  }

  return <BodaInvitationView {...viewProps} />
}

/**
 * @param {{
 *   projectId: string,
 *   linkCode?: string,
 *   allowQueryParams?: boolean,
 * }} props
 */
export function InvitationPage({ projectId, linkCode, allowQueryParams = false }) {
  const { loading, project } = useProjectLoader(projectId, 'public')
  const {
    loading: linkLoading,
    guestInvite: validatedInvite,
    error: linkError,
  } = useGuestLinkValidation(projectId, linkCode)

  if (loading || (linkCode && linkLoading)) return <InvitationLoadingScreen />

  if (!project) {
    return <InvalidInvitationPage reason="El proyecto no existe o fue desactivado." />
  }

  if (linkCode && linkError) {
    return <InvalidInvitationPage reason={linkError} />
  }

  if (isSupportedTemplateId(project.templateId)) {
    return (
      <TemplateInvitationView
        project={project}
        validatedInvite={validatedInvite}
        linkCode={linkCode}
        allowQueryParams={allowQueryParams}
      />
    )
  }

  return <InvalidInvitationPage reason="Plantilla no disponible." />
}

/**
 * @param {{ projectId: string }} props
 */
export function ProjectResponsesPage({ projectId }) {
  const { loading, project } = useProjectLoader(projectId, 'responses')

  if (loading) return <InvitationLoadingScreen />

  if (!project) {
    return <InvalidInvitationPage reason="El proyecto no existe." />
  }

  if (isSupportedTemplateId(project.templateId)) {
    return <BodaResponsesView project={project.config} />
  }

  return <InvalidInvitationPage reason="Plantilla no disponible." />
}

export function LegacyBodaPage() {
  return <InvitationPage projectId={LEGACY_BODA_PROJECT_ID} allowQueryParams />
}

export function LegacyBabyShowerPage() {
  return <InvitationPage projectId="demo-baby-shower" allowQueryParams />
}

export function DemoDespedidaPage() {
  return <InvitationPage projectId="demo-despedida" allowQueryParams />
}

export function DemoXvPage() {
  return <InvitationPage projectId="demo-quinceanera" allowQueryParams />
}

export function DemoHalloweenPage() {
  return <InvitationPage projectId="demo-teen-halloween" allowQueryParams />
}

export function DemoNavidadPage() {
  return <InvitationPage projectId="demo-navidad" allowQueryParams />
}

export function DemoDarkHalloweenPage() {
  return <InvitationPage projectId="demo-dark-halloween" allowQueryParams />
}

export function LegacyResponsesPage() {
  return <ProjectResponsesPage projectId={LEGACY_BODA_PROJECT_ID} />
}

/**
 * @param {{ reason?: string }} props
 */
export function InvalidInvitationPage({ reason = 'Esta invitación no existe o el enlace fue modificado.' }) {
  return (
    <div className="marketing-page flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="marketing-kicker text-xs uppercase">SAVEMEMORIES</p>
      <h1 className="marketing-serif mt-4 text-3xl text-[#5c3a2e]">Invitación no disponible</h1>
      <p className="marketing-muted mt-3 max-w-sm text-sm">{reason}</p>
      <Link
        to="/"
        className="marketing-btn-primary mt-8 rounded-full px-6 py-2.5 text-sm font-medium"
      >
        Ir al inicio
      </Link>
    </div>
  )
}

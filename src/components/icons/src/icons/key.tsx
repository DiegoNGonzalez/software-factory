import { createIcon } from "../create-icon"

/** Propiedad del repositorio */
export const KeyIcon = createIcon("KeyIcon", () => (
  <>
    <circle cx="8" cy="12" r="4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M12 12h8.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M17.5 12v3.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M20.5 12v2.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default KeyIcon

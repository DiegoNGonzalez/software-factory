import { createIcon } from "../create-icon"

/** Cerrar */
export const CloseIcon = createIcon("CloseIcon", () => (
  <>
    <path d="M5.5 5.5l13 13" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M18.5 5.5l-13 13" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default CloseIcon

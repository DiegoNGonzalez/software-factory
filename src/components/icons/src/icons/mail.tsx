import { createIcon } from "../create-icon"

/** Correo directo */
export const MailIcon = createIcon("MailIcon", () => (
  <>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M4.5 7l7.5 5.5L19.5 7" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default MailIcon

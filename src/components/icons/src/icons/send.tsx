import { createIcon } from "../create-icon"

/** Enviar consulta */
export const SendIcon = createIcon("SendIcon", () => (
  <>
    <path d="M20 4.5L10.5 14" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M20 4.5l-6 15.5-3.5-6-6-3.5L20 4.5z" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default SendIcon

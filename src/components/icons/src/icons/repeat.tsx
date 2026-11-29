import { createIcon } from "../create-icon"

/** Acompañamiento mensual */
export const RepeatIcon = createIcon("RepeatIcon", () => (
  <>
    <path d="M16.5 4.5l3 3-3 3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M4.5 12V9.5a2 2 0 0 1 2-2h13" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M7.5 19.5l-3-3 3-3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M19.5 12v2.5a2 2 0 0 1-2 2h-13" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default RepeatIcon

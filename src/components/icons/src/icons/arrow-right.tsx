import { createIcon } from "../create-icon"

/** Ir adelante */
export const ArrowRightIcon = createIcon("ArrowRightIcon", () => (
  <>
    <path d="M4.5 12h15" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M13.5 6l6 6-6 6" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default ArrowRightIcon

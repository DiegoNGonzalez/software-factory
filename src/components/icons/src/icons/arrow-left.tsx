import { createIcon } from "../create-icon"

/** Volver */
export const ArrowLeftIcon = createIcon("ArrowLeftIcon", () => (
  <>
    <path d="M19.5 12h-15" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M10.5 6l-6 6 6 6" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default ArrowLeftIcon

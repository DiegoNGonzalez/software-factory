import { createIcon } from "../create-icon"

/** Agendar llamada */
export const CalendarIcon = createIcon("CalendarIcon", () => (
  <>
    <rect x="3.5" y="5.5" width="17" height="15" rx="2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M8 3.5v4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M16 3.5v4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <path d="M3.5 10h17" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--wca-line, currentColor)", strokeOpacity: "var(--wca-line-opacity, 1)" }} />
    <circle cx="15.5" cy="14.5" r="1.1" stroke="none" style={{ fill: "var(--wca-line, currentColor)", fillOpacity: "var(--wca-line-opacity, 1)" }} />
  </>
))

export default CalendarIcon

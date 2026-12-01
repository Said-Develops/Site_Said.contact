/*
  SECTIONTITLE — grand titre de section, révélé ligne par ligne (useReveal).
  Même voix que le titre de l'accueil : la partie <Muted> est en gris.

  <SectionTitle><Muted>Passionné par le</Muted> code propre…</SectionTitle>
  size : "md" (défaut) · "sm" (colonne étroite) · "xl" (contact)
*/
const SIZES = { sm: 'display display-sm', md: 'display', xl: 'display display-xl' }

export default function SectionTitle({ size = 'md', className = '', children }) {
  return (
    <h2 data-reveal="lines" className={`${SIZES[size]} ${className}`}>
      {children}
    </h2>
  )
}

export function Muted({ children }) {
  return <span className="text-ink/55">{children}</span>
}

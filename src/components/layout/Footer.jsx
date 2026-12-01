/*
  FOOTER — pied de page compact.
*/
import { SITE_NAME } from '../../data/site'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-2">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}

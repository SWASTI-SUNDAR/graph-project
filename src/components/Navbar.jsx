import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { images } from '../data/images'
import Modal from './modals/Modal'
import AbbreviationsContent from './modals/AbbreviationsContent'
import ResourcesContent from './modals/ResourcesContent'

// Items with `modal` open a popup over the current page instead of navigating
const links = [
  { to: '/algorithm', label: 'Algorithm' },
  { to: '/cases', label: 'Cases' },
  { modal: 'abbreviations', label: 'Abbreviations' },
  { modal: 'resources', label: 'Useful resources' },
]

// "Home": last item (after "Useful resources"), on every page. On a character's graph it goes to the character
// selection; everywhere else to the home page.
const homeTarget = (pathname) => (/^\/algorithm\/[^/]+/.test(pathname) ? '/algorithm' : '/')

const modals = {
  abbreviations: { title: 'Abbreviations', Content: AbbreviationsContent },
  resources: { title: 'Useful Resources', Content: ResourcesContent },
}

// Desktop sizes use --u (1 design px, see index.css) so the header matches the design exactly
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [modal, setModal] = useState(null)
  const { pathname } = useLocation()
  const home = homeTarget(pathname)
  // Underlined like the other items while on the home page
  const atHome = pathname === '/'

  const openModal = (key) => {
    setOpen(false)
    setModal(key)
  }

  // Items 64 design px apart (32 each side of the dividers), so the row stays clear of the banner's blue line.
  // Underlined only when it's the current page / open popup (no underline on hover)
  const desktopItem = (active, i) =>
    `px-[calc(var(--u)*32)] leading-[calc(var(--u)*37)] last:pr-0 cursor-pointer ${i > 0 ? 'border-l-2 border-white' : ''} ${active ? 'underline underline-offset-4' : ''}`

  const mobileItem = (active) => `cursor-pointer px-5 py-3 text-left ${active ? 'bg-white/15' : 'hover:bg-white/10'}`

  const ActiveModal = modal && modals[modal]

  return (
    <header className="relative z-20 flex items-center justify-between gap-3 px-3 py-[1.2vh] lg:block lg:h-[calc(var(--u)*158)] lg:p-0">
      <Link to="/" className="flex shrink-0 items-center lg:block" onClick={() => setOpen(false)}>
        <img
          src={images.logo}
          alt="American Society of Hematology"
          className="aspect-square h-[clamp(48px,7.5vh,84px)] w-auto object-contain lg:absolute lg:h-auto lg:left-[calc(var(--u)*14)] lg:top-[calc(var(--u)*8)] lg:w-[calc(var(--u)*152)]"
        />
        <img
          src={images.idAlgorithmLogo}
          alt="ID Algorithm"
          className="aspect-[792/136] h-[clamp(20px,3vh,34px)] w-auto object-contain lg:absolute lg:h-auto lg:left-[calc(var(--u)*170)] lg:top-[calc(var(--u)*44)] lg:w-[calc(var(--u)*335)]"
        />
      </Link>

      {/* Fades in after the orange shape slides in, so the white text is never on the grey */}
      <nav
        style={{ animationDuration: '700ms', animationDelay: '500ms' }}
        className="motion-safe:animate-fade-in hidden font-semibold text-white lg:absolute lg:right-[calc(var(--u)*40)] lg:top-[calc(var(--u)*40)] lg:flex lg:text-[calc(var(--u)*21)]">
        {links.map((link, i) =>
          link.modal ? (
            <button key={link.modal} type="button" onClick={() => openModal(link.modal)} className={desktopItem(modal === link.modal, i)}>
              {link.label}
            </button>
          ) : (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => desktopItem(isActive, i)}>
              {link.label}
            </NavLink>
          ),
        )}
        <Link to={home} className={desktopItem(atHome, links.length)}>
          Home
        </Link>
      </nav>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer self-start rounded-md bg-navy p-2 text-white lg:hidden"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <nav className="absolute right-3 top-[75%] flex w-56 flex-col overflow-hidden rounded-lg bg-navy font-semibold text-white shadow-lg lg:hidden">
          {links.map((link) =>
            link.modal ? (
              <button key={link.modal} type="button" onClick={() => openModal(link.modal)} className={mobileItem(false)}>
                {link.label}
              </button>
            ) : (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => mobileItem(isActive)}>
                {link.label}
              </NavLink>
            ),
          )}
          <Link to={home} onClick={() => setOpen(false)} className={mobileItem(atHome)}>
            Home
          </Link>
        </nav>
      )}

      {ActiveModal && (
        <Modal title={ActiveModal.title} onClose={() => setModal(null)}>
          <ActiveModal.Content />
        </Modal>
      )}
    </header>
  )
}

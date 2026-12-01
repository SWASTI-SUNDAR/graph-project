import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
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

// "Home": last item (after "Useful resources"), on the selection and graph pages only. Works as a back button (returns to the page you came
// from, like the browser's back); opened straight from a link (nothing of ours to go back to), it goes here instead.
const homeFallback = (pathname) => {
  const path = pathname.replace(/\/+$/, '')
  if (path === '/algorithm') return '/'
  if (path.startsWith('/algorithm/')) return '/algorithm'
  return null
}

const modals = {
  abbreviations: { title: 'Abbreviations', Content: AbbreviationsContent },
  resources: { title: 'Useful Resources', Content: ResourcesContent },
}

// Desktop sizes use --u (1 design px, see index.css) so the header matches the design exactly
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [modal, setModal] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const home = homeFallback(location.pathname)

  const goBack = (e) => {
    setOpen(false)
    // 'default' = the first page of this visit, so the link's own target is used
    if (location.key === 'default') return
    e.preventDefault()
    navigate(-1)
  }

  const openModal = (key) => {
    setOpen(false)
    setModal(key)
  }

  const desktopItem = (active, i) =>
    `px-[calc(var(--u)*47)] leading-[calc(var(--u)*37)] last:pr-0 cursor-pointer ${i > 0 ? 'border-l-2 border-white' : ''} ${active ? 'underline underline-offset-4' : 'hover:underline underline-offset-4'}`

  const mobileItem = (active) => `px-5 py-3 text-left ${active ? 'bg-white/15' : 'hover:bg-white/10'}`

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
        className="motion-safe:animate-fade-in hidden font-semibold text-white lg:absolute lg:right-[calc(var(--u)*62)] lg:top-[calc(var(--u)*40)] lg:flex lg:text-[calc(var(--u)*21)]">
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
        {home && (
          <Link to={home} viewTransition onClick={goBack} className={desktopItem(false, links.length)}>
            Home
          </Link>
        )}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="self-start rounded-md bg-navy p-2 text-white lg:hidden"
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
          {home && (
            <Link to={home} viewTransition onClick={goBack} className={mobileItem(false)}>
              Home
            </Link>
          )}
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

import { Link, useLocation, useNavigate } from 'react-router-dom'

// "Home" pill on the selection and graph pages. Works as a back button: returns to the page you came from, like the
// browser's back. Opened straight from a link (nothing to go back to): goes to `fallback`.
// Right side, just under the orange banner (which reaches 176 design px down there; the page starts at 158) and
// lined up with the menu above it. Phones: icon only, under the menu button.
// Same spot on both pages, so it holds still when a character opens (own view-transition name).
// animate: fade in with the page (the selection page's first-visit entrance).
export default function HomeButton({ fallback = '/algorithm', animate = false }) {
  const navigate = useNavigate()
  const location = useLocation()

  const goBack = (e) => {
    // 'default' = the first page of this visit, so there's no page of ours to go back to
    if (location.key === 'default') return
    e.preventDefault()
    navigate(-1)
  }

  return (
    <Link
      to={fallback}
      viewTransition
      onClick={goBack}
      aria-label="Home"
      style={{ viewTransitionName: 'home-button' }}
      className={`${animate ? 'motion-safe:animate-fade-in' : ''} absolute right-3 top-2 z-20 flex h-9 items-center gap-1.5 rounded-full bg-navy px-2.5 text-sm font-semibold text-white shadow-md shadow-navy/20 transition hover:-translate-y-0.5 hover:shadow-lg sm:pr-4 lg:right-[calc(var(--u)*62)] lg:top-[calc(var(--u)*34)] lg:h-[calc(var(--u)*50)] lg:gap-[calc(var(--u)*8)] lg:pl-[calc(var(--u)*16)] lg:pr-[calc(var(--u)*24)] lg:text-[calc(var(--u)*21)]`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 lg:h-[calc(var(--u)*22)] lg:w-[calc(var(--u)*22)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 11 12 3.5 21 11M5.5 9V20.5H18.5V9" />
      </svg>
      <span className="hidden sm:inline">Home</span>
    </Link>
  )
}

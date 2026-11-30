import { Link } from 'react-router-dom'

// Navy pill in the top-left of the page, under the logo. It's in the same spot on every page that has one,
// so it stays put when moving between them. Phones: arrow only. animate: fade in with the page.
export default function BackButton({ to, label = 'Back', animate = true }) {
  return (
    <Link
      to={to}
      viewTransition
      aria-label={label}
      className={`${animate ? 'motion-safe:animate-fade-in' : ''} absolute left-3 top-2 z-20 flex h-9 items-center gap-1.5 rounded-full bg-navy px-2.5 text-sm font-semibold text-white shadow-md shadow-navy/20 transition hover:-translate-x-0.5 hover:shadow-lg sm:pr-4 lg:left-[calc(var(--u)*60)] lg:top-[calc(var(--u)*12)] lg:h-[calc(var(--u)*50)] lg:gap-[calc(var(--u)*8)] lg:pl-[calc(var(--u)*16)] lg:pr-[calc(var(--u)*24)] lg:text-[calc(var(--u)*21)]`}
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
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
      <span className="hidden sm:inline">{label}</span>
    </Link>
  )
}

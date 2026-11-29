export function InfoIcon({ className = '' }) {
  return (
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-navy font-serif text-[11px] font-bold italic text-white ${className}`}
    >
      i
    </span>
  )
}

// "Suggests": green disc with a white tick
export function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#8c9a2e" stroke="#13325b" strokeWidth="1.5" />
      <path d="M5.8 10.4l2.8 2.8 5.6-6.4" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// "Suggests against": red disc with a white cross
export function CrossIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#b3282e" stroke="#13325b" strokeWidth="1.5" />
      <path d="M7 7l6 6M13 7l-6 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

// "Learn more": open book in a white disc
export function BookIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="white" stroke="#13325b" strokeWidth="1.5" />
      <path
        d="M5.5 8c2.3-.7 4.6-.4 6.5 1.1v8C10.1 15.6 7.8 15.3 5.5 16zM18.5 8c-2.3-.7-4.6-.4-6.5 1.1v8c1.9-1.5 4.2-1.8 6.5-1.1z"
        fill="#d5deea"
        stroke="#13325b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PlusIcon({ filled }) {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
      <circle cx="10" cy="10" r="9.5" fill={filled ? '#f47b2a' : '#e3e4e6'} />
      <path d="M10 5v10M5 10h10" stroke="white" strokeWidth="2.6" />
    </svg>
  )
}

export function Certainty({ level, total = 4 }) {
  return (
    <span className="flex gap-[5px]" role="img" aria-label={`Certainty ${level} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <PlusIcon key={i} filled={i < level} />
      ))}
    </span>
  )
}

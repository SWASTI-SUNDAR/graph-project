import { BookIcon, Certainty, CheckIcon, CrossIcon, InfoIcon } from './Icons'

export default function Legend({ className = '', style }) {
  return (
    <div className={`w-[358px] border-2 border-navy bg-white text-navy ${className}`} style={style}>
      <div className="border-b-2 border-navy px-3 pb-3 pt-2.5">
        <p className="text-[13.5px] font-bold">Recommendation strength</p>
        <p className="mt-2 flex items-center gap-3 text-[12px]">
          <CheckIcon /> “Suggests…”
        </p>
        <p className="mt-2.5 flex items-center gap-3 text-[12px]">
          <CrossIcon /> “Suggests against…”
        </p>
      </div>
      <div className="border-b-2 border-navy px-3 pb-3 pt-2.5">
        <p className="text-[13.5px] font-bold">Evidence certainty</p>
        <p className="mt-2.5 flex items-center gap-4 text-[12px]">
          <Certainty level={2} /> Low certainty
        </p>
      </div>
      <p className="flex items-center gap-1.5 px-3 py-2.5 text-[12px]">
        <InfoIcon className="border-0" />
        <BookIcon />
        <span className="ml-1.5">Click to learn more</span>
      </p>
    </div>
  )
}

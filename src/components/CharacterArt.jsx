// The exported image is the round portrait + navy pentagon (725 x 1143); the label sits on the navy part.
// Text sizes are in cqw (1% of this box's width), so the text scales with the card at any size, like the design.
// `children` (e.g. the certainty icons on the flowchart badge) sit under the label without moving it,
// so the card and the badge always have the label in the same place.
export default function CharacterArt({ character, className = '', style, children }) {
  return (
    <div className={`@container relative aspect-[725/1143] w-full font-[Arial,Helvetica,sans-serif] ${className}`} style={style}>
      <img src={character.cardImage} alt="" className="absolute inset-0 h-full w-full object-contain" />

      {/* Band between the circle's bottom and where the pentagon starts to narrow; text is centered in it */}
      <div className="absolute inset-x-[4%] top-[54.5%] flex h-[16.6%] flex-col items-center justify-center text-center text-white">
        <p className="whitespace-pre-line text-[length:10.1cqw] font-bold leading-[12cqw]">{character.label}</p>
        {character.subLabel && <p className="text-[length:8.85cqw] leading-[12cqw]">{character.subLabel}</p>}
      </div>

      {children && <div className="absolute inset-x-0 top-[72.5%] flex justify-center">{children}</div>}
    </div>
  )
}

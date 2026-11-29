// The exported image is the round portrait + navy pentagon (725 x 1143); the label sits on the navy part.
// Text sizes are in cqw (1% of this box's width), so the text scales with the card at any size, like the design.
// `children` (e.g. the certainty icons on the flowchart badge) go under the label.
export default function CharacterArt({ character, className = '', style, children }) {
  return (
    <div className={`@container relative aspect-[725/1143] w-full font-[Arial,Helvetica,sans-serif] ${className}`} style={style}>
      <img src={character.cardImage} alt="" className="absolute inset-0 h-full w-full object-contain" />

      {/* Band between the circle's bottom and where the pentagon starts to narrow; text is centered in it */}
      <div
        className={`absolute inset-x-[4%] top-[54.5%] flex flex-col items-center justify-center text-center text-white ${
          children ? 'h-[25.5%]' : 'h-[16.6%]'
        }`}
      >
        <p className="whitespace-pre-line text-[length:10.1cqw] font-bold leading-[12cqw]">{character.label}</p>
        {character.subLabel && <p className="text-[length:8.85cqw] leading-[12cqw]">{character.subLabel}</p>}
        {children}
      </div>
    </div>
  )
}

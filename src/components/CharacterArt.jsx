// The exported image is the round portrait + navy pentagon (725px wide, ~1120-1143 tall); the label sits on the navy part.
// Text sizes and positions scale with the card (cqw = 1% of this box's width), like the design.
// `children` (e.g. the certainty icons on the flowchart badge) hang under the label without moving it,
// so the card and the badge always have the label in the same place.
const IMAGE_H = 1143

export default function CharacterArt({ character, className = '', style, children }) {
  return (
    <div className={`@container relative aspect-[725/1143] w-full font-[Arial,Helvetica,sans-serif] ${className}`} style={style}>
      {/* Some exports are a bit shorter (the pentagon ends higher). Pinned to the top so every circle lines up, as in the design */}
      <img src={character.cardImage} alt="" className="absolute inset-0 h-full w-full object-contain object-top" />

      {/* Centered on the character's labelY (see data/characters.js) */}
      <div
        className="absolute inset-x-[4%] flex -translate-y-1/2 flex-col items-center text-center text-white"
        style={{ top: `${(character.labelY / IMAGE_H) * 100}%` }}
      >
        <p className="whitespace-pre-line text-[length:10.1cqw] font-bold leading-[12.2cqw]">{character.label}</p>
        {character.subLabel && <p className="text-[length:8.85cqw] leading-[11.4cqw]">{character.subLabel}</p>}

        {children && <div className="absolute inset-x-0 top-full flex justify-center pt-[3cqw]">{children}</div>}
      </div>
    </div>
  )
}

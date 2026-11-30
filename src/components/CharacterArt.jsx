// The exported image is the round portrait + navy pentagon with rounded corners (721px wide, 1117-1121 tall);
// the label sits on the navy part. Text sizes and positions scale with the card (cqw = 1% of this box's width).
const IMAGE_H = 1121
// Every label's first line starts at the same height, so the names line up across the cards
// (px down the 721px-wide image; the circle is the top 620px)
const LABEL_TOP = 632

// image: which export to show (defaults to the selection card's)
export default function CharacterArt({ character, image = character.cardImage, className = '', style }) {
  return (
    <div className={`@container relative aspect-[721/1121] w-full ${className}`} style={style}>
      {/* Some exports are a bit shorter (the pentagon ends higher). Pinned to the top so every circle lines up, as in the design */}
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-contain object-top" />

      <div
        className="absolute inset-x-[4%] flex flex-col items-center text-center text-white"
        style={{ top: `${(LABEL_TOP / IMAGE_H) * 100}%` }}
      >
        <p className="whitespace-pre-line text-[length:10.1cqw] font-bold leading-[12.2cqw]">{character.label}</p>
        {character.subLabel && <p className="text-[length:8.85cqw] leading-[11.4cqw]">{character.subLabel}</p>}
      </div>
    </div>
  )
}

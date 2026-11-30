// cardImage: round portrait + navy pentagon, exported as one image (public/images/characters/).
// The label is real text laid over the navy part (see CharacterArt).
// labelY: where the middle of the label sits, in px down the 721px-wide image (the circle is the top 620px).
// Measured from the design, which places it a little differently on each card.
export const characters = [
  {
    id: 'children',
    label: 'Children',
    subLabel: '(9 months to 4 years)',
    cardImage: '/images/characters/children.png',
    labelY: 713,
  },
  { id: 'adults', label: 'Adults', cardImage: '/images/characters/adults.png', labelY: 717 },
  { id: 'menstruating', label: 'Menstruating\nindividuals', cardImage: '/images/characters/menstruating.png', labelY: 723 },
  { id: 'pregnant', label: 'Pregnant\nindividuals', cardImage: '/images/characters/pregnant.png', labelY: 726 },
  { id: 'inflammation', label: 'Anemia of\ninflammation', cardImage: '/images/characters/inflammation.png', labelY: 753 },
]

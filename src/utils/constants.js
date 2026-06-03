export const CARDS = [
  // MAJOR ARCANA
  {
    id: 0,
    name: "The Fool",
    suit: "major",
    num: "0",
    emoji: "🌟",
    keywords: [
      "beginnings",
      "spontaneity",
      "innocence",
      "adventure",
      "free spirit",
    ],
    upright:
      "A leap into the unknown with pure trust. The Fool invites you to begin — imperfectly, joyfully, without guarantees. New chapters, naïve courage, and the magic of not yet knowing what you can't do.",
    reversed:
      "Recklessness without reflection. Perhaps holding back out of fear, or charging ahead without any grounding. Where are you ignoring obvious signs — or refusing to begin at all?",
    symbolism:
      "The cliff's edge represents the leap of faith. The white sun symbolises purity of intent. The small dog warns of earthly dangers the Fool hasn't yet noticed.",
  },
  {
    id: 1,
    name: "The Magician",
    suit: "major",
    num: "I",
    emoji: "🪄",
    keywords: [
      "willpower",
      "resourcefulness",
      "skill",
      "manifestation",
      "focus",
    ],
    upright:
      "You have everything you need. The Magician channels pure will into form — the four suits on his table are your tools: thought, feeling, action, and material reality. What are you ready to create?",
    reversed:
      "Manipulation, wasted potential, or clever deception — of others or yourself. The gifts are present but misdirected. Whose game are you really playing?",
    symbolism:
      "One hand points to heaven, the other to earth — 'as above, so below.' The infinity symbol above his head suggests limitless potential.",
  },
  {
    id: 2,
    name: "The High Priestess",
    suit: "major",
    num: "II",
    emoji: "🌙",
    keywords: [
      "intuition",
      "mystery",
      "inner knowing",
      "subconscious",
      "patience",
    ],
    upright:
      "Be still. The answers are already within you, not in the noise outside. The High Priestess governs cycles, dreams, and the wisdom that arrives only in silence.",
    reversed:
      "Secrets withheld, intuition suppressed, or wisdom ignored. You may be too focused on external validation to hear your own inner voice.",
    symbolism:
      "Seated between two pillars (light and dark), she holds a scroll of hidden wisdom. The crescent moon at her feet speaks of cycles and timing.",
  },
  {
    id: 3,
    name: "The Empress",
    suit: "major",
    num: "III",
    emoji: "🌿",
    keywords: ["abundance", "nurturing", "nature", "fertility", "sensuality"],
    upright:
      "Creation, beauty, and abundant care. The Empress embodies the natural world's generosity — growth without forcing, nourishment without conditions.",
    reversed:
      "Creative blocks, dependency, or neglect — of yourself or of those in your care.",
    symbolism:
      "Her crown of 12 stars reflects the zodiac. The wheat at her feet speaks of harvest and nourishment.",
  },
  {
    id: 4,
    name: "The Emperor",
    suit: "major",
    num: "IV",
    emoji: "👑",
    keywords: [
      "authority",
      "structure",
      "stability",
      "leadership",
      "discipline",
    ],
    upright:
      "Solid ground. The Emperor brings order, systems, and the kind of stability that protects others. A time for structure, decisiveness, and confident leadership.",
    reversed: "Tyranny, rigidity, or fragile authority. Power wielded poorly.",
    symbolism:
      "His throne of stone and rams' heads (Aries) suggest endurance and drive.",
  },
  {
    id: 5,
    name: "The Hierophant",
    suit: "major",
    num: "V",
    emoji: "⛪",
    keywords: ["tradition", "belief", "conformity", "education", "guidance"],
    upright:
      "Conventional wisdom has value. The Hierophant speaks to established systems — religion, education, tradition — and the mentors that shaped us.",
    reversed:
      "Breaking from dogma, questioning authority, or finding a more personal spiritual path.",
    symbolism:
      "Two followers kneel before him, representing the transmission of tradition. The crossed keys suggest access to hidden knowledge.",
  },
  {
    id: 6,
    name: "The Lovers",
    suit: "major",
    num: "VI",
    emoji: "💞",
    keywords: ["love", "union", "alignment", "choice", "values"],
    upright:
      "A meaningful alignment — in love, but also in values. The Lovers speaks to any significant choice where the heart and the self are fully involved.",
    reversed:
      "Misalignment, indecision, or choices made against one's deepest values.",
    symbolism:
      "An angel blesses from above. The two figures stand before the Tree of Knowledge — a choice that cannot be undone.",
  },
  {
    id: 7,
    name: "The Chariot",
    suit: "major",
    num: "VII",
    emoji: "🏆",
    keywords: ["willpower", "determination", "triumph", "control", "direction"],
    upright:
      "Victory through discipline and focused will. The Chariot doesn't drift — it drives forward with intention. Success is near, but only through keeping opposing forces in balance.",
    reversed: "Loss of direction, aggression, or control slipping.",
    symbolism:
      "Two sphinxes — one black, one white — pull in opposite directions, yet the charioteer holds them steady without reins. Pure force of will.",
  },
  {
    id: 8,
    name: "Strength",
    suit: "major",
    num: "VIII",
    emoji: "🦁",
    keywords: ["courage", "compassion", "inner strength", "patience", "taming"],
    upright:
      "True power is gentle. Strength shows a woman calmly holding a lion's jaw — not by force, but by love. Quiet courage, enduring patience, facing fear without cruelty.",
    reversed: "Self-doubt, insecurity, or aggression masking fear.",
    symbolism:
      "The infinity symbol above her head mirrors The Magician — both hold limitless potential.",
  },
  {
    id: 9,
    name: "The Hermit",
    suit: "major",
    num: "IX",
    emoji: "🏔️",
    keywords: [
      "solitude",
      "introspection",
      "guidance",
      "soul-searching",
      "wisdom",
    ],
    upright:
      "The answers require turning inward. The Hermit withdraws not from fear, but to illuminate the path — for himself and eventually for others.",
    reversed: "Isolation becoming exile, or refusing needed guidance.",
    symbolism:
      "His lantern holds a six-pointed star — the light of wisdom offered to those who seek.",
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    suit: "major",
    num: "X",
    emoji: "🎡",
    keywords: ["cycles", "fate", "turning point", "luck", "change"],
    upright:
      "The wheel turns — always. A significant turning point, a shift in fortune, or the recognition that what goes around comes around.",
    reversed:
      "Resistance to change, bad luck, or feeling at the mercy of external forces.",
    symbolism:
      "Anubis rises as Typhon descends. The sphinx sits atop in equilibrium.",
  },
  {
    id: 11,
    name: "Justice",
    suit: "major",
    num: "XI",
    emoji: "⚖️",
    keywords: [
      "fairness",
      "truth",
      "law",
      "cause and effect",
      "accountability",
    ],
    upright:
      "Truth, consequence, and balance. Justice asks you to be honest — with others and with yourself. Actions have been weighed.",
    reversed: "Dishonesty, unfair treatment, or avoiding accountability.",
    symbolism:
      "The sword is double-edged: truth cuts both ways. Justice looks directly at you — no avoidance.",
  },
  {
    id: 12,
    name: "The Hanged Man",
    suit: "major",
    num: "XII",
    emoji: "🙃",
    keywords: [
      "suspension",
      "surrender",
      "letting go",
      "new perspective",
      "sacrifice",
    ],
    upright:
      "Willful pause. The Hanged Man is not trapped — he chose this position to see differently. Surrender now enables illumination.",
    reversed: "Resistance to necessary stillness, or unnecessary martyrdom.",
    symbolism:
      "His halo of light shows enlightenment through surrender. He is not in anguish — his expression is calm.",
  },
  {
    id: 13,
    name: "Death",
    suit: "major",
    num: "XIII",
    emoji: "🌑",
    keywords: [
      "endings",
      "transformation",
      "transition",
      "letting go",
      "rebirth",
    ],
    upright:
      "Nothing ends without something beginning. Death marks the absolute end of an era, habit, or chapter. What must be released to allow transformation?",
    reversed:
      "Resistance to necessary change, clinging to what has already ended.",
    symbolism:
      "The white rose on the black flag speaks of purity through transition. The sun rises between the towers.",
  },
  {
    id: 14,
    name: "Temperance",
    suit: "major",
    num: "XIV",
    emoji: "🌊",
    keywords: ["balance", "patience", "moderation", "purpose", "flow"],
    upright:
      "Alchemy in motion. Temperance pours between two cups — blending, harmonising, finding the middle way. Patience, healing through balance.",
    reversed:
      "Imbalance, impatience, or excess. Something is being pushed too far in one direction.",
    symbolism:
      "One foot on water (intuition), one on earth (practicality). The path leads toward the crown — a distant but visible goal.",
  },
  {
    id: 15,
    name: "The Devil",
    suit: "major",
    num: "XV",
    emoji: "🔗",
    keywords: ["bondage", "shadow", "addiction", "materialism", "illusion"],
    upright:
      "What binds you? The Devil reveals the chains you've accepted — or built yourself. Addictions, toxic patterns, obsessions. The chains are loosely worn; you could remove them.",
    reversed: "Beginning to break free, recognising the pattern.",
    symbolism:
      "The figures are chained — but loosely. They could slip free at any moment.",
  },
  {
    id: 16,
    name: "The Tower",
    suit: "major",
    num: "XVI",
    emoji: "⚡",
    keywords: ["upheaval", "revelation", "chaos", "sudden change", "awakening"],
    upright:
      "A sudden collapse of false structures. The Tower burns not to destroy but to clear the ground for what is true. Shock, revelation, upheaval — painful but ultimately liberating.",
    reversed: "Avoiding inevitable collapse, or a disaster narrowly escaped.",
    symbolism:
      "Lightning strikes the crown — divine truth shattering ego-built structures. Two figures fall: pride before fall.",
  },
  {
    id: 17,
    name: "The Star",
    suit: "major",
    num: "XVII",
    emoji: "⭐",
    keywords: ["hope", "renewal", "faith", "serenity", "inspiration"],
    upright:
      "After the Tower: the Star. Pure, gentle hope and renewal. A time of healing, beauty, and trust in the universe. You are seen and guided.",
    reversed: "Despair, loss of faith, or hope becoming wishful thinking.",
    symbolism:
      "She pours water freely — endlessly — giving without depletion. One foot in water, one on land: balance of inner and outer.",
  },
  {
    id: 18,
    name: "The Moon",
    suit: "major",
    num: "XVIII",
    emoji: "🌕",
    keywords: ["illusion", "fear", "the unconscious", "confusion", "dreams"],
    upright:
      "Not all is as it appears. The Moon floods the landscape with beautiful, disorienting light. Fears and subconscious material rise. Confusion may be revelatory if faced.",
    reversed:
      "Repressed fear surfacing, or illusions dissolving into clarity. A fog is beginning to lift.",
    symbolism:
      "The dog and wolf howl — the domesticated and the wild self. The crayfish emerges from the deep, representing the subconscious surfacing.",
  },
  {
    id: 19,
    name: "The Sun",
    suit: "major",
    num: "XIX",
    emoji: "☀️",
    keywords: ["joy", "success", "clarity", "vitality", "confidence"],
    upright:
      "Radiant, uncomplicated joy. The Sun brings success, clarity, and happiness that doesn't need explaining. Everything is illuminated and well.",
    reversed:
      "Temporary setbacks, overconfidence, or a dimming of authentic joy.",
    symbolism:
      "The naked child on horseback is free of shame or pretense. Sunflowers turn toward the light.",
  },
  {
    id: 20,
    name: "Judgement",
    suit: "major",
    num: "XX",
    emoji: "🔔",
    keywords: ["reflection", "reckoning", "awakening", "absolution", "purpose"],
    upright:
      "A call to rise. Judgement sounds its trumpet and asks: are you living the life you were called to? A time of reckoning, absolution, and awakening to true purpose.",
    reversed:
      "Refusing to hear the call, harsh self-judgment, or unresolved past weighing heavily.",
    symbolism:
      "Figures rise from graves joyfully. The angel's trumpet call is compassionate. The mountain range represents immovable truths.",
  },
  {
    id: 21,
    name: "The World",
    suit: "major",
    num: "XXI",
    emoji: "🌍",
    keywords: [
      "completion",
      "integration",
      "accomplishment",
      "wholeness",
      "fulfilment",
    ],
    upright:
      "The cycle is complete. The World card is the triumphant end of the Fool's Journey — integration, mastery, and the joy of having arrived. You are ready.",
    reversed:
      "Incompleteness, shortcuts taken, or a cycle that isn't quite finished.",
    symbolism:
      "The dancing figure holds two wands — mastery of will in both hands. The wreath is her boundary and her frame.",
  },
  // CUPS
  {
    id: 22,
    name: "Ace of Cups",
    suit: "cups",
    emoji: "🏆",
    keywords: ["new love", "intuition", "creativity", "overflow", "beginnings"],
    upright:
      "The cup overflows with divine love. New emotional beginnings — romantic, creative, or spiritual. An open heart, a fresh connection.",
    reversed: "Emotional emptiness, blocked creativity, or a love withheld.",
    symbolism:
      "The dove descends with a host — spiritual nourishment poured into feeling.",
  },
  {
    id: 23,
    name: "Two of Cups",
    suit: "cups",
    emoji: "🤝",
    keywords: [
      "union",
      "partnership",
      "connection",
      "mutual attraction",
      "harmony",
    ],
    upright:
      "A meaningful partnership founded on genuine mutual respect and feeling. Romance, a new friendship, or a professional alliance that feels reciprocal.",
    reversed: "Imbalance, miscommunication, or one person pulling away.",
    symbolism:
      "Two people exchange cups while a caduceus and winged lion rise between them — the alchemy of union.",
  },
  {
    id: 24,
    name: "Three of Cups",
    suit: "cups",
    emoji: "🎉",
    keywords: ["celebration", "friendship", "community", "creativity", "joy"],
    upright:
      "Come together. Three figures raise their cups in joyful celebration. The power of community, the warmth of true friendship.",
    reversed:
      "Overindulgence, exclusion from a group, or celebration that masks something hollow.",
    symbolism:
      "Three women dance, fruits and flowers at their feet — the harvest of connection, not solitude.",
  },
  {
    id: 25,
    name: "Four of Cups",
    suit: "cups",
    emoji: "🧘",
    keywords: [
      "apathy",
      "contemplation",
      "reevaluation",
      "withdrawal",
      "boredom",
    ],
    upright:
      "Something is being offered that you aren't seeing. Emotional withdrawal, boredom, or missing an opportunity through excessive introspection.",
    reversed: "Emerging from stagnation, finally accepting what was offered.",
    symbolism:
      "A hand offers a cup from a cloud — divine offer, ignored. Three cups sit before the figure, full, unacknowledged.",
  },
  {
    id: 26,
    name: "Five of Cups",
    suit: "cups",
    emoji: "😔",
    keywords: ["loss", "grief", "regret", "disappointment", "mourning"],
    upright:
      "Grief is real, but not the whole story. Three cups spilled, two still standing behind you. Loss is legitimate — yet when you turn, some remains.",
    reversed: "Beginning to heal, moving through grief.",
    symbolism:
      "The cloaked figure mourns — but behind them, two cups remain upright. The bridge suggests a path forward.",
  },
  {
    id: 27,
    name: "Six of Cups",
    suit: "cups",
    emoji: "🌸",
    keywords: ["nostalgia", "childhood", "innocence", "reunion", "past"],
    upright:
      "A gentle return to innocence, warmth, and perhaps a meaningful reunion. Old connections resurface with sweetness.",
    reversed:
      "Being trapped in the past, or someone from history appearing in ways that don't serve.",
    symbolism:
      "A child offers flowers to a smaller child — pure giving, no conditions.",
  },
  {
    id: 28,
    name: "Seven of Cups",
    suit: "cups",
    emoji: "💭",
    keywords: [
      "illusion",
      "fantasy",
      "wishful thinking",
      "choices",
      "confusion",
    ],
    upright:
      "So many possibilities — but which are real? Fantasy mistaken for strategy. Discernment is urgently needed before choosing.",
    reversed: "Clarity emerging from confusion, or the fantasies collapsing.",
    symbolism:
      "Seven cups float in clouds, filled with strange visions. Nothing is grounded; everything is projected.",
  },
  {
    id: 29,
    name: "Eight of Cups",
    suit: "cups",
    emoji: "🚶",
    keywords: [
      "withdrawal",
      "abandonment",
      "disappointment",
      "walking away",
      "search",
    ],
    upright:
      "Leaving what no longer fulfils, even when it looks fine from the outside. A courageous, quiet departure out of honest self-knowledge.",
    reversed: "Fear of leaving, or abandoning something prematurely.",
    symbolism:
      "Eight cups are neatly stacked — yet the figure leaves them by moonlight.",
  },
  {
    id: 30,
    name: "Nine of Cups",
    suit: "cups",
    emoji: "😊",
    keywords: [
      "contentment",
      "satisfaction",
      "gratitude",
      "wishes",
      "pleasure",
    ],
    upright:
      "The wish card. Emotional fulfilment, contentment, and the satisfaction of having what you need. Often called the happiest card in the deck.",
    reversed:
      "Superficial satisfaction, overindulgence, or a wish that costs more than it gives.",
    symbolism:
      "The man sits before nine cups, arms crossed in satisfaction — he is not reaching for more.",
  },
  {
    id: 31,
    name: "Ten of Cups",
    suit: "cups",
    emoji: "🌈",
    keywords: ["harmony", "joy", "family", "happiness", "fulfilment"],
    upright:
      "Complete emotional harmony. A rainbow of cups arches above a joyful family scene. All is well — in love, in home, in belonging.",
    reversed:
      "A broken home, disconnection, or a beautiful picture that doesn't match the reality.",
    symbolism:
      "The couple embrace; children dance. The house in the distance is home — not a dream of home, but the actual thing.",
  },
  {
    id: 32,
    name: "Page of Cups",
    suit: "cups",
    emoji: "🐠",
    keywords: [
      "curiosity",
      "creativity",
      "messages",
      "intuition",
      "beginnings",
    ],
    upright:
      "A message from the heart, or an invitation to explore creative and emotional territory. Be open to unexpected inspiration.",
    reversed:
      "Emotional immaturity, creative blocks, or unreliable emotional signals.",
    symbolism:
      "A fish leaps from his cup, surprising him — the subconscious offering something unexpected.",
  },
  {
    id: 33,
    name: "Knight of Cups",
    suit: "cups",
    emoji: "🎠",
    keywords: [
      "romance",
      "charm",
      "idealism",
      "imagination",
      "following the heart",
    ],
    upright:
      "The romantic idealist in motion. A creative or romantic invitation arrives. The heart leads here.",
    reversed:
      "Moodiness, unreliability, or a romantic situation that is more fantasy than substance.",
    symbolism:
      "The white horse moves slowly — the Knight is guided by feeling, not speed.",
  },
  {
    id: 34,
    name: "Queen of Cups",
    suit: "cups",
    emoji: "🧜",
    keywords: [
      "compassion",
      "intuition",
      "emotional depth",
      "empathy",
      "healing",
    ],
    upright:
      "Deep emotional intelligence and compassionate presence. The Queen of Cups knows how to feel without drowning, how to hold space.",
    reversed:
      "Emotional over-involvement, martyrdom, or losing truth in others' feelings.",
    symbolism:
      "Her throne sits at the water's edge — she is intimate with emotion without being engulfed.",
  },
  {
    id: 35,
    name: "King of Cups",
    suit: "cups",
    emoji: "🌊",
    keywords: [
      "emotional maturity",
      "wisdom",
      "compassion",
      "balance",
      "authority",
    ],
    upright:
      "Emotional mastery — the ability to feel deeply and lead with empathy without being overwhelmed. A figure of wisdom and fairness.",
    reversed:
      "Emotional manipulation, suppression of feeling, or instability masked as authority.",
    symbolism:
      "He sits on a throne amidst turbulent seas — unmoved by the waves. His cup is raised, always full.",
  },
  // PENTACLES
  {
    id: 36,
    name: "Ace of Pentacles",
    suit: "pentacles",
    emoji: "🌱",
    keywords: [
      "opportunity",
      "prosperity",
      "manifestation",
      "security",
      "new beginnings",
    ],
    upright:
      "A golden opportunity materialises. New financial beginnings, a practical gift, or the seed of something tangible.",
    reversed:
      "Missed opportunity, financial instability, or a promising start that doesn't follow through.",
    symbolism:
      "A hand offers a pentacle from a cloud — below, a lush garden awaits tending.",
  },
  {
    id: 37,
    name: "Two of Pentacles",
    suit: "pentacles",
    emoji: "🤸",
    keywords: [
      "balance",
      "adaptability",
      "juggling",
      "flexibility",
      "time management",
    ],
    upright:
      "Keeping multiple things in motion with surprising grace. The juggler — all balls in the air, the sea choppy behind. Adaptability is your strength.",
    reversed:
      "Overwhelm, dropping the ball, or maintaining balance in a way that's unsustainable.",
    symbolism:
      "The figure dances, the pentacles looped in an infinity symbol — this balance is chosen and maintained.",
  },
  {
    id: 38,
    name: "Three of Pentacles",
    suit: "pentacles",
    emoji: "🏗️",
    keywords: ["collaboration", "teamwork", "skill", "mastery", "building"],
    upright:
      "The master builder consulting with others. Collaboration, craftsmanship, and the satisfaction of skilled work recognised.",
    reversed: "Disorganisation, lack of cooperation, or skills undervalued.",
    symbolism:
      "Three distinct figures — architect, monk, sculptor — all essential to the cathedral's completion.",
  },
  {
    id: 39,
    name: "Four of Pentacles",
    suit: "pentacles",
    emoji: "🤲",
    keywords: ["control", "security", "conservation", "frugality", "stability"],
    upright:
      "Holding tight — sometimes wisely, sometimes too tightly. Financial security built through carefulness. Beware when care becomes hoarding.",
    reversed:
      "Opening the fist at last, or financial recklessness taken too far.",
    symbolism:
      "The figure clutches pentacles under his feet, on his lap, on his head. He cannot move. Security or imprisonment?",
  },
  {
    id: 40,
    name: "Five of Pentacles",
    suit: "pentacles",
    emoji: "❄️",
    keywords: ["hardship", "poverty", "insecurity", "struggle", "isolation"],
    upright:
      "A difficult season — financial strain or feeling cold and excluded. The illuminated window suggests help is available. Do you feel worthy to ask for it?",
    reversed: "Recovery beginning, accepting support.",
    symbolism:
      "Two figures pass a church in the snow. The stained glass glows warmly — help is close.",
  },
  {
    id: 41,
    name: "Six of Pentacles",
    suit: "pentacles",
    emoji: "🤲",
    keywords: ["generosity", "giving", "receiving", "charity", "fairness"],
    upright:
      "The balance of giving and receiving. Generosity flows — to you or through you. Is this exchange truly fair?",
    reversed: "Strings attached to generosity, debt, or receiving with shame.",
    symbolism: "A merchant weighs coins — generosity requires discernment.",
  },
  {
    id: 42,
    name: "Seven of Pentacles",
    suit: "pentacles",
    emoji: "🌾",
    keywords: [
      "patience",
      "investment",
      "growth",
      "perseverance",
      "evaluation",
    ],
    upright:
      "Long-term investment paying off — slowly. You have worked. The harvest is not yet ready but it is coming. Assess and adjust; then wait.",
    reversed:
      "Impatience sabotaging results, or investing in something that won't yield.",
    symbolism:
      "The figure leans on his hoe, looking at the harvest. He is not rushing it.",
  },
  {
    id: 43,
    name: "Eight of Pentacles",
    suit: "pentacles",
    emoji: "⚙️",
    keywords: ["diligence", "skill", "repetition", "mastery", "dedication"],
    upright:
      "The apprentice perfecting their craft. Diligence, focus, and the satisfaction of doing good work. A time to learn and invest in becoming truly excellent.",
    reversed:
      "Perfectionism, or work that has become meaningless repetition without growth.",
    symbolism:
      "The craftsman works alone, surrounded by completed pentacles. He is not distracted.",
  },
  {
    id: 44,
    name: "Nine of Pentacles",
    suit: "pentacles",
    emoji: "🦚",
    keywords: [
      "abundance",
      "independence",
      "luxury",
      "self-sufficiency",
      "achievement",
    ],
    upright:
      "Hard-won self-sufficiency and the pleasure of enjoying what you've built. The garden you cultivated alone — and now it blooms.",
    reversed:
      "Overwork at the cost of enjoyment, or the isolation that can accompany success.",
    symbolism:
      "A woman walks her garden, a falcon on her hand — tamed, but still wild. She stands in her own power.",
  },
  {
    id: 45,
    name: "Ten of Pentacles",
    suit: "pentacles",
    emoji: "🏡",
    keywords: ["legacy", "family", "wealth", "stability", "tradition"],
    upright:
      "Enduring wealth in all its forms — financial, familial, and spiritual. What you build that outlasts you. Legacy, inheritance, and a life well constructed.",
    reversed: "Family conflict over wealth, or a legacy proving hollow.",
    symbolism:
      "Three generations share one scene — they are already a heritage.",
  },
  {
    id: 46,
    name: "Page of Pentacles",
    suit: "pentacles",
    emoji: "📚",
    keywords: [
      "ambition",
      "learning",
      "new beginnings",
      "practicality",
      "focus",
    ],
    upright:
      "A new practical venture, a chance to study something valuable. The diligent student — curious, patient, grounded.",
    reversed:
      "Distraction, procrastination, or all ambition and no follow-through.",
    symbolism:
      "The Page holds his pentacle aloft, studying it. The land behind him is fertile, ready to be cultivated.",
  },
  {
    id: 47,
    name: "Knight of Pentacles",
    suit: "pentacles",
    emoji: "🐎",
    keywords: ["responsibility", "work", "routine", "conservatism", "patience"],
    upright:
      "Reliable, steady, utterly dependable. He moves slowly but surely. He finishes what he starts and builds through sustained effort.",
    reversed:
      "Stubborn resistance to change, or a workaholic tendency that crowds out joy.",
    symbolism:
      "The black horse stands completely still — the only stationary knight in the deck.",
  },
  {
    id: 48,
    name: "Queen of Pentacles",
    suit: "pentacles",
    emoji: "🌷",
    keywords: [
      "nurturing",
      "practical",
      "financial security",
      "warmth",
      "abundance",
    ],
    upright:
      "The abundant mother — she creates comfort, makes things grow, and manages resources with natural warmth. Domestic harmony and practical care.",
    reversed:
      "Financial anxiety, smothering others, or neglecting the practical care of your life.",
    symbolism:
      "She sits outdoors, a rabbit at her feet (fertility). She belongs in the material world and makes it beautiful.",
  },
  {
    id: 49,
    name: "King of Pentacles",
    suit: "pentacles",
    emoji: "👨‍💼",
    keywords: ["abundance", "security", "ambition", "discipline", "leadership"],
    upright:
      "Mastery in the material realm. Business acumen, financial leadership, and dependable authority. Built something that lasts.",
    reversed:
      "Corruption, greed, or obsession with material status at the cost of everything else.",
    symbolism:
      "His throne is entwined with vines — he commands nature. The castle behind him is what he built.",
  },
  // SWORDS
  {
    id: 50,
    name: "Ace of Swords",
    suit: "swords",
    emoji: "⚔️",
    keywords: ["clarity", "truth", "breakthrough", "mental force", "new ideas"],
    upright:
      "A breakthrough in understanding. The Ace of Swords cuts through confusion with sharp precision, offering raw clarity. Truth revealed can hurt and heal simultaneously.",
    reversed:
      "Confusion, mental blocks, or a truth that is being avoided or weaponised.",
    symbolism:
      "The sword pierces a crown — the mind claiming its authority. The mountains below are sharp: clarity is not comfort.",
  },
  {
    id: 51,
    name: "Two of Swords",
    suit: "swords",
    emoji: "😶",
    keywords: [
      "indecision",
      "stalemate",
      "avoidance",
      "blocked emotions",
      "choices",
    ],
    upright:
      "Eyes closed, swords crossed. An impasse — a decision that must be made but keeps being deferred. You already know, but are afraid to look.",
    reversed: "Clarity forcing itself through, or a decision made at last.",
    symbolism:
      "The blindfolded figure cannot see the sea of emotion behind them. Nothing is clear.",
  },
  {
    id: 52,
    name: "Three of Swords",
    suit: "swords",
    emoji: "💔",
    keywords: ["heartbreak", "grief", "sorrow", "betrayal", "separation"],
    upright:
      "Grief, plain and honest. Something has hurt, a heart has broken, a truth has pierced. The path through this is not around it — it is through it.",
    reversed: "Recovery from heartbreak, the beginning of healing.",
    symbolism:
      "Three swords pierce a heart against a stormy sky. The imagery is stark and literal. But storms pass.",
  },
  {
    id: 53,
    name: "Four of Swords",
    suit: "swords",
    emoji: "🛌",
    keywords: ["rest", "recovery", "contemplation", "retreat", "stillness"],
    upright:
      "You need to stop. Rest as strategy — not laziness, but the wisdom to retreat and recover before re-entering the fray. Stillness now enables strength later.",
    reversed: "Restlessness, returning to action too soon.",
    symbolism:
      "A knight lies in effigy — not dead, but contemplating. The stained glass glows: even in rest, something sacred continues.",
  },
  {
    id: 54,
    name: "Five of Swords",
    suit: "swords",
    emoji: "😤",
    keywords: ["conflict", "defeat", "hollow victory", "loss", "tension"],
    upright:
      "A conflict that nobody truly wins. Victory achieved through means that cost too much. Who gained what, and at what price?",
    reversed:
      "Reconciliation after conflict, or consequences arriving for unfair play.",
    symbolism:
      "One figure collects swords while others walk away in defeat. He looks back — the smirk is not pure satisfaction.",
  },
  {
    id: 55,
    name: "Six of Swords",
    suit: "swords",
    emoji: "⛵",
    keywords: [
      "transition",
      "moving on",
      "calm after storm",
      "journey",
      "recovery",
    ],
    upright:
      "Moving toward calmer waters. Not happiness yet — but movement toward it. A necessary transition, often bittersweet. Progress is happening.",
    reversed:
      "Resistance to necessary change, or being stuck between where you were and where you need to be.",
    symbolism:
      "A figure and child are ferried away, their backs to us. The direction is clear.",
  },
  {
    id: 56,
    name: "Seven of Swords",
    suit: "swords",
    emoji: "🤫",
    keywords: ["deception", "strategy", "cunning", "independence", "stealth"],
    upright:
      "Something is being done behind closed doors — by you or toward you. Strategic action, stealth, and the need for subtlety. But also: the risk of self-deception.",
    reversed:
      "Confession, getting caught, or abandoning dishonesty in favour of directness.",
    symbolism:
      "The figure slips away with five swords, two left behind. He looks over his shoulder — caught in the act, or careful?",
  },
  {
    id: 57,
    name: "Eight of Swords",
    suit: "swords",
    emoji: "🙈",
    keywords: [
      "restriction",
      "self-imposed limitations",
      "imprisonment",
      "victimhood",
      "fear",
    ],
    upright:
      "Trapped — but mostly by your own thinking. Blindfolded and bound, yet standing on solid ground with a clear path. The prison is largely mental.",
    reversed: "Breaking free, recognising the self-created trap.",
    symbolism:
      "The bindings are loose; the path between the swords is open. She could walk out.",
  },
  {
    id: 58,
    name: "Nine of Swords",
    suit: "swords",
    emoji: "😱",
    keywords: ["anxiety", "nightmares", "despair", "worry", "mental anguish"],
    upright:
      "The anxious mind at 3am. This card does not confirm your fears — it reflects them. The swords are mental constructs as much as real threats.",
    reversed: "Recovery from acute anxiety, or nightmares beginning to ease.",
    symbolism:
      "Nine swords hang vertically — they are not attacking, they are simply there. Life continues beneath the fear.",
  },
  {
    id: 59,
    name: "Ten of Swords",
    suit: "swords",
    emoji: "🌅",
    keywords: ["defeat", "crisis", "collapse", "endings", "painful conclusion"],
    upright:
      "Rock bottom — and therefore the beginning. The absolute end of something, painful and complete. But the dawn rises in the background. The only way now is up.",
    reversed: "Partial recovery, or a crisis that isn't as total as it feels.",
    symbolism:
      "Ten swords in the back — excess. The golden sky behind the dark horizon — dawn follows the worst night.",
  },
  {
    id: 60,
    name: "Page of Swords",
    suit: "swords",
    emoji: "🔍",
    keywords: [
      "curiosity",
      "intellect",
      "restlessness",
      "vigilance",
      "new ideas",
    ],
    upright:
      "Quick-minded, curious, and eager for information. Fresh mental energy and the excitement of new ideas — but needs to learn when to speak and when to listen.",
    reversed:
      "Gossip, all talk and no action, or mental restlessness becoming scattered.",
    symbolism:
      "Sword raised, the page stands on high ground, wind whipping. He is watchful — but has yet to test his ideas.",
  },
  {
    id: 61,
    name: "Knight of Swords",
    suit: "swords",
    emoji: "💨",
    keywords: ["ambition", "action", "drive", "fearlessness", "rush"],
    upright:
      "Fast, direct, perhaps too fast. The Knight of Swords charges forward with the conviction of the righteous. Effective — but can trample what deserves care.",
    reversed: "Recklessness, or the charge halted by its own excess.",
    symbolism:
      "He charges alone into storm — his determination is total. Birds scatter around him.",
  },
  {
    id: 62,
    name: "Queen of Swords",
    suit: "swords",
    emoji: "🗡️",
    keywords: [
      "honesty",
      "clarity",
      "directness",
      "independence",
      "sharp mind",
    ],
    upright:
      "Clear-eyed, precise, and unwilling to be deceived. The Queen of Swords has known loss and emerged sharper. She speaks truth without cruelty.",
    reversed:
      "Cold bitterness, manipulation, or pain that has hardened into cruelty.",
    symbolism:
      "One hand gestures forward — she makes room for truth. A butterfly on her crown: transformation through difficult experience.",
  },
  {
    id: 63,
    name: "King of Swords",
    suit: "swords",
    emoji: "👨‍⚖️",
    keywords: ["intellectual power", "authority", "truth", "ethics", "clarity"],
    upright:
      "The master of reason, ethics, and clear judgment. He wields the mind like a precision instrument — fair, incisive, and morally anchored.",
    reversed:
      "Abuse of authority, tyrannical thinking, or cold manipulation behind a rational facade.",
    symbolism:
      "His sword points straight up — truth uncompromising. His gaze is steady: he sees everything, pretends nothing.",
  },
  // WANDS
  {
    id: 64,
    name: "Ace of Wands",
    suit: "wands",
    emoji: "🔥",
    keywords: [
      "inspiration",
      "new passion",
      "potential",
      "creativity",
      "spark",
    ],
    upright:
      "The creative spark, pure and hot. A new passion, project, or sense of purpose ignites. Say yes to this energy while it burns.",
    reversed: "Creative blocks, false starts, or a spark that doesn't catch.",
    symbolism:
      "A hand from a cloud offers a flowering branch — life erupts from it. The castle in the distance: inspiration before the build.",
  },
  {
    id: 65,
    name: "Two of Wands",
    suit: "wands",
    emoji: "🌍",
    keywords: [
      "planning",
      "future vision",
      "decision",
      "expansion",
      "discovery",
    ],
    upright:
      "Scanning the horizon from a position of early success. Bold decisions are ready to be made. One empire behind, a wider world ahead.",
    reversed:
      "Lack of planning, fear of leaving comfort, or an exciting vision that remains only a vision.",
    symbolism:
      "The globe held in hand — the world is the canvas. One hand steadies a wand: one foot here, one foot out there.",
  },
  {
    id: 66,
    name: "Three of Wands",
    suit: "wands",
    emoji: "⛵",
    keywords: ["expansion", "foresight", "progress", "overseas", "leadership"],
    upright:
      "Ships have been launched. Early success expanding outward — projects moving into the wider world. You can see the results of your foresight.",
    reversed:
      "Delays, frustrated expansion, or plans that have not yet left the planning stage.",
    symbolism:
      "Three wands stand firm as ships sail the horizon — the merchant watches with confidence.",
  },
  {
    id: 67,
    name: "Four of Wands",
    suit: "wands",
    emoji: "🎊",
    keywords: ["celebration", "homecoming", "joy", "stability", "milestones"],
    upright:
      "A moment worth celebrating — genuinely. A milestone reached, a homecoming. Pure communal joy and the satisfaction of arrival.",
    reversed:
      "Instability beneath a celebratory surface, or a homecoming more complicated than expected.",
    symbolism:
      "Two figures raise flowers; four wands form a canopy. This is not borrowed joy but grounded, earned festivity.",
  },
  {
    id: 68,
    name: "Five of Wands",
    suit: "wands",
    emoji: "⚡",
    keywords: ["conflict", "competition", "tension", "disagreement", "chaos"],
    upright:
      "Everyone's in the fight and nobody's winning — yet. Chaotic competition, creative friction, or the productive tension of strong minds clashing.",
    reversed:
      "Avoiding necessary conflict, or an argument finally finding resolution.",
    symbolism:
      "Five figures swing wands, each going their own way. Nobody bleeds; this is play-fighting, the clash of ideas.",
  },
  {
    id: 69,
    name: "Six of Wands",
    suit: "wands",
    emoji: "🏅",
    keywords: [
      "victory",
      "success",
      "public recognition",
      "confidence",
      "triumph",
    ],
    upright:
      "Victory, acknowledged publicly. Hard work is seen and celebrated. Earned recognition — and permission to feel proud without apology.",
    reversed:
      "Arrogance, false success, or a victory that comes at the cost of others.",
    symbolism:
      "A figure rides a laurel-crowned horse through the crowd — wands held high in salute.",
  },
  {
    id: 70,
    name: "Seven of Wands",
    suit: "wands",
    emoji: "🛡️",
    keywords: [
      "challenge",
      "perseverance",
      "defense",
      "standing your ground",
      "competition",
    ],
    upright:
      "Hold your position. You have worked for this ground and others are challenging it. Defend what matters with confidence — you are already at the advantage.",
    reversed:
      "Giving up too soon, or an exhausting fight that may no longer be worth having.",
    symbolism:
      "The figure stands on high ground — still challenged from below, but elevated.",
  },
  {
    id: 71,
    name: "Eight of Wands",
    suit: "wands",
    emoji: "🚀",
    keywords: ["swift action", "movement", "travel", "speed", "clarity"],
    upright:
      "Everything is in motion at once. Rapid development, news arriving, travel, or a period of acceleration. Ride it.",
    reversed:
      "Delays, misdirected energy, or communication that has broken down.",
    symbolism:
      "Eight wands fly through a clear sky — the only card with no human figure. Pure movement, unobstructed.",
  },
  {
    id: 72,
    name: "Nine of Wands",
    suit: "wands",
    emoji: "🩹",
    keywords: [
      "resilience",
      "persistence",
      "last stand",
      "weariness",
      "courage",
    ],
    upright:
      "You've been through a lot — and you're still standing. The exhausted but undefeated fighter, holding one last boundary. Almost there.",
    reversed:
      "Paranoia, excessive defensiveness, or giving up just before the breakthrough.",
    symbolism:
      "Bandaged but upright, the figure leans on a wand with eight more behind him. The final challenge is in his eyes.",
  },
  {
    id: 73,
    name: "Ten of Wands",
    suit: "wands",
    emoji: "😓",
    keywords: [
      "burden",
      "overcommitment",
      "responsibility",
      "exhaustion",
      "completion",
    ],
    upright:
      "The weight of everything you've taken on. Burdens that are perhaps self-imposed. Success is close but the load needs to be assessed.",
    reversed:
      "Learning to delegate, or collapsing under weight that was never yours to carry alone.",
    symbolism:
      "The figure carries ten wands, bent under them, nearly home. He cannot see the destination for the weight.",
  },
  {
    id: 74,
    name: "Page of Wands",
    suit: "wands",
    emoji: "🦎",
    keywords: [
      "enthusiasm",
      "exploration",
      "discovery",
      "free spirit",
      "new ideas",
    ],
    upright:
      "Passionate curiosity and the joy of potential. Fresh enthusiasm to new creative ventures — daring, playful, not yet weighed down by consequences.",
    reversed: "Restless without direction, all spark and no follow-through.",
    symbolism:
      "He holds the wand upright and stares at it in fascination. All before him is possibility.",
  },
  {
    id: 75,
    name: "Knight of Wands",
    suit: "wands",
    emoji: "🐆",
    keywords: ["action", "adventure", "passion", "risk", "impulsiveness"],
    upright:
      "Charge. The Knight of Wands is pure fire energy — adventurous, passionate, and not particularly interested in consequences. Bold moves and romantic adventure.",
    reversed:
      "Recklessness, impulsive decisions you'll regret, or the adventure proving hollow.",
    symbolism:
      "His horse rears; he leans forward with total abandon. There is no hesitation in him.",
  },
  {
    id: 76,
    name: "Queen of Wands",
    suit: "wands",
    emoji: "🌻",
    keywords: ["confidence", "warmth", "independence", "passion", "charisma"],
    upright:
      "Radiant and self-assured. She leads through magnetic personal power. Passionate, creative, and fiercely herself — and that is exactly enough.",
    reversed:
      "Jealousy, controlling behaviour, or passion dimming into possessiveness.",
    symbolism:
      "Black cat at her feet (the shadow she has integrated). She holds both a sunflower and a wand — vitality and will.",
  },
  {
    id: 77,
    name: "King of Wands",
    suit: "wands",
    emoji: "🦁",
    keywords: ["leadership", "vision", "entrepreneur", "boldness", "honour"],
    upright:
      "The visionary leader — someone who sees what others don't yet and leads others there with conviction. Entrepreneurial spirit and creative authority.",
    reversed:
      "Impulsiveness in leadership, domineering behaviour, or all vision and no practical follow-through.",
    symbolism:
      "Salamanders on his robe (fire and transformation). A lion at his feet. He sits slightly forward — always ready to act.",
  },
];

export const SPREADS = {
  single: {
    name: "Single Card",
    desc: "A focused message — one card, one theme.",
    positions: ["Today's Message"],
  },
  three: {
    name: "Past · Present · Future",
    desc: "Where you've been, where you stand, and where the path leads.",
    positions: ["Past", "Present", "Future"],
  },
  mindset: {
    name: "Mind · Body · Spirit",
    desc: "A holistic check-in across the three planes of being.",
    positions: ["Mind", "Body", "Spirit"],
  },
  relationship: {
    name: "Relationship Spread",
    desc: "Explores the dynamics between yourself and another.",
    positions: ["You", "Them", "Connection", "Challenge", "Potential"],
  },
  career: {
    name: "Career & Purpose",
    desc: "Current path, blocks, strengths, potential, and motivation.",
    positions: [
      "Current Situation",
      "Obstacle",
      "Your Strength",
      "Potential",
      "Core Motivation",
    ],
  },
  celtic: {
    name: "Celtic Cross",
    desc: "The comprehensive 10-card spread covering all dimensions of a question.",
    positions: [
      "Present Situation",
      "What Crosses You",
      "Root Cause",
      "Recent Past",
      "Best Outcome",
      "Near Future",
      "Your Attitude",
      "Others' Influence",
      "Hopes & Fears",
      "Final Outcome",
    ],
  },
};

export const POSITION_MEANINGS = {
  Past: "What past energy or event has shaped this situation?",
  Present: "What is the heart of the current moment?",
  Future: "What energy or outcome is moving toward you?",
  "Today's Message": "What does today wish to teach or show you?",
  Mind: "What thoughts, beliefs, or mental patterns are present?",
  Body: "What does your physical self or material world reflect?",
  Spirit: "What deeper truth or spiritual lesson is calling?",
  You: "Your energy, feelings, and position in this relationship.",
  Them: "How the other person is feeling and where they stand.",
  Connection: "The core energy that bonds you together.",
  Challenge: "The central difficulty or friction between you.",
  Potential: "What this relationship could become with care.",
  "Current Situation": "Where you stand in your career or calling right now.",
  Obstacle: "What is blocking progress or clarity.",
  "Your Strength": "The capability or quality most available to you.",
  "Core Motivation": "The deeper 'why' that should guide your choices.",
  "Present Situation": "The heart of the matter as it stands now.",
  "What Crosses You": "The primary challenge or opposing force.",
  "Root Cause": "The foundation or distant past influence.",
  "Recent Past": "What is just leaving or recently concluded.",
  "Best Outcome": "The highest potential if things continue well.",
  "Near Future": "What is approaching in the immediate term.",
  "Your Attitude": "How you perceive and approach the situation.",
  "Others' Influence": "External forces, people, and environment.",
  "Hopes & Fears": "What you most desire and most dread simultaneously.",
  "Final Outcome": "The likely resolution and overall direction.",
};

export const CELTIC_AREAS = [
  "c-top",
  "c-left",
  "c-center",
  "c-cross",
  "c-right",
  "c-bottom",
  "c-s1",
  "c-s2",
  "c-s3",
  "c-s4",
  "c-s5",
];

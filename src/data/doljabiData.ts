export interface StoryCardData {
  id: string;
  chapter: string;
  eraTag: string;
  title: string;
  summary: string;
  hiddenOrigin: string;
  imageUrl: string;
  imageAlt: string;
  fallbackLabel: string;
}

export interface DoljabiItemData {
  id: string;
  name: string;
  joseonRoot: string;
  modernMeaning: string;
  guestTip: string;
}

export interface QuizQuestionData {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
  relatedItem: string;
}

export interface ExpressionData {
  id: string;
  expression: string;
  partOfSpeech: string;
  meaning: string;
  partyExample: string;
}

export const HERO_ILLUSTRATION = {
  imageUrl: '/src/assets/images/hero_doljabi_table_1796021206889.jpg',
  imageAlt:
    'Cute storybook illustration of a smiling 1-year-old Korean baby in pastel yellow and coral hanbok sitting behind a traditional wooden table with white thread, a yellow pencil, and coins.',
};

export const STORY_CARDS: StoryCardData[] = [
  {
    id: 'surviving-first-year',
    chapter: '01',
    eraTag: 'Joseon Dynasty · 1392–1897',
    title: 'Why the First Birthday Was Korea’s Grandest Feast',
    summary:
      'Long before modern medicine, winter chills and childhood illnesses made a baby’s first 365 days deeply uncertain. Reaching age one—called Dol—was celebrated as a miraculous milestone.',
    hiddenOrigin:
      'Hidden origin: Families invited the whole village not just to party, but to share blessed rice cakes so neighbors would actively protect and wish the child well throughout childhood.',
    imageUrl: '/src/assets/images/story_joseon_celebration_1796021206352.jpg',
    imageAlt:
      'Cute traditional Korean illustration of a loving Joseon-era family in pastel yellow and coral hanbok gathering around a 1-year-old baby under warm lanterns.',
    fallbackLabel: 'Joseon First Birthday Feast',
  },
  {
    id: 'joseon-prediction-table',
    chapter: '02',
    eraTag: 'Court & Village Custom',
    title: 'The Secret Logic of the Joseon Ritual Table',
    summary:
      'During the Joseon era, parents set everyday tools on a low wooden soban table—a bamboo calligraphy brush, rice, coins, and a miniature bow—and watched which object the baby reached for first.',
    hiddenOrigin:
      'Hidden origin: In a society where careers were often fixed by family status, Doljabi gave parents a joyful, playful moment to dream freely about their baby’s unique gifts and future path.',
    imageUrl: '/src/assets/images/story_joseon_items_1796021206485.jpg',
    imageAlt:
      'Cute overhead illustration of traditional Joseon Doljabi objects resting on a pastel yellow and soft coral patchwork bojagi cloth: calligraphy brush, scroll, brass coins, bow, and rice cakes.',
    fallbackLabel: 'Traditional Joseon Ritual Cloth',
  },
  {
    id: 'secret-of-thread',
    chapter: '03',
    eraTag: 'Symbolism · Longevity',
    title: 'Why White Thread Outshone Gold and Silk',
    summary:
      'International guests often guess that white cotton thread means a future in fashion or tailoring. In Korea, a spool of smooth, unbroken thread carries the deepest blessing of all: a long, healthy life.',
    hiddenOrigin:
      'Hidden origin: Joseon elders treasured the spool of thread above money because a single continuous strand represented an uninterrupted journey from infancy into peaceful old age.',
    imageUrl: '/src/assets/images/story_white_thread_1796021206818.jpg',
    imageAlt:
      'Cute whimsical illustration of a wooden spool of silky white longevity thread looping into a lucky Korean knot beside soft coral plum blossoms.',
    fallbackLabel: 'Spool of Longevity Thread',
  },
  {
    id: 'brushes-to-pencils',
    chapter: '04',
    eraTag: 'Living Tradition · Today',
    title: 'From Bamboo Ink Brushes to Yellow Pencils',
    summary:
      'Today’s Korean families swap bamboo ink brushes for bright wooden pencils, brass yeopjeon coins for crisp bills, and add stethoscopes or microphones—yet the joyful spirit remains untouched.',
    hiddenOrigin:
      'Hidden origin: No matter which item a baby grabs, parents quietly cheer for all of them. The ritual was never a strict prophecy; it is a warm circle of community encouragement.',
    imageUrl: '/src/assets/images/story_modern_pencil_1796021207289.jpg',
    imageAlt:
      'Cute festive illustration of a traditional calligraphy brush and a pastel yellow wooden pencil tied with a soft coral ribbon beside gold coins and an open book.',
    fallbackLabel: 'Past Meets Present on the Table',
  },
];

export const DOLJABI_ITEMS: DoljabiItemData[] = [
  {
    id: 'thread',
    name: 'White Thread',
    joseonRoot: 'Hand-spun cotton or silk thread (Myeongjoo-sil)',
    modernMeaning: 'Longevity, gentle resilience, and a long, healthy life.',
    guestTip: 'Elders often smile widest when the baby grabs the thread first.',
  },
  {
    id: 'pencil',
    name: 'Pencil & Brush',
    joseonRoot: 'Calligraphy ink brush, inkstone, and mulberry paper',
    modernMeaning: 'Love of learning, scholarship, wisdom, and creative expression.',
    guestTip: 'Replaces the historic Joseon scholar’s brush on modern party tables.',
  },
  {
    id: 'money',
    name: 'Money & Coins',
    joseonRoot: 'Square-holed brass Yeopjeon coins strung on cord',
    modernMeaning: 'Abundance, financial security, and generosity.',
    guestTip: 'Always elicits the loudest cheers and laughter from guests!',
  },
  {
    id: 'rice',
    name: 'Rice & Jujube',
    joseonRoot: 'Steamed white rice, songpyeon cakes, and red dates',
    modernMeaning: 'Never going hungry, warmth at the family table, and prosperity.',
    guestTip: 'Reminds everyone of the Joseon gratitude for an abundant harvest.',
  },
  {
    id: 'bow',
    name: 'Bow or Gavel',
    joseonRoot: 'Miniature wooden bow and arrow for courage and duty',
    modernMeaning: 'Bravery, fairness, leadership, or a career in law and justice.',
    guestTip: 'Modern tables often pair a wooden judge’s gavel alongside classic items.',
  },
  {
    id: 'stethoscope',
    name: 'Stethoscope or Mic',
    joseonRoot: 'Modern additions honoring healing arts and joyful talent',
    modernMeaning: 'Compassion as a doctor, or charisma as an artist and performer.',
    guestTip: 'Parents playfully add 1 or 2 personal items representing their own dreams.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestionData[] = [
  {
    id: 'q1',
    statement: 'If a baby picks the spool of white thread, it predicts they will become a fashion designer or tailor.',
    isFact: false,
    explanation:
      'Myth! In Korean tradition, long, unbroken white thread symbolizes longevity—wishing the child a long, healthy, and peaceful life.',
    relatedItem: 'White Thread',
  },
  {
    id: 'q2',
    statement: 'In the Joseon era, surviving to age one was celebrated partly because early childhood illnesses were so dangerous.',
    isFact: true,
    explanation:
      'Fact! Because infant survival was fragile centuries ago, reaching the first birthday was Korea’s proudest family milestone.',
    relatedItem: 'Joseon Origin',
  },
  {
    id: 'q3',
    statement: 'In traditional Joseon Doljabi tables, a calligraphy brush and paper represented hopes for scholarship and wisdom.',
    isFact: true,
    explanation:
      'Fact! Today’s yellow wooden pencil is the modern descendant of the Joseon scholar’s ink brush.',
    relatedItem: 'Pencil & Brush',
  },
  {
    id: 'q4',
    statement: 'Guests must stay completely silent during Doljabi so their voices do not break the ritual’s spell.',
    isFact: false,
    explanation:
      'Myth! Guests laugh, clap, call the baby’s name, and playfully cheer for the item they picked in the pre-party raffle.',
    relatedItem: 'Party Atmosphere',
  },
  {
    id: 'q5',
    statement: 'When a baby grabs money, Korean families consider it a joyful wish for abundance—not a legally binding career choice.',
    isFact: true,
    explanation:
      'Fact! Doljabi is all about warm-hearted wishes and fun memories; parents never lock a child into a single path because of it.',
    relatedItem: 'Money & Coins',
  },
];

export const EXPRESSION_MATCHES: ExpressionData[] = [
  {
    id: 'milestone',
    expression: 'milestone',
    partOfSpeech: 'noun',
    meaning: 'An important turning point or life event that marks meaningful growth or progress.',
    partyExample: '“Happy first birthday! What a wonderful milestone for your whole family.”',
  },
  {
    id: 'grain-of-salt',
    expression: 'take it with a grain of salt',
    partOfSpeech: 'idiom',
    meaning: 'To not completely believe something because it may not be true or literal.',
    partyExample: "“Picking money doesn't guarantee wealth, so take it with a grain of salt!”",
  },
  {
    id: 'wish-well',
    expression: 'wish someone well',
    partOfSpeech: 'phrase',
    meaning: 'To warmly express sincere hopes for another person’s happiness, health, and success.',
    partyExample: '“All of us gathered today to celebrate your baby and wish her well.”',
  },
];

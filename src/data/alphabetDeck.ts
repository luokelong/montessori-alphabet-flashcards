import type {
  AlphabetEntry,
  AlphabetLetter,
  LetterFilterPreset,
  PresetVariantIndex,
  WordIconPreset,
} from '../types/print';

export const ALPHABET_DECK: readonly AlphabetEntry[] = [
  {
    letter: 'A',
    index: 1,
    isVowel: true,
    presets: [
      { id: 'apple', word: 'Apple' },
      { id: 'acorn', word: 'Acorn' },
    ],
  },
  {
    letter: 'B',
    index: 2,
    isVowel: false,
    presets: [
      { id: 'ball', word: 'Ball' },
      { id: 'boat', word: 'Boat' },
    ],
  },
  {
    letter: 'C',
    index: 3,
    isVowel: false,
    presets: [
      { id: 'cat', word: 'Cat' },
      { id: 'car', word: 'Car' },
    ],
  },
  {
    letter: 'D',
    index: 4,
    isVowel: false,
    presets: [
      { id: 'duck', word: 'Duck' },
      { id: 'drum', word: 'Drum' },
    ],
  },
  {
    letter: 'E',
    index: 5,
    isVowel: true,
    presets: [
      { id: 'egg', word: 'Egg' },
      { id: 'envelope', word: 'Envelope' },
    ],
  },
  {
    letter: 'F',
    index: 6,
    isVowel: false,
    presets: [
      { id: 'fish', word: 'Fish' },
      { id: 'flower', word: 'Flower' },
    ],
  },
  {
    letter: 'G',
    index: 7,
    isVowel: false,
    presets: [
      { id: 'grapes', word: 'Grapes' },
      { id: 'gift', word: 'Gift' },
    ],
  },
  {
    letter: 'H',
    index: 8,
    isVowel: false,
    presets: [
      { id: 'house', word: 'House' },
      { id: 'hat', word: 'Hat' },
    ],
  },
  {
    letter: 'I',
    index: 9,
    isVowel: true,
    presets: [
      { id: 'igloo', word: 'Igloo' },
      { id: 'ice-cream', word: 'Ice Cream' },
    ],
  },
  {
    letter: 'J',
    index: 10,
    isVowel: false,
    presets: [
      { id: 'jam', word: 'Jam' },
      { id: 'jet', word: 'Jet' },
    ],
  },
  {
    letter: 'K',
    index: 11,
    isVowel: false,
    presets: [
      { id: 'kite', word: 'Kite' },
      { id: 'key', word: 'Key' },
    ],
  },
  {
    letter: 'L',
    index: 12,
    isVowel: false,
    presets: [
      { id: 'leaf', word: 'Leaf' },
      { id: 'lamp', word: 'Lamp' },
    ],
  },
  {
    letter: 'M',
    index: 13,
    isVowel: false,
    presets: [
      { id: 'moon', word: 'Moon' },
      { id: 'mushroom', word: 'Mushroom' },
    ],
  },
  {
    letter: 'N',
    index: 14,
    isVowel: false,
    presets: [
      { id: 'nest', word: 'Nest' },
      { id: 'notebook', word: 'Notebook' },
    ],
  },
  {
    letter: 'O',
    index: 15,
    isVowel: true,
    presets: [
      { id: 'owl', word: 'Owl' },
      { id: 'orange', word: 'Orange' },
    ],
  },
  {
    letter: 'P',
    index: 16,
    isVowel: false,
    presets: [
      { id: 'pear', word: 'Pear' },
      { id: 'pencil', word: 'Pencil' },
    ],
  },
  {
    letter: 'Q',
    index: 17,
    isVowel: false,
    presets: [
      { id: 'queen', word: 'Queen' },
      { id: 'quilt', word: 'Quilt' },
    ],
  },
  {
    letter: 'R',
    index: 18,
    isVowel: false,
    presets: [
      { id: 'rainbow', word: 'Rainbow' },
      { id: 'rocket', word: 'Rocket' },
    ],
  },
  {
    letter: 'S',
    index: 19,
    isVowel: false,
    presets: [
      { id: 'sun', word: 'Sun' },
      { id: 'star', word: 'Star' },
    ],
  },
  {
    letter: 'T',
    index: 20,
    isVowel: false,
    presets: [
      { id: 'tree', word: 'Tree' },
      { id: 'tent', word: 'Tent' },
    ],
  },
  {
    letter: 'U',
    index: 21,
    isVowel: true,
    presets: [
      { id: 'umbrella', word: 'Umbrella' },
      { id: 'ukulele', word: 'Ukulele' },
    ],
  },
  {
    letter: 'V',
    index: 22,
    isVowel: false,
    presets: [
      { id: 'van', word: 'Van' },
      { id: 'vase', word: 'Vase' },
    ],
  },
  {
    letter: 'W',
    index: 23,
    isVowel: false,
    presets: [
      { id: 'whale', word: 'Whale' },
      { id: 'watermelon', word: 'Watermelon' },
    ],
  },
  {
    letter: 'X',
    index: 24,
    isVowel: false,
    presets: [
      { id: 'xylophone', word: 'Xylophone' },
      { id: 'x-ray', word: 'X-Ray' },
    ],
  },
  {
    letter: 'Y',
    index: 25,
    isVowel: false,
    presets: [
      { id: 'yarn', word: 'Yarn' },
      { id: 'yacht', word: 'Yacht' },
    ],
  },
  {
    letter: 'Z',
    index: 26,
    isVowel: false,
    presets: [
      { id: 'zebra', word: 'Zebra' },
      { id: 'zipper', word: 'Zipper' },
    ],
  },
] as const;

export const ALL_LETTERS: AlphabetLetter[] = ALPHABET_DECK.map((entry) => entry.letter);

export const VALID_LETTER_SET = new Set<string>(ALL_LETTERS);

export const ALPHABET_BY_LETTER: Record<AlphabetLetter, AlphabetEntry> =
  ALPHABET_DECK.reduce(
    (acc, entry) => {
      acc[entry.letter] = entry;
      return acc;
    },
    {} as Record<AlphabetLetter, AlphabetEntry>
  );

export function getActivePreset(
  letter: AlphabetLetter,
  wordVariants: Record<string, PresetVariantIndex>
): WordIconPreset {
  const entry = ALPHABET_BY_LETTER[letter];
  const variant: PresetVariantIndex = wordVariants[letter] === 1 ? 1 : 0;
  return entry.presets[variant];
}

export const VOWEL_LETTERS: AlphabetLetter[] = ALPHABET_DECK.filter(
  (entry) => entry.isVowel
).map((entry) => entry.letter);

export const CONSONANT_LETTERS: AlphabetLetter[] = ALPHABET_DECK.filter(
  (entry) => !entry.isVowel
).map((entry) => entry.letter);

export const FIRST_HALF_LETTERS: AlphabetLetter[] = ALL_LETTERS.slice(0, 13);
export const SECOND_HALF_LETTERS: AlphabetLetter[] = ALL_LETTERS.slice(13);

export const LETTER_FILTER_PRESETS: readonly {
  id: Exclude<LetterFilterPreset, 'custom'>;
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'All A–Z', count: 26 },
  { id: 'vowels', label: 'Vowels', count: 5 },
  { id: 'consonants', label: 'Consonants', count: 21 },
  { id: 'a-m', label: 'A–M', count: 13 },
  { id: 'n-z', label: 'N–Z', count: 13 },
];

export function getLettersForPreset(
  preset: Exclude<LetterFilterPreset, 'custom'>
): AlphabetLetter[] {
  switch (preset) {
    case 'vowels':
      return [...VOWEL_LETTERS];
    case 'consonants':
      return [...CONSONANT_LETTERS];
    case 'a-m':
      return [...FIRST_HALF_LETTERS];
    case 'n-z':
      return [...SECOND_HALF_LETTERS];
    case 'all':
    default:
      return [...ALL_LETTERS];
  }
}

export function inferLetterPreset(letters: AlphabetLetter[]): LetterFilterPreset {
  const key = letters.join('');
  if (key === ALL_LETTERS.join('')) return 'all';
  if (key === VOWEL_LETTERS.join('')) return 'vowels';
  if (key === CONSONANT_LETTERS.join('')) return 'consonants';
  if (key === FIRST_HALF_LETTERS.join('')) return 'a-m';
  if (key === SECOND_HALF_LETTERS.join('')) return 'n-z';
  return 'custom';
}

export function formatLetterRangeSummary(letters: AlphabetLetter[]): string {
  const preset = inferLetterPreset(letters);
  if (preset === 'all') return 'A–Z';
  if (preset === 'vowels') return 'Vowels (A, E, I, O, U)';
  if (preset === 'consonants') return 'Consonants';
  if (preset === 'a-m') return 'A–M';
  if (preset === 'n-z') return 'N–Z';
  if (letters.length <= 5) return letters.join(', ');
  return `${letters[0]}–${letters[letters.length - 1]} (${letters.length} Letters)`;
}

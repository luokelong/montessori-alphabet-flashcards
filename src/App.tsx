import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  FlashcardCanvas,
  THEME_OPTIONS,
  getPageCount,
} from './components/FlashcardCanvas';
import { AlphabetIcon, type IconPalette } from './components/AlphabetIcons';
import {
  ALPHABET_BY_LETTER,
  ALPHABET_DECK,
  ALL_LETTERS,
  LETTER_FILTER_PRESETS,
  VALID_LETTER_SET,
  formatLetterRangeSummary,
  getActivePreset,
  getLettersForPreset,
  inferLetterPreset,
} from './data/alphabetDeck';
import type {
  AlphabetLetter,
  CardsPerPage,
  HostContext,
  HostTier,
  LetterCaseMode,
  MontessoriColorScheme,
  PaperSize,
  PresetVariantIndex,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlashcardFormState extends Record<string, unknown> {
  paperSize: PaperSize;
  cardsPerPage: CardsPerPage;
  selectedLetters: AlphabetLetter[];
  colorScheme: MontessoriColorScheme;
  letterCase: LetterCaseMode;
  showWord: boolean;
  showIcon: boolean;
  showCutGuides: boolean;
  showBaseline: boolean;
  showTypeLabel: boolean;
  wordVariants: Record<string, PresetVariantIndex>;
  themeId: ThemeId;
}

const FORM_STORAGE_KEY = buildStorageKey('montessori-alphabet-flashcards', 1);

const DEFAULT_FORM_STATE: FlashcardFormState = {
  paperSize: 'letter',
  cardsPerPage: 6,
  selectedLetters: [...ALL_LETTERS],
  colorScheme: 'us-ami',
  letterCase: 'both',
  showWord: true,
  showIcon: true,
  showCutGuides: true,
  showBaseline: false,
  showTypeLabel: true,
  wordVariants: {},
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_CARDS_PER_PAGE = new Set<CardsPerPage>([4, 6, 9]);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlashcardFormState
): FlashcardFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const cardsPerPage: CardsPerPage =
    typeof raw.cardsPerPage === 'number' &&
    VALID_CARDS_PER_PAGE.has(raw.cardsPerPage as CardsPerPage)
      ? (raw.cardsPerPage as CardsPerPage)
      : defaults.cardsPerPage;

  let selectedLetters: AlphabetLetter[] = defaults.selectedLetters;
  if (Array.isArray(raw.selectedLetters)) {
    const picked = new Set<AlphabetLetter>();
    for (const item of raw.selectedLetters) {
      if (typeof item === 'string' && VALID_LETTER_SET.has(item)) {
        picked.add(item as AlphabetLetter);
      }
    }
    if (picked.size > 0) {
      selectedLetters = ALL_LETTERS.filter((letter) => picked.has(letter));
    }
  }

  const colorScheme: MontessoriColorScheme =
    raw.colorScheme === 'us-ami' || raw.colorScheme === 'eu-intl'
      ? raw.colorScheme
      : defaults.colorScheme;

  const letterCase: LetterCaseMode =
    raw.letterCase === 'both' || raw.letterCase === 'upper' || raw.letterCase === 'lower'
      ? raw.letterCase
      : defaults.letterCase;

  const showWord = typeof raw.showWord === 'boolean' ? raw.showWord : defaults.showWord;
  const showIcon = typeof raw.showIcon === 'boolean' ? raw.showIcon : defaults.showIcon;
  const showCutGuides =
    typeof raw.showCutGuides === 'boolean' ? raw.showCutGuides : defaults.showCutGuides;
  const showBaseline =
    typeof raw.showBaseline === 'boolean' ? raw.showBaseline : defaults.showBaseline;
  const showTypeLabel =
    typeof raw.showTypeLabel === 'boolean' ? raw.showTypeLabel : defaults.showTypeLabel;

  const wordVariants: Record<string, PresetVariantIndex> = {};
  if (
    raw.wordVariants &&
    typeof raw.wordVariants === 'object' &&
    !Array.isArray(raw.wordVariants)
  ) {
    for (const [key, val] of Object.entries(raw.wordVariants as Record<string, unknown>)) {
      if (VALID_LETTER_SET.has(key) && val === 1) {
        wordVariants[key] = 1;
      }
    }
  }

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    paperSize,
    cardsPerPage,
    selectedLetters,
    colorScheme,
    letterCase,
    showWord,
    showIcon,
    showCutGuides,
    showBaseline,
    showTypeLabel,
    wordVariants,
    themeId,
  };
}

function buildExportFilename(
  letters: AlphabetLetter[],
  cardsPerPage: CardsPerPage
): string {
  const preset = inferLetterPreset(letters);
  const subsetSlug =
    preset === 'all'
      ? 'a-z'
      : preset === 'custom'
        ? `${letters.length}-letters`
        : preset;
  return `montessori-alphabet-flashcards-${subsetSlug}-${cardsPerPage}up.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    paperSize,
    cardsPerPage,
    selectedLetters,
    colorScheme,
    letterCase,
    showWord,
    showIcon,
    showCutGuides,
    showBaseline,
    showTypeLabel,
    wordVariants,
    themeId,
  } = formState;

  const [activeEditLetter, setActiveEditLetter] = useState<AlphabetLetter>('A');

  const updateFormField = useCallback(
    <K extends keyof FlashcardFormState>(field: K, value: FlashcardFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const pageCount = getPageCount(selectedLetters.length, cardsPerPage);
  const activePreset = useMemo(
    () => inferLetterPreset(selectedLetters),
    [selectedLetters]
  );
  const selectedLetterSet = useMemo(
    () => new Set<AlphabetLetter>(selectedLetters),
    [selectedLetters]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when pageCount changes
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    setActiveEditLetter('A');
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored full A–Z deck, 6 cards/sheet, US/AMI colors, default words, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const handleToggleLetter = useCallback(
    (letter: AlphabetLetter) => {
      setFormState((prev) => {
        const hasLetter = prev.selectedLetters.includes(letter);
        if (hasLetter && prev.selectedLetters.length === 1) {
          return prev;
        }
        const nextSet = new Set(prev.selectedLetters);
        if (hasLetter) {
          nextSet.delete(letter);
        } else {
          nextSet.add(letter);
        }
        const nextLetters = ALL_LETTERS.filter((item) => nextSet.has(item));
        return { ...prev, selectedLetters: nextLetters };
      });
    },
    [setFormState]
  );

  const handleSelectWordVariant = useCallback(
    (letter: AlphabetLetter, variant: PresetVariantIndex) => {
      setFormState((prev) => {
        const current: PresetVariantIndex = prev.wordVariants[letter] === 1 ? 1 : 0;
        if (current === variant) return prev;
        const nextVariants = { ...prev.wordVariants };
        if (variant === 0) {
          delete nextVariants[letter];
        } else {
          nextVariants[letter] = 1;
        }
        return { ...prev, wordVariants: nextVariants };
      });
    },
    [setFormState]
  );

  const handleResetAllVariants = useCallback(() => {
    setFormState((prev) =>
      Object.keys(prev.wordVariants).length === 0
        ? prev
        : { ...prev, wordVariants: {} }
    );
  }, [setFormState]);

  const handleStepEditLetter = useCallback((delta: -1 | 1) => {
    setActiveEditLetter((prev) => {
      const idx = ALL_LETTERS.indexOf(prev);
      const nextIdx = (idx + delta + ALL_LETTERS.length) % ALL_LETTERS.length;
      return ALL_LETTERS[nextIdx];
    });
  }, []);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const activeEntry = ALPHABET_BY_LETTER[activeEditLetter];
  const activeVariant: PresetVariantIndex =
    wordVariants[activeEditLetter] === 1 ? 1 : 0;
  const alternateVariantCount = Object.values(wordVariants).filter((v) => v === 1).length;
  const isEditLetterIncluded = selectedLetterSet.has(activeEditLetter);

  const previewIconPalette: IconPalette = useMemo(() => {
    const rolePrimary = activeEntry.isVowel
      ? colorScheme === 'us-ami'
        ? '#1D5B9E'
        : '#C23B2B'
      : colorScheme === 'us-ami'
        ? '#C23B2B'
        : '#1D5B9E';
    const roleSecondary = activeEntry.isVowel
      ? colorScheme === 'us-ami'
        ? '#F8DFDC'
        : '#DCEAF7'
      : colorScheme === 'us-ami'
        ? '#DCEAF7'
        : '#F8DFDC';
    return {
      primary: rolePrimary,
      secondary: roleSecondary,
      accent: '#E9B949',
      ink: '#1E293B',
      surface: '#FFFFFF',
      lineOnly: false,
    };
  }, [activeEntry.isVowel, colorScheme]);

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: buildExportFilename(selectedLetters, cardsPerPage),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';
    const rangeLabel = formatLetterRangeSummary(selectedLetters);

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${rangeLabel} · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full lg:w-auto min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">Download Vector PDF</span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Card Layout & Letter Set */}
      <section aria-labelledby="section-layout" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            1. Card Layout &amp; Letters
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Cards per Sheet */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Cards per Sheet</span>
            <span className="text-[11px] text-slate-500 font-tabular">
              {selectedLetters.length} {selectedLetters.length === 1 ? 'card' : 'cards'} · {pageCount}{' '}
              {pageCount === 1 ? 'page' : 'pages'}
            </span>
          </div>
          <div
            role="group"
            aria-label="Cards per sheet"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { value: 4 as CardsPerPage, label: '4 / sheet', sub: 'Large' },
                { value: 6 as CardsPerPage, label: '6 / sheet', sub: 'Standard' },
                { value: 9 as CardsPerPage, label: '9 / sheet', sub: 'Mini' },
              ] as const
            ).map((opt) => {
              const active = cardsPerPage === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('cardsPerPage', opt.value)}
                  className={`min-w-0 min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Letter Range Presets & Individual Letter Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Letter Set</span>
            <span className="text-[11px] text-slate-400 font-tabular">
              {activePreset === 'custom' ? 'Custom selection' : formatLetterRangeSummary(selectedLetters)}
            </span>
          </div>

          <div
            role="group"
            aria-label="Letter set presets"
            className="flex flex-wrap gap-1.5"
          >
            {LETTER_FILTER_PRESETS.map((preset) => {
              const active = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    updateFormField('selectedLetters', getLettersForPreset(preset.id))
                  }
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Interactive A–Z Toggle Grid */}
          <div
            role="group"
            aria-label="Toggle individual letters"
            className="grid grid-cols-7 gap-1 pt-0.5"
          >
            {ALPHABET_DECK.map((entry) => {
              const isSelected = selectedLetterSet.has(entry.letter);
              const isLastRemaining = isSelected && selectedLetters.length === 1;
              return (
                <button
                  key={entry.letter}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={isLastRemaining}
                  onClick={() => handleToggleLetter(entry.letter)}
                  title={`${entry.letter} (${entry.isVowel ? 'Vowel' : 'Consonant'}) — ${getActivePreset(entry.letter, wordVariants).word}`}
                  className={`relative min-h-[34px] rounded-lg text-xs font-semibold font-tabular transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed ${
                    isSelected
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-slate-50 text-slate-400 border border-slate-200 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  {entry.letter}
                  {entry.isVowel ? (
                    <span
                      aria-hidden="true"
                      className={`block mx-auto mt-0.5 w-2.5 h-[2px] rounded-full ${
                        colorScheme === 'us-ami'
                          ? isSelected
                            ? 'bg-sky-300'
                            : 'bg-sky-400/70'
                          : isSelected
                            ? 'bg-rose-300'
                            : 'bg-rose-400/70'
                      }`}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Tap any letter to include or exclude it from your printable sheets. Underlined letters are vowels (A, E, I, O, U).
          </p>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Montessori Style & Card Elements */}
      <section aria-labelledby="section-montessori" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-montessori" className="text-xs font-semibold text-slate-900">
            2. Montessori Style &amp; Elements
          </h2>
        </div>

        {/* Color Convention */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Two-Color Convention
          </span>
          <div
            role="group"
            aria-label="Montessori color convention"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { value: 'us-ami' as MontessoriColorScheme, label: 'US · Blue Vowels' },
                { value: 'eu-intl' as MontessoriColorScheme, label: 'EU · Red Vowels' },
              ] as const
            ).map((opt) => {
              const active = colorScheme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('colorScheme', opt.value)}
                  className={`min-w-0 min-h-[36px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Letter Case */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Letter Case</span>
          <div
            role="group"
            aria-label="Letter case"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { value: 'both' as LetterCaseMode, label: 'Aa Both' },
                { value: 'upper' as LetterCaseMode, label: 'A Upper' },
                { value: 'lower' as LetterCaseMode, label: 'a Lower' },
              ] as const
            ).map((opt) => {
              const active = letterCase === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('letterCase', opt.value)}
                  className={`min-w-0 min-h-[36px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Display Toggles */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Card Elements</span>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { field: 'showIcon', label: 'Vector Icons', checked: showIcon },
                { field: 'showWord', label: 'Phonics Words', checked: showWord },
                { field: 'showCutGuides', label: 'Cut Guides', checked: showCutGuides },
                { field: 'showBaseline', label: 'Writing Lines', checked: showBaseline },
                { field: 'showTypeLabel', label: 'Vowel/Consonant Tag', checked: showTypeLabel },
              ] as const
            ).map((toggle) => (
              <label
                key={toggle.field}
                className={`min-w-0 min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-2 cursor-pointer select-none transition-colors ${
                  toggle.field === 'showTypeLabel' ? 'col-span-2' : ''
                } ${
                  toggle.checked
                    ? 'border-slate-300 bg-slate-50/90 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={toggle.checked}
                  onChange={(e) => updateFormField(toggle.field, e.target.checked)}
                  className="w-4 h-4 rounded accent-slate-900 cursor-pointer shrink-0"
                />
                <span className="truncate">{toggle.label}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Word & Icon Presets */}
      <section aria-labelledby="section-words" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-words" className="text-xs font-semibold text-slate-900">
            3. Word &amp; Icon Presets
          </h2>
          {alternateVariantCount > 0 ? (
            <button
              type="button"
              onClick={handleResetAllVariants}
              className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
            >
              Reset {alternateVariantCount} switched
            </button>
          ) : (
            <span className="text-[11px] text-slate-500 whitespace-nowrap">
              2 matched pairs / letter
            </span>
          )}
        </div>

        {/* Letter Picker + Prev/Next */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStepEditLetter(-1)}
            aria-label="Previous letter"
            className="min-w-[38px] min-h-[40px] rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <select
            aria-label="Select letter to choose word and icon preset"
            value={activeEditLetter}
            onChange={(e) => setActiveEditLetter(e.target.value as AlphabetLetter)}
            className="flex-1 w-full max-w-full min-w-0 min-h-[40px] px-3 py-2 text-base lg:text-sm font-medium text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl truncate hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors cursor-pointer"
          >
            {ALPHABET_DECK.map((entry) => {
              const preset = getActivePreset(entry.letter, wordVariants);
              const isAlt = wordVariants[entry.letter] === 1;
              return (
                <option key={entry.letter} value={entry.letter}>
                  {`${entry.letter}${entry.letter.toLowerCase()} — ${preset.word}${isAlt ? ' *' : ''}`}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => handleStepEditLetter(1)}
            aria-label="Next letter"
            className="min-w-[38px] min-h-[40px] rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Paired Word + Vector Icon Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Choose pair for {activeEditLetter} ({activeEntry.isVowel ? 'Vowel' : 'Consonant'})
          </span>
          <div
            role="radiogroup"
            aria-label={`Word and icon preset for ${activeEditLetter}`}
            className="grid grid-cols-2 gap-2"
          >
            {activeEntry.presets.map((preset, idx) => {
              const variantIdx = idx as PresetVariantIndex;
              const isSelected = activeVariant === variantIdx;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectWordVariant(activeEditLetter, variantIdx)}
                  className={`min-w-0 min-h-[52px] px-2.5 py-2 rounded-xl border-2 text-left flex items-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 64 64"
                      className="w-6 h-6 block"
                    >
                      <AlphabetIcon
                        letter={activeEditLetter}
                        iconId={preset.id}
                        palette={previewIconPalette}
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-slate-900 truncate">
                      {preset.word}
                    </span>
                    <span className="block text-[10px] text-slate-500 whitespace-nowrap">
                      {variantIdx === 0 ? 'Classic' : 'Alternate'}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {!isEditLetterIncluded ? (
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 pt-0.5">
              <span>Letter {activeEditLetter} is currently excluded from your deck.</span>
              <button
                type="button"
                onClick={() => handleToggleLetter(activeEditLetter)}
                className="font-semibold text-slate-900 hover:underline whitespace-nowrap cursor-pointer"
              >
                Include {activeEditLetter}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Cardstock Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so the 36 pt safe margins and
          dashed cut guides align cleanly on every sheet.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Laminate for Little Hands
          </strong>
          Print on matte white cardstock and seal with 3–5 mil matte laminating pouches for
          glare-free, wipeable Montessori classroom durability.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Trim &amp; Round Corners
          </strong>
          Slice along the dashed cut lines with a paper trimmer, then optionally use a 4 mm corner
          rounder punch for smooth, toddler-safe edges.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Montessori Alphabet Flashcards Maker"
      toolSubtitle="Two-color A–Z phonics cards with vector icons"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <FlashcardCanvas
          paper={paper}
          selectedLetters={selectedLetters}
          wordVariants={wordVariants}
          cardsPerPage={cardsPerPage}
          colorScheme={colorScheme}
          letterCase={letterCase}
          showWord={showWord}
          showIcon={showIcon}
          showCutGuides={showCutGuides}
          showBaseline={showBaseline}
          showTypeLabel={showTypeLabel}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}

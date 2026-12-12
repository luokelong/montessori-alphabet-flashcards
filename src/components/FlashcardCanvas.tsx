import React from 'react';
import { ALPHABET_BY_LETTER, getActivePreset } from '../data/alphabetDeck';
import type {
  AlphabetLetter,
  CardsPerPage,
  HostTier,
  LetterCaseMode,
  MontessoriColorScheme,
  PaperConfig,
  PresetVariantIndex,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { AlphabetIcon, type IconPalette } from './AlphabetIcons';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'White cardstock with low-ink dual-color letters & line icons',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1D5B9E]', 'bg-[#C0392B]'],
  },
  {
    id: 'montessori-classic',
    name: 'Montessori Classic',
    description: 'Warm cream cards with classic blue & crimson accents',
    isPro: true,
    swatchClasses: ['bg-[#FCF9F2]', 'bg-[#1D5B9E]', 'bg-[#C23B2B]'],
  },
  {
    id: 'woodland-natural',
    name: 'Woodland Natural',
    description: 'Soft linen cards with sage-teal & terracotta flat art',
    isPro: true,
    swatchClasses: ['bg-[#F7F3EC]', 'bg-[#2C6B5E]', 'bg-[#B8533B]'],
  },
  {
    id: 'classic-academy',
    name: 'Classic Academy',
    description: 'Double-rule archival frame with navy, burgundy & serif type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#8E2938]'],
  },
];

interface ThemeVectorPalette {
  pageFill: string;
  cardFill: string;
  cardRadius: number;
  cardStrokeWidth: number;
  blueInk: string;
  redInk: string;
  blueBorder: string;
  redBorder: string;
  blueSoft: string;
  redSoft: string;
  accentFill: string;
  neutralInk: string;
  wordFill: string;
  mutedFill: string;
  guideStroke: string;
  cutLineStroke: string;
  topAccentBar: boolean;
  doubleInsetFrame: boolean;
  insetRuleStroke: string | null;
  iconLineOnly: boolean;
  displayFont: string;
  bodyFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardRadius: 8,
    cardStrokeWidth: 0.9,
    blueInk: '#1D5B9E',
    redInk: '#C0392B',
    blueBorder: '#CBD5E1',
    redBorder: '#CBD5E1',
    blueSoft: '#FFFFFF',
    redSoft: '#FFFFFF',
    accentFill: '#FFFFFF',
    neutralInk: '#1E293B',
    wordFill: '#1E293B',
    mutedFill: '#64748B',
    guideStroke: '#CBD5E1',
    cutLineStroke: '#94A3B8',
    topAccentBar: false,
    doubleInsetFrame: false,
    insetRuleStroke: null,
    iconLineOnly: true,
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'montessori-classic': {
    pageFill: '#FFFFFF',
    cardFill: '#FCF9F2',
    cardRadius: 10,
    cardStrokeWidth: 1.25,
    blueInk: '#1D5B9E',
    redInk: '#C23B2B',
    blueBorder: '#B7D1EA',
    redBorder: '#EABDB7',
    blueSoft: '#DCEAF7',
    redSoft: '#F8DFDC',
    accentFill: '#E9B949',
    neutralInk: '#2B241E',
    wordFill: '#2B241E',
    mutedFill: '#7A6E63',
    guideStroke: '#DDD3C5',
    cutLineStroke: '#A89F94',
    topAccentBar: true,
    doubleInsetFrame: false,
    insetRuleStroke: null,
    iconLineOnly: false,
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'woodland-natural': {
    pageFill: '#FFFFFF',
    cardFill: '#F7F3EC',
    cardRadius: 14,
    cardStrokeWidth: 1.15,
    blueInk: '#2C6B5E',
    redInk: '#B8533B',
    blueBorder: '#BDD5CE',
    redBorder: '#E4C0B6',
    blueSoft: '#D7E7E2',
    redSoft: '#F2DDD6',
    accentFill: '#D9A443',
    neutralInk: '#352C26',
    wordFill: '#352C26',
    mutedFill: '#7A6F67',
    guideStroke: '#D8CFC3',
    cutLineStroke: '#A49B90',
    topAccentBar: false,
    doubleInsetFrame: false,
    insetRuleStroke: '#E3DAD0',
    iconLineOnly: false,
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'classic-academy': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardRadius: 4,
    cardStrokeWidth: 1.35,
    blueInk: '#1B365D',
    redInk: '#8E2938',
    blueBorder: '#1B365D',
    redBorder: '#8E2938',
    blueSoft: '#E2E9F2',
    redSoft: '#F3E1E4',
    accentFill: '#C5A567',
    neutralInk: '#1F2937',
    wordFill: '#1F2937',
    mutedFill: '#5E6A7D',
    guideStroke: '#D5DAE2',
    cutLineStroke: '#94A3B8',
    topAccentBar: false,
    doubleInsetFrame: true,
    insetRuleStroke: '#C5A567',
    iconLineOnly: false,
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
  },
};

function getGridConfig(cardsPerPage: CardsPerPage): {
  cols: number;
  rows: number;
  gap: number;
} {
  if (cardsPerPage === 4) {
    return { cols: 2, rows: 2, gap: 12 };
  }
  if (cardsPerPage === 9) {
    return { cols: 3, rows: 3, gap: 8 };
  }
  return { cols: 2, rows: 3, gap: 10 };
}

function formatDisplayLetter(letter: AlphabetLetter, mode: LetterCaseMode): string {
  if (mode === 'upper') return letter;
  if (mode === 'lower') return letter.toLowerCase();
  return `${letter}${letter.toLowerCase()}`;
}

export function getPageCount(letterCount: number, cardsPerPage: CardsPerPage): number {
  return Math.max(1, Math.ceil(Math.max(1, letterCount) / cardsPerPage));
}

export interface FlashcardCanvasProps {
  paper: PaperConfig;
  selectedLetters: AlphabetLetter[];
  wordVariants: Record<string, PresetVariantIndex>;
  cardsPerPage: CardsPerPage;
  colorScheme: MontessoriColorScheme;
  letterCase: LetterCaseMode;
  showWord: boolean;
  showIcon: boolean;
  showCutGuides: boolean;
  showBaseline: boolean;
  showTypeLabel: boolean;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function FlashcardCanvas({
  paper,
  selectedLetters,
  wordVariants,
  cardsPerPage,
  colorScheme,
  letterCase,
  showWord,
  showIcon,
  showCutGuides,
  showBaseline,
  showTypeLabel,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlashcardCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const { cols, rows, gap } = getGridConfig(cardsPerPage);

  // Chunk selected letters into printable sheets
  const pages: AlphabetLetter[][] = [];
  for (let i = 0; i < selectedLetters.length; i += cardsPerPage) {
    pages.push(selectedLetters.slice(i, i + cardsPerPage));
  }
  if (pages.length === 0) {
    pages.push(['A']);
  }

  const pageCount = pages.length;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Sheet header & footer metrics within 36pt safe margin
  const headerH = 22;
  const footerH = 18;
  const cutX = innerX;
  const cutY = innerY + headerH + 2;
  const cutW = innerW;
  const cutH = innerH - headerH - footerH - 4;

  // Every card sits centered in an equal trim cell with gap / 2 margin on all 4 sides
  const cellW = cutW / cols;
  const cellH = cutH / rows;
  const cw = cellW - gap;
  const ch = cellH - gap;
  const gridX = cutX + gap / 2;
  const gridY = cutY + gap / 2;

  const vowelColor = colorScheme === 'us-ami' ? palette.blueInk : palette.redInk;
  const consonantColor = colorScheme === 'us-ami' ? palette.redInk : palette.blueInk;
  const vowelBorder = colorScheme === 'us-ami' ? palette.blueBorder : palette.redBorder;
  const consonantBorder = colorScheme === 'us-ami' ? palette.redBorder : palette.blueBorder;
  const vowelSoft = colorScheme === 'us-ami' ? palette.blueSoft : palette.redSoft;
  const consonantSoft = colorScheme === 'us-ami' ? palette.redSoft : palette.blueSoft;

  const vowelName =
    themeId === 'woodland-natural'
      ? colorScheme === 'us-ami'
        ? 'Sage'
        : 'Clay'
      : colorScheme === 'us-ami'
        ? 'Blue'
        : 'Red';
  const consonantName =
    themeId === 'woodland-natural'
      ? colorScheme === 'us-ami'
        ? 'Clay'
        : 'Sage'
      : colorScheme === 'us-ami'
        ? 'Red'
        : 'Blue';
  const conventionPrefix = colorScheme === 'us-ami' ? 'US / AMI' : 'EU / Intl';

  return (
    <>
      {pages.map((pageLetters, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const headerBaselineY = innerY + 14;
        const footerBaselineY = innerY + innerH - 4;
        const pageFirstLetter = pageLetters[0];
        const pageLastLetter = pageLetters[pageLetters.length - 1];
        const pageRangeLabel =
          pageFirstLetter === pageLastLetter
            ? pageFirstLetter
            : `${pageFirstLetter}–${pageLastLetter}`;

        return (
          <div
            key={`${paper.id}-${cardsPerPage}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`Montessori Alphabet Flashcards Maker (${pageRangeLabel}) - Page ${pageNumber} of ${pageCount}`}
            >
              {/* Full-bleed flat sheet background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Minimal Sheet Header */}
              <text
                x={innerX}
                y={headerBaselineY}
                fill={palette.neutralInk}
                fontFamily={palette.displayFont}
                fontSize={10.5}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {`Montessori Alphabet Flashcards Maker · ${pageRangeLabel}`}
              </text>

              {/* Right-aligned Montessori Color Key */}
              <g>
                <circle cx={innerX + innerW - 166} cy={headerBaselineY - 3} r={2.8} fill={vowelColor} />
                <text
                  x={innerX + innerW - 160}
                  y={headerBaselineY}
                  fill={palette.mutedFill}
                  fontFamily={palette.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {`Vowels (${vowelName})`}
                </text>
                <circle cx={innerX + innerW - 88} cy={headerBaselineY - 3} r={2.8} fill={consonantColor} />
                <text
                  x={innerX + innerW - 82}
                  y={headerBaselineY}
                  fill={palette.mutedFill}
                  fontFamily={palette.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {`Consonants (${consonantName})`}
                </text>
              </g>

              {/* Full Outer Perimeter & Internal Dashed Cut Guides */}
              {showCutGuides ? (
                <g>
                  {/* Outer perimeter dashed cut box (strictly within 36pt safe margin) */}
                  <rect
                    x={cutX}
                    y={cutY}
                    width={cutW}
                    height={cutH}
                    fill="none"
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.65}
                    strokeDasharray="3 3"
                  />

                  {/* Internal vertical cut guides */}
                  {Array.from({ length: cols - 1 }, (_, cIdx) => {
                    const lineX = cutX + (cIdx + 1) * cellW;
                    return (
                      <line
                        key={`vcut-${cIdx}`}
                        x1={lineX}
                        y1={cutY}
                        x2={lineX}
                        y2={cutY + cutH}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.65}
                        strokeDasharray="3 3"
                      />
                    );
                  })}

                  {/* Internal horizontal cut guides */}
                  {Array.from({ length: rows - 1 }, (_, rIdx) => {
                    const lineY = cutY + (rIdx + 1) * cellH;
                    return (
                      <line
                        key={`hcut-${rIdx}`}
                        x1={cutX}
                        y1={lineY}
                        x2={cutX + cutW}
                        y2={lineY}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.65}
                        strokeDasharray="3 3"
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Render Each Flashcard on This Page */}
              {pageLetters.map((letter, slotIndex) => {
                const entry = ALPHABET_BY_LETTER[letter];
                const col = slotIndex % cols;
                const row = Math.floor(slotIndex / cols);
                const cx = gridX + col * (cw + gap);
                const cy = gridY + row * (ch + gap);
                const cardCenterX = cx + cw / 2;

                const isVowel = entry.isVowel;
                const roleColor = isVowel ? vowelColor : consonantColor;
                const roleBorder = isVowel ? vowelBorder : consonantBorder;
                const roleSoft = isVowel ? vowelSoft : consonantSoft;
                const roleSecondary = isVowel ? consonantSoft : vowelSoft;

                const activePreset = getActivePreset(letter, wordVariants);
                const displayWord = activePreset.word;

                const displayGlyph = formatDisplayLetter(letter, letterCase);
                const indexText = String(entry.index).padStart(2, '0');

                const padX = Math.min(16, cw * 0.07);
                const padTop = Math.min(14, ch * 0.065);
                const metaY = cy + padTop + 5;
                const metaFontSize = cols === 3 ? 6.6 : 7.4;

                const contentTop = cy + padTop + (showTypeLabel ? 17 : 10);
                const contentBottom = cy + ch - padTop - 4;
                const contentH = contentBottom - contentTop;

                // Adaptive vertical proportions based on toggled elements
                let iconSize = 0;
                let iconX = 0;
                let iconY = 0;
                let letterFontSize = 48;
                let letterBaselineY = contentTop + contentH * 0.65;
                let wordY = contentTop + contentH * 0.92;

                if (showIcon && showWord) {
                  iconSize = Math.min(cw * 0.42, contentH * 0.39);
                  iconX = cardCenterX - iconSize / 2;
                  iconY = contentTop + (contentH * 0.41 - iconSize) / 2;
                  letterFontSize = Math.min(
                    cw * (letterCase === 'both' ? 0.33 : 0.41),
                    contentH * 0.31
                  );
                  letterBaselineY = contentTop + contentH * 0.74;
                  wordY = contentTop + contentH * 0.93;
                } else if (showIcon && !showWord) {
                  iconSize = Math.min(cw * 0.46, contentH * 0.44);
                  iconX = cardCenterX - iconSize / 2;
                  iconY = contentTop + (contentH * 0.47 - iconSize) / 2;
                  letterFontSize = Math.min(
                    cw * (letterCase === 'both' ? 0.37 : 0.47),
                    contentH * 0.37
                  );
                  letterBaselineY = contentTop + contentH * 0.85;
                } else if (!showIcon && showWord) {
                  letterFontSize = Math.min(
                    cw * (letterCase === 'both' ? 0.44 : 0.56),
                    contentH * 0.48
                  );
                  letterBaselineY = contentTop + contentH * 0.61;
                  wordY = contentTop + contentH * 0.88;
                } else {
                  letterFontSize = Math.min(
                    cw * (letterCase === 'both' ? 0.47 : 0.62),
                    contentH * 0.56
                  );
                  letterBaselineY = contentTop + contentH * 0.67;
                }

                // Auto-fit word font size so long custom words never overflow narrow cards
                const maxWordWidth = cw - padX * 2.2;
                const baseWordSize = Math.min(
                  cw * 0.11,
                  ch * 0.088,
                  cardsPerPage === 4 ? 21 : 16.5
                );
                const estimatedWordWidth = displayWord.length * baseWordSize * 0.58;
                const wordFontSize =
                  estimatedWordWidth > maxWordWidth
                    ? Math.max(9.5, (maxWordWidth / (displayWord.length * 0.58)))
                    : baseWordSize;

                // Phonics initial-letter highlight when word begins with the card's letter
                const matchesInitial =
                  displayWord.length > 0 &&
                  displayWord[0].toUpperCase() === letter;
                const wordLeadChar = matchesInitial ? displayWord[0] : '';
                const wordRest = matchesInitial ? displayWord.slice(1) : displayWord;

                // Writing baseline guide coordinates
                const guideX1 = cx + padX + 2;
                const guideX2 = cx + cw - padX - 2;
                const capLineY = letterBaselineY - letterFontSize * 0.72;
                const midLineY = letterBaselineY - letterFontSize * 0.48;
                const baseLineY = letterBaselineY + 1;

                const iconPalette: IconPalette = {
                  primary: roleColor,
                  secondary: roleSecondary,
                  accent: palette.accentFill,
                  ink: palette.neutralInk,
                  surface: palette.cardFill,
                  lineOnly: palette.iconLineOnly,
                };

                const iconScale = iconSize / 64;

                return (
                  <g key={letter}>
                    {/* Card Base */}
                    <rect
                      x={cx}
                      y={cy}
                      width={cw}
                      height={ch}
                      rx={palette.cardRadius}
                      ry={palette.cardRadius}
                      fill={palette.cardFill}
                      stroke={roleBorder}
                      strokeWidth={palette.cardStrokeWidth}
                    />

                    {/* Montessori Classic subtle top accent bar */}
                    {palette.topAccentBar ? (
                      <rect
                        x={cx + padX}
                        y={cy + 5.5}
                        width={cw - padX * 2}
                        height={2.6}
                        rx={1.3}
                        fill={roleColor}
                      />
                    ) : null}

                    {/* Classic Academy double hairline inset border */}
                    {palette.doubleInsetFrame ? (
                      <rect
                        x={cx + 4.5}
                        y={cy + 4.5}
                        width={cw - 9}
                        height={ch - 9}
                        rx={Math.max(0, palette.cardRadius - 2)}
                        ry={Math.max(0, palette.cardRadius - 2)}
                        fill="none"
                        stroke={palette.insetRuleStroke ?? roleBorder}
                        strokeWidth={0.65}
                      />
                    ) : null}

                    {/* Woodland Natural subtle soft inner frame */}
                    {!palette.doubleInsetFrame && palette.insetRuleStroke ? (
                      <rect
                        x={cx + 5}
                        y={cy + 5}
                        width={cw - 10}
                        height={ch - 10}
                        rx={Math.max(2, palette.cardRadius - 4)}
                        ry={Math.max(2, palette.cardRadius - 4)}
                        fill="none"
                        stroke={palette.insetRuleStroke}
                        strokeWidth={0.6}
                      />
                    ) : null}

                    {/* Card Top Micro Metadata Row */}
                    {showTypeLabel ? (
                      <g>
                        <circle
                          cx={cx + padX + 2.5}
                          cy={metaY - 2.4}
                          r={2.4}
                          fill={roleColor}
                        />
                        <text
                          x={cx + padX + 8}
                          y={metaY}
                          fill={palette.mutedFill}
                          fontFamily={palette.bodyFont}
                          fontSize={metaFontSize}
                          fontWeight={600}
                          letterSpacing={0.35}
                          dominantBaseline="alphabetic"
                        >
                          {isVowel ? 'Vowel' : 'Consonant'}
                        </text>
                      </g>
                    ) : null}

                    <text
                      x={cx + cw - padX}
                      y={metaY}
                      fill={palette.mutedFill}
                      fontFamily={palette.metaFont}
                      fontSize={metaFontSize}
                      fontWeight={400}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      {indexText}
                    </text>

                    {/* Vector Illustration Icon */}
                    {showIcon ? (
                      <g>
                        {/* Soft medallion backdrop on Pro themes (skip on Ink Saver) */}
                        {!palette.iconLineOnly ? (
                          <circle
                            cx={cardCenterX}
                            cy={iconY + iconSize / 2}
                            r={iconSize * 0.54}
                            fill={roleSoft}
                          />
                        ) : null}
                        <g
                          transform={`translate(${iconX.toFixed(2)}, ${iconY.toFixed(2)}) scale(${iconScale.toFixed(4)})`}
                        >
                          <AlphabetIcon
                            letter={letter}
                            iconId={activePreset.id}
                            palette={iconPalette}
                          />
                        </g>
                      </g>
                    ) : null}

                    {/* Optional 3-Line Montessori Writing Guidelines */}
                    {showBaseline ? (
                      <g>
                        <line
                          x1={guideX1}
                          y1={capLineY}
                          x2={guideX2}
                          y2={capLineY}
                          stroke={palette.guideStroke}
                          strokeWidth={0.65}
                        />
                        <line
                          x1={guideX1}
                          y1={midLineY}
                          x2={guideX2}
                          y2={midLineY}
                          stroke={palette.guideStroke}
                          strokeWidth={0.65}
                          strokeDasharray="2.5 2.5"
                        />
                        <line
                          x1={guideX1}
                          y1={baseLineY}
                          x2={guideX2}
                          y2={baseLineY}
                          stroke={roleBorder}
                          strokeWidth={0.85}
                        />
                      </g>
                    ) : null}

                    {/* Primary Montessori Dual-Color Display Letter */}
                    <text
                      x={cardCenterX}
                      y={letterBaselineY}
                      fill={roleColor}
                      fontFamily={palette.displayFont}
                      fontSize={Number(letterFontSize.toFixed(2))}
                      fontWeight={700}
                      letterSpacing={letterCase === 'both' ? 1.2 : 0}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {displayGlyph}
                    </text>

                    {/* Phonics Starter Word */}
                    {showWord ? (
                      <text
                        x={cardCenterX}
                        y={wordY}
                        fill={palette.wordFill}
                        fontFamily={palette.bodyFont}
                        fontSize={Number(wordFontSize.toFixed(2))}
                        fontWeight={600}
                        letterSpacing={0.3}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {matchesInitial ? (
                          <>
                            <tspan fill={roleColor} fontWeight={700}>
                              {wordLeadChar}
                            </tspan>
                            <tspan fill={palette.wordFill} fontWeight={600}>
                              {wordRest}
                            </tspan>
                          </>
                        ) : (
                          displayWord
                        )}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* Footer Metadata & Conditional Free-Tier Centered Watermark */}
              <text
                x={innerX}
                y={footerBaselineY}
                fill={palette.mutedFill}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                dominantBaseline="alphabetic"
              >
                {`${paper.shortLabel} · ${cardsPerPage} Cards/Sheet · ${conventionPrefix}`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerBaselineY}
                  fill="#94A3B8"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerBaselineY}
                fill={palette.neutralInk}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pageCount}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}

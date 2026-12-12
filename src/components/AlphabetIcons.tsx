import React from 'react';
import type { AlphabetLetter } from '../types/print';
import { renderAlternateIcon } from './AlternateIcons';

export interface IconPalette {
  primary: string;
  secondary: string;
  accent: string;
  ink: string;
  surface: string;
  lineOnly: boolean;
}

interface AlphabetIconProps {
  letter: AlphabetLetter;
  iconId?: string;
  palette: IconPalette;
}

/**
 * Pure-SVG flat geometric Montessori illustrations on a normalized 64 × 64 coordinate space.
 * Uses only explicit inline SVG attributes and flat fills/strokes (100% svg2pdf.js safe).
 */
export function AlphabetIcon({ letter, iconId, palette }: AlphabetIconProps): React.ReactElement {
  if (iconId) {
    const alternate = renderAlternateIcon(iconId, palette);
    if (alternate) {
      return alternate;
    }
  }

  const { primary, secondary, accent, ink, surface, lineOnly } = palette;
  const fPrimary = lineOnly ? surface : primary;
  const fSecondary = lineOnly ? surface : secondary;
  const fAccent = lineOnly ? surface : accent;
  const sMain = lineOnly ? ink : ink;
  const sAccent = lineOnly ? primary : ink;
  const sw = 2;

  switch (letter) {
    case 'A': // Apple
      return (
        <g>
          <path
            d="M32 20 C24 15, 13 21, 13 33 C13 46, 21 55, 28 55 C30 55, 31 53.5, 32 53.5 C33 53.5, 34 55, 36 55 C43 55, 51 46, 51 33 C51 21, 40 15, 32 20 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M32 20 C32 14, 34 10, 38 8"
            fill="none"
            stroke={sMain}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path
            d="M34 15 C38 9, 46 9, 48 14 C44 18, 38 18, 34 15 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <path
            d="M21 29 C19.5 32, 19.5 37, 21.5 40"
            fill="none"
            stroke={lineOnly ? primary : surface}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );

    case 'B': // Ball
      return (
        <g>
          <circle cx={32} cy={32} r={21} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <path
            d="M32 11 C22 18, 22 46, 32 53 C42 46, 42 18, 32 11 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M12.5 24 C20 28, 44 28, 51.5 24"
            fill="none"
            stroke={sMain}
            strokeWidth={1.6}
          />
          <circle cx={32} cy={32} r={4.5} fill={fAccent} stroke={sMain} strokeWidth={1.7} />
        </g>
      );

    case 'C': // Cat
      return (
        <g>
          <polygon
            points="16,28 14,12 27,20"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="48,28 50,12 37,20"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <ellipse cx={32} cy={35} rx={19} ry={16} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <circle cx={24.5} cy={32} r={2.2} fill={sMain} />
          <circle cx={39.5} cy={32} r={2.2} fill={sMain} />
          <polygon points="29,37 35,37 32,40.5" fill={fPrimary} stroke={sMain} strokeWidth={1.3} strokeLinejoin="round" />
          <path
            d="M27.5 43.5 C29.5 45.5, 31 44.5, 32 42.5 C33 44.5, 34.5 45.5, 36.5 43.5"
            fill="none"
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <line x1={11} y1={35} x2={20} y2={36.5} stroke={sMain} strokeWidth={1.5} strokeLinecap="round" />
          <line x1={11} y1={40.5} x2={20} y2={39.5} stroke={sMain} strokeWidth={1.5} strokeLinecap="round" />
          <line x1={53} y1={35} x2={44} y2={36.5} stroke={sMain} strokeWidth={1.5} strokeLinecap="round" />
          <line x1={53} y1={40.5} x2={44} y2={39.5} stroke={sMain} strokeWidth={1.5} strokeLinecap="round" />
        </g>
      );

    case 'D': // Duck
      return (
        <g>
          <path
            d="M14 37 C14 47, 22 52, 34 52 C45 52, 51 46, 51 39 C51 35, 48 33, 44 33 L36 33 C36 27, 32 23, 27 23 C22 23, 18 27, 18 32 C18 34, 15 35, 14 37 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={27} cy={23} r={8.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <path
            d="M19 23 L10 25 C10 27.5, 14 29, 19.5 27.5 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <circle cx={25.5} cy={21.5} r={1.8} fill={sMain} />
          <path
            d="M27 38 C32 36, 40 37, 43 41 C38 45, 31 45, 27 42"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 55 C16 53, 21 57, 26 55 C31 53, 36 57, 41 55 C46 53, 50 56, 54 55"
            fill="none"
            stroke={sAccent}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        </g>
      );

    case 'E': // Egg in cup
      return (
        <g>
          <path
            d="M32 10 C22 10, 17 24, 17 34 C17 44, 24 49, 32 49 C40 49, 47 44, 47 34 C47 24, 42 10, 32 10 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
          />
          <circle cx={26} cy={22} r={2.2} fill={lineOnly ? 'none' : primary} stroke={lineOnly ? primary : 'none'} strokeWidth={1.4} />
          <circle cx={38} cy={26} r={2.8} fill={lineOnly ? 'none' : accent} stroke={lineOnly ? ink : 'none'} strokeWidth={1.4} />
          <circle cx={30} cy={31} r={1.8} fill={lineOnly ? 'none' : primary} stroke={lineOnly ? primary : 'none'} strokeWidth={1.4} />
          <path
            d="M16 37 L48 37 L44 48 C42 52, 22 52, 20 48 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={23} y1={54} x2={41} y2={54} stroke={sMain} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={32} y1={50} x2={32} y2={54} stroke={sMain} strokeWidth={2.4} />
        </g>
      );

    case 'F': // Fish
      return (
        <g>
          <polygon
            points="44,32 55,21 53,32 55,43"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M11 32 C16 20, 35 18, 46 32 C35 46, 16 44, 11 32 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M27 21 C31 15, 37 16, 39 23"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <path
            d="M26 24 C29 29, 29 35, 26 40"
            fill="none"
            stroke={lineOnly ? ink : surface}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <circle cx={20} cy={30} r={2.1} fill={lineOnly ? ink : surface} />
          <circle cx={14} cy={19} r={2.2} fill="none" stroke={sAccent} strokeWidth={1.5} />
          <circle cx={19} cy={14} r={1.4} fill="none" stroke={sAccent} strokeWidth={1.4} />
        </g>
      );

    case 'G': // Grapes
      return (
        <g>
          <path
            d="M32 10 L32 20"
            fill="none"
            stroke={sMain}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path
            d="M32 15 C37 9, 45 10, 47 15 C42 19, 36 18, 32 15 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <circle cx={24} cy={25} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={32} cy={25} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={40} cy={25} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={28} cy={35.5} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={36} cy={35.5} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={32} cy={46} r={6.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
        </g>
      );

    case 'H': // House
      return (
        <g>
          <rect x={41} y={13} width={6} height={13} fill={fAccent} stroke={sMain} strokeWidth={1.8} />
          <rect x={16} y={29} width={32} height={24} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <polygon
            points="10,31 32,12 54,31"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M27 53 L27 40 C27 37, 37 37, 37 40 L37 53 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={1.8}
          />
          <circle cx={34.5} cy={45.5} r={1.1} fill={sMain} />
          <rect x={19.5} y={35} width={5.5} height={5.5} fill={surface} stroke={sMain} strokeWidth={1.4} />
          <rect x={39} y={35} width={5.5} height={5.5} fill={surface} stroke={sMain} strokeWidth={1.4} />
        </g>
      );

    case 'I': // Igloo
      return (
        <g>
          <path
            d="M11 49 C11 26, 20 16, 32 16 C44 16, 53 26, 53 49 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={14} y1={35} x2={50} y2={35} stroke={sMain} strokeWidth={1.5} />
          <line x1={18} y1={25} x2={46} y2={25} stroke={sMain} strokeWidth={1.5} />
          <line x1={32} y1={16} x2={32} y2={25} stroke={sMain} strokeWidth={1.5} />
          <line x1={23} y1={25} x2={23} y2={35} stroke={sMain} strokeWidth={1.5} />
          <line x1={41} y1={25} x2={41} y2={35} stroke={sMain} strokeWidth={1.5} />
          <path
            d="M24 49 L24 38 C24 33, 40 33, 40 38 L40 49 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
          />
          <line x1={8} y1={49} x2={56} y2={49} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'J': // Jam jar
      return (
        <g>
          <rect
            x={18}
            y={22}
            width={28}
            height={31}
            rx={6}
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
          />
          <rect
            x={16}
            y={14}
            width={32}
            height={8}
            rx={3}
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
          />
          <line x1={23} y1={14} x2={23} y2={22} stroke={sMain} strokeWidth={1.4} />
          <line x1={32} y1={14} x2={32} y2={22} stroke={sMain} strokeWidth={1.4} />
          <line x1={41} y1={14} x2={41} y2={22} stroke={sMain} strokeWidth={1.4} />
          <rect
            x={22}
            y={30}
            width={20}
            height={14}
            rx={2.5}
            fill={surface}
            stroke={sMain}
            strokeWidth={1.6}
          />
          <circle cx={32} cy={37} r={3.5} fill={fPrimary} stroke={sMain} strokeWidth={1.3} />
        </g>
      );

    case 'K': // Kite
      return (
        <g>
          <polygon
            points="32,9 48,26 32,45 16,26"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="32,9 48,26 32,26"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <polygon
            points="32,26 16,26 32,45"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <line x1={32} y1={9} x2={32} y2={45} stroke={sMain} strokeWidth={1.6} />
          <line x1={16} y1={26} x2={48} y2={26} stroke={sMain} strokeWidth={1.6} />
          <path
            d="M32 45 C32 51, 38 51, 38 56 C38 58, 43 58, 46 56"
            fill="none"
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <polygon points="34,50 40,48 40,52" fill={fPrimary} stroke={sMain} strokeWidth={1.2} />
        </g>
      );

    case 'L': // Leaf
      return (
        <g>
          <path
            d="M15 49 C15 26, 28 13, 49 13 C49 34, 38 49, 15 49 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M12 52 L44 19"
            fill="none"
            stroke={lineOnly ? ink : surface}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <line x1={25} y1={39} x2={24} y2={29} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={25} y1={39} x2={35} y2={38} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={34} y1={29} x2={33} y2={21} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={34} y1={29} x2={42} y2={28} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );

    case 'M': // Moon & Stars
      return (
        <g>
          <path
            d="M38 13 C25 13, 15 22, 15 34 C15 46, 25 54, 37 54 C43 54, 48 51.5, 51 47.5 C40 49, 30 42, 30 31 C30 23, 33.5 17, 38 13 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="46,16 48,21 53,23 48,25 46,30 44,25 39,23 44,21"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          <polygon
            points="51,33 52.3,36 55.3,37.3 52.3,38.6 51,41.6 49.7,38.6 46.7,37.3 49.7,36"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'N': // Nest with eggs
      return (
        <g>
          <ellipse cx={25} cy={29} rx={5.5} ry={7.5} fill={fSecondary} stroke={sMain} strokeWidth={1.8} />
          <ellipse cx={39} cy={29} rx={5.5} ry={7.5} fill={fSecondary} stroke={sMain} strokeWidth={1.8} />
          <ellipse cx={32} cy={27} rx={6} ry={8} fill={fAccent} stroke={sMain} strokeWidth={1.8} />
          <path
            d="M11 34 C11 47, 20 53, 32 53 C44 53, 53 47, 53 34 C46 37, 18 37, 11 34 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={16} y1={41} x2={34} y2={45} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={26} y1={47} x2={47} y2={40} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={20} y1={48} x2={41} y2={48} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );

    case 'O': // Owl
      return (
        <g>
          <path
            d="M18 22 L16 12 L25 18 C29 17, 35 17, 39 18 L48 12 L46 22 C50 28, 50 42, 44 49 C40 53, 24 53, 20 49 C14 42, 14 28, 18 22 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <ellipse cx={32} cy={43} rx={10} ry={8} fill={fSecondary} stroke={sMain} strokeWidth={1.5} />
          <circle cx={25.5} cy={29} r={6} fill={surface} stroke={sMain} strokeWidth={1.8} />
          <circle cx={38.5} cy={29} r={6} fill={surface} stroke={sMain} strokeWidth={1.8} />
          <circle cx={25.5} cy={29} r={2.3} fill={sMain} />
          <circle cx={38.5} cy={29} r={2.3} fill={sMain} />
          <polygon points="29.5,33.5 34.5,33.5 32,38.5" fill={fAccent} stroke={sMain} strokeWidth={1.4} strokeLinejoin="round" />
          <line x1={26} y1={52} x2={24} y2={56} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
          <line x1={38} y1={52} x2={40} y2={56} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'P': // Pear
      return (
        <g>
          <path
            d="M32 18 C27 18, 24 22, 23 28 C22 33, 16 37, 16 44 C16 51, 23 55, 32 55 C41 55, 48 51, 48 44 C48 37, 42 33, 41 28 C40 22, 37 18, 32 18 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M32 18 C32 13, 34 10, 37 9"
            fill="none"
            stroke={sMain}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path
            d="M34 14 C38 9, 45 9, 47 14 C43 17, 37 17, 34 14 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <path
            d="M23 41 C22 45, 24 48, 27 49"
            fill="none"
            stroke={lineOnly ? primary : surface}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );

    case 'Q': // Queen Crown
      return (
        <g>
          <polygon
            points="13,46 10,23 23,33 32,17 41,33 54,23 51,46"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <rect x={13} y={44} width={38} height={7} rx={2} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <circle cx={10} cy={20} r={2.8} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
          <circle cx={32} cy={14} r={3.2} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
          <circle cx={54} cy={20} r={2.8} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
          <circle cx={32} cy={47.5} r={1.8} fill={surface} />
          <circle cx={22} cy={47.5} r={1.5} fill={surface} />
          <circle cx={42} cy={47.5} r={1.5} fill={surface} />
        </g>
      );

    case 'R': // Rainbow
      return (
        <g>
          <path
            d="M12 45 A20 20 0 0 1 52 45"
            fill="none"
            stroke={lineOnly ? primary : primary}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          <path
            d="M18 45 A14 14 0 0 1 46 45"
            fill="none"
            stroke={lineOnly ? ink : accent}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M24 45 A8 8 0 0 1 40 45"
            fill="none"
            stroke={lineOnly ? primary : secondary}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <path
            d="M9 48 C9 44, 13 42, 16 43 C18 40, 23 41, 24 44 C26 44, 28 46, 28 48 C28 50.5, 26 52, 23 52 L13 52 C10.5 52, 9 50.5, 9 48 Z"
            fill={surface}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M36 48 C36 45, 38 43, 41 44 C42.5 41, 47 40.5, 49 43 C52 42.5, 55 44.5, 55 48 C55 50.5, 53 52, 50.5 52 L40.5 52 C38 52, 36 50.5, 36 48 Z"
            fill={surface}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'S': // Sun
      return (
        <g>
          <circle cx={32} cy={32} r={12.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <line x1={32} y1={9} x2={32} y2={15} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={32} y1={49} x2={32} y2={55} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={9} y1={32} x2={15} y2={32} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={49} y1={32} x2={55} y2={32} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={15.7} y1={15.7} x2={20} y2={20} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={44} y1={44} x2={48.3} y2={48.3} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={48.3} y1={15.7} x2={44} y2={20} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={20} y1={44} x2={15.7} y2={48.3} stroke={sAccent} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      );

    case 'T': // Tree
      return (
        <g>
          <rect x={28} y={36} width={8} height={18} rx={1.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={22} cy={30} r={10} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <circle cx={42} cy={30} r={10} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <circle cx={32} cy={21} r={11.5} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <path
            d="M32 39 L32 28 M32 34 L26 29 M32 33 L38 29"
            fill="none"
            stroke={lineOnly ? ink : surface}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <line x1={18} y1={54} x2={46} y2={54} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'U': // Umbrella
      return (
        <g>
          <path
            d="M11 34 C11 19, 20 13, 32 13 C44 13, 53 19, 53 34 C49 31, 44 31, 42 34 C38 31, 35 31, 32 34 C29 31, 26 31, 22 34 C20 31, 15 31, 11 34 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M32 13 C26 17, 23 24, 22 34 M32 13 C38 17, 41 24, 42 34"
            fill="none"
            stroke={lineOnly ? ink : surface}
            strokeWidth={1.5}
          />
          <line x1={32} y1={9} x2={32} y2={13} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <path
            d="M32 34 L32 49 C32 54, 39 54, 39 49"
            fill="none"
            stroke={sMain}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>
      );

    case 'V': // Van
      return (
        <g>
          <path
            d="M10 43 L10 26 C10 22, 13 20, 17 20 L39 20 C43 20, 46 22, 48 26 L53 33 C54.5 35, 55 37, 55 39 L55 43 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <rect x={15} y={24} width={14} height={9} rx={1.5} fill={surface} stroke={sMain} strokeWidth={1.6} />
          <path
            d="M33 24 L42 24 L47 33 L33 33 Z"
            fill={surface}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <line x1={10} y1={37} x2={54} y2={37} stroke={lineOnly ? ink : fAccent} strokeWidth={1.8} />
          <circle cx={21} cy={44} r={5.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <circle cx={21} cy={44} r={1.8} fill={sMain} />
          <circle cx={44} cy={44} r={5.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <circle cx={44} cy={44} r={1.8} fill={sMain} />
        </g>
      );

    case 'W': // Whale
      return (
        <g>
          <path
            d="M12 39 C12 27, 22 22, 34 23 C42 24, 46 31, 47 37 C50 35, 51 31, 52 27 C55 29, 56 33, 53 36 C56 37, 57 40, 54 42 C50 42, 47 41, 45 43 C41 48, 33 50, 24 50 C16 50, 12 46, 12 39 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M14 43 C19 42, 26 43, 30 49"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.5}
          />
          <circle cx={20} cy={35} r={2} fill={lineOnly ? ink : surface} />
          <path
            d="M27 22 L27 14 C27 11, 22 10, 20 13 M27 14 C27 11, 32 10, 34 13"
            fill="none"
            stroke={sAccent}
            strokeWidth={1.9}
            strokeLinecap="round"
          />
        </g>
      );

    case 'X': // Xylophone
      return (
        <g>
          <line x1={12} y1={28} x2={52} y2={31} stroke={sMain} strokeWidth={2.5} />
          <line x1={12} y1={43} x2={52} y2={40} stroke={sMain} strokeWidth={2.5} />
          <rect x={12} y={16} width={6.5} height={36} rx={2.5} fill={fPrimary} stroke={sMain} strokeWidth={1.7} />
          <rect x={21} y={19} width={6.5} height={31} rx={2.5} fill={fAccent} stroke={sMain} strokeWidth={1.7} />
          <rect x={30} y={22} width={6.5} height={26} rx={2.5} fill={fSecondary} stroke={sMain} strokeWidth={1.7} />
          <rect x={39} y={25} width={6.5} height={21} rx={2.5} fill={fPrimary} stroke={sMain} strokeWidth={1.7} />
          <rect x={48} y={28} width={6} height={16} rx={2.5} fill={fAccent} stroke={sMain} strokeWidth={1.7} />
          <circle cx={15.25} cy={22} r={1.1} fill={sMain} />
          <circle cx={24.25} cy={24.5} r={1.1} fill={sMain} />
          <circle cx={33.25} cy={27} r={1.1} fill={sMain} />
          <circle cx={42.25} cy={29.5} r={1.1} fill={sMain} />
          <circle cx={51} cy={32} r={1.1} fill={sMain} />
          <line x1={38} y1={13} x2={52} y2={21} stroke={sMain} strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={37} cy={12.5} r={2.6} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
        </g>
      );

    case 'Y': // Yarn ball
      return (
        <g>
          <line x1={14} y1={14} x2={49} y2={49} stroke={sMain} strokeWidth={2.1} strokeLinecap="round" />
          <circle cx={13} cy={13} r={2.4} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
          <line x1={50} y1={14} x2={15} y2={49} stroke={sMain} strokeWidth={2.1} strokeLinecap="round" />
          <circle cx={51} cy={13} r={2.4} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
          <circle cx={32} cy={34} r={16.5} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <path
            d="M19 25 C26 29, 36 29, 45 25 M16.5 34 C25 38, 39 38, 47.5 34 M20 44 C28 40, 38 40, 44 44"
            fill="none"
            stroke={lineOnly ? ink : surface}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <path
            d="M32 50.5 C32 55, 42 56, 51 53"
            fill="none"
            stroke={sAccent}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );

    case 'Z': // Zebra head
      return (
        <g>
          <polygon points="22,19 20,10 28,15" fill={fSecondary} stroke={sMain} strokeWidth={1.8} strokeLinejoin="round" />
          <polygon points="36,16 39,10 42,18" fill={fSecondary} stroke={sMain} strokeWidth={1.8} strokeLinejoin="round" />
          <path
            d="M18 53 L21 21 C23 15, 34 14, 41 18 L51 29 C53 32, 51 37, 46 37 L38 35 L39 53 Z"
            fill={surface}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M18 22 C14 25, 14 34, 17 38"
            fill="none"
            stroke={sMain}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <line x1={21} y1={27} x2={31} y2={25} stroke={sAccent} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={20} y1={35} x2={33} y2={33} stroke={sAccent} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={19.5} y1={43} x2={34} y2={41} stroke={sAccent} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={22} y1={49} x2={36} y2={48} stroke={sAccent} strokeWidth={2.6} strokeLinecap="round" />
          <circle cx={37} cy={24} r={1.9} fill={sMain} />
          <circle cx={47} cy={32} r={1.2} fill={sMain} />
        </g>
      );
  }
}

import React from 'react';
import type { IconPalette } from './AlphabetIcons';

/**
 * Set 2: 26 alternate pure-SVG flat geometric Montessori illustrations (64 × 64 coordinate space).
 * Strictly explicit inline SVG attributes only (100% svg2pdf.js safe).
 */
export function renderAlternateIcon(
  iconId: string,
  palette: IconPalette
): React.ReactElement | null {
  const { primary, secondary, accent, ink, surface, lineOnly } = palette;
  const fPrimary = lineOnly ? surface : primary;
  const fSecondary = lineOnly ? surface : secondary;
  const fAccent = lineOnly ? surface : accent;
  const sMain = ink;
  const sAccent = lineOnly ? primary : ink;
  const sw = 2;

  switch (iconId) {
    case 'acorn':
      return (
        <g>
          <path
            d="M32 9 C32 13, 33 15, 35 16"
            fill="none"
            stroke={sMain}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <path
            d="M17 28 C17 42, 23 50, 32 54 C41 50, 47 42, 47 28 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M13 28 C13 18, 21 15, 32 15 C43 15, 51 18, 51 28 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={21} y1={17} x2={25} y2={28} stroke={lineOnly ? ink : surface} strokeWidth={1.4} />
          <line x1={31} y1={15.5} x2={35} y2={28} stroke={lineOnly ? ink : surface} strokeWidth={1.4} />
          <line x1={41} y1={17} x2={44} y2={28} stroke={lineOnly ? ink : surface} strokeWidth={1.4} />
          <line x1={16} y1={22} x2={48} y2={22} stroke={lineOnly ? ink : surface} strokeWidth={1.3} />
        </g>
      );

    case 'boat':
      return (
        <g>
          <line x1={32} y1={10} x2={32} y2={40} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <polygon
            points="32,12 50,36 32,36"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="30,17 16,36 30,36"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M11 40 L53 40 L47 50 L17 50 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M9 54 C14 51.5, 19 56, 24 54 C29 51.5, 34 56, 39 54 C44 51.5, 49 56, 55 54"
            fill="none"
            stroke={sAccent}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </g>
      );

    case 'car':
      return (
        <g>
          <path
            d="M18 32 L23 20 C24.5 18, 27 17, 30 17 L38 17 C41 17, 43.5 18.5, 45 21 L50 32 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M10 43 L10 34 C10 31.5, 12 30, 15 30 L50 30 C53 30, 55 32, 55 35 L55 43 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={33} y1={17} x2={33} y2={30} stroke={sMain} strokeWidth={1.8} />
          <circle cx={21} cy={44} r={5.8} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={21} cy={44} r={2} fill={sMain} />
          <circle cx={44} cy={44} r={5.8} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={44} cy={44} r={2} fill={sMain} />
        </g>
      );

    case 'drum':
      return (
        <g>
          <line x1={16} y1={11} x2={44} y2={26} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={15} cy={11} r={2.8} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
          <line x1={48} y1={11} x2={20} y2={26} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={49} cy={11} r={2.8} fill={fPrimary} stroke={sMain} strokeWidth={1.5} />
          <rect x={14} y={27} width={36} height={24} rx={3} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <ellipse cx={32} cy={27} rx={18} ry={5.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <polyline
            points="15,32 23,49 32,33 41,49 49,32"
            fill="none"
            stroke={lineOnly ? ink : fAccent}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'envelope':
      return (
        <g>
          <rect x={10} y={18} width={44} height={30} rx={3.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <polyline
            points="11,47 26,33"
            fill="none"
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <polyline
            points="53,47 38,33"
            fill="none"
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <polygon
            points="11,19 32,36 53,19"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={32} cy={35} r={4.5} fill={fPrimary} stroke={sMain} strokeWidth={1.6} />
        </g>
      );

    case 'flower':
      return (
        <g>
          <line x1={32} y1={34} x2={32} y2={55} stroke={sMain} strokeWidth={2.4} strokeLinecap="round" />
          <path
            d="M32 47 C24 46, 20 42, 21 38 C26 38, 30 41, 32 47 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <path
            d="M32 49 C40 48, 44 44, 43 40 C38 40, 34 43, 32 49 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <circle cx={32} cy={15} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={42} cy={20.5} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={42} cy={31.5} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={32} cy={37} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={22} cy={31.5} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={22} cy={20.5} r={6.2} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={32} cy={26} r={6.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
        </g>
      );

    case 'gift':
      return (
        <g>
          <path
            d="M32 20 C24 19, 20 12, 25 10 C29 8.5, 32 14, 32 20 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M32 20 C40 19, 44 12, 39 10 C35 8.5, 32 14, 32 20 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <rect x={15} y={29} width={34} height={24} rx={2.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <rect x={12} y={20} width={40} height={9.5} rx={2.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <rect x={28.5} y={20} width={7} height={33} fill={fPrimary} stroke={sMain} strokeWidth={1.7} />
        </g>
      );

    case 'hat':
      return (
        <g>
          <path
            d="M19 41 C19 24, 23 17, 32 17 C41 17, 45 24, 45 41 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M19.3 35 L44.7 35 L45 41 L19 41 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.7}
          />
          <ellipse cx={32} cy={42} rx={23} ry={6.5} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <path
            d="M19 41 C24 43.5, 40 43.5, 45 41"
            fill="none"
            stroke={sMain}
            strokeWidth={1.8}
          />
        </g>
      );

    case 'ice-cream':
      return (
        <g>
          <polygon
            points="21,31 43,31 32,55"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={25} y1={31} x2={34} y2={49} stroke={sMain} strokeWidth={1.2} />
          <line x1={39} y1={31} x2={30} y2={49} stroke={sMain} strokeWidth={1.2} />
          <line x1={24} y1={39} x2={40} y2={39} stroke={sMain} strokeWidth={1.2} />
          <circle cx={26} cy={27} r={7.5} fill={fSecondary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={38} cy={27} r={7.5} fill={fSecondary} stroke={sMain} strokeWidth={1.8} />
          <circle cx={32} cy={20} r={8.5} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <circle cx={32} cy={10.5} r={3.2} fill={fAccent} stroke={sMain} strokeWidth={1.6} />
        </g>
      );

    case 'jet':
      return (
        <g>
          <path
            d="M32 10 C35.5 10, 37.5 15, 37.5 23 L54 35 L54 40 L37.5 34.5 L37.5 46 L44 51 L44 54 L32 50.5 L20 54 L20 51 L26.5 46 L26.5 34.5 L10 40 L10 35 L26.5 23 C26.5 15, 28.5 10, 32 10 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <ellipse cx={32} cy={20} rx={2.5} ry={4.5} fill={surface} stroke={sMain} strokeWidth={1.5} />
          <line x1={32} y1={28} x2={32} y2={45} stroke={lineOnly ? ink : surface} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );

    case 'key':
      return (
        <g>
          <circle cx={22} cy={24} r={12} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={22} cy={24} r={5} fill={surface} stroke={sMain} strokeWidth={1.8} />
          <path
            d="M30.5 32.5 L51 53 L47 56 L42 51 L39 54 L35 50 L38 47 L26.5 35.5"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'lamp':
      return (
        <g>
          <line x1={32} y1={32} x2={32} y2={49} stroke={sMain} strokeWidth={3} />
          <path
            d="M21 53 C21 48, 25 47, 32 47 C39 47, 43 48, 43 53 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="21,13 43,13 51,33 13,33"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={39} y1={33} x2={39} y2={41} stroke={sMain} strokeWidth={1.6} strokeLinecap="round" />
          <circle cx={39} cy={42.5} r={2} fill={fSecondary} stroke={sMain} strokeWidth={1.4} />
        </g>
      );

    case 'mushroom':
      return (
        <g>
          <path
            d="M25 33 L24 50 C24 53, 27 54, 32 54 C37 54, 40 53, 40 50 L39 33 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M11 35 C11 19, 20 11, 32 11 C44 11, 53 19, 53 35 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={24} cy={23} r={3.8} fill={surface} stroke={lineOnly ? ink : 'none'} strokeWidth={1.4} />
          <circle cx={39} cy={21} r={3} fill={surface} stroke={lineOnly ? ink : 'none'} strokeWidth={1.4} />
          <circle cx={34} cy={29.5} r={2.8} fill={surface} stroke={lineOnly ? ink : 'none'} strokeWidth={1.4} />
        </g>
      );

    case 'notebook':
      return (
        <g>
          <rect x={16} y={11} width={34} height={42} rx={3.5} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <rect x={23} y={18} width={20} height={11} rx={2} fill={surface} stroke={sMain} strokeWidth={1.6} />
          <line x1={26.5} y1={22} x2={39.5} y2={22} stroke={sMain} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={26.5} y1={25.5} x2={36} y2={25.5} stroke={sMain} strokeWidth={1.4} strokeLinecap="round" />
          <rect x={12} y={16} width={7} height={3.5} rx={1.7} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
          <rect x={12} y={25} width={7} height={3.5} rx={1.7} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
          <rect x={12} y={34} width={7} height={3.5} rx={1.7} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
          <rect x={12} y={43} width={7} height={3.5} rx={1.7} fill={fAccent} stroke={sMain} strokeWidth={1.5} />
        </g>
      );

    case 'orange':
      return (
        <g>
          <circle cx={32} cy={32} r={21} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <circle cx={32} cy={32} r={16.5} fill={surface} stroke={sMain} strokeWidth={1.4} />
          <circle cx={32} cy={32} r={14} fill={fAccent} stroke="none" />
          <line x1={32} y1={17} x2={32} y2={47} stroke={lineOnly ? ink : surface} strokeWidth={2.2} />
          <line x1={19} y1={24.5} x2={45} y2={39.5} stroke={lineOnly ? ink : surface} strokeWidth={2.2} />
          <line x1={45} y1={24.5} x2={19} y2={39.5} stroke={lineOnly ? ink : surface} strokeWidth={2.2} />
          <circle cx={32} cy={32} r={2.8} fill={surface} stroke={lineOnly ? ink : 'none'} strokeWidth={1.4} />
        </g>
      );

    case 'pencil':
      return (
        <g>
          <polygon
            points="43,12 52,21 25,48 16,39"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="43,12 49,6 58,15 52,21"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="16,39 25,48 11,53"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon points="13.5,46 18,50.5 11,53" fill={sMain} />
          <line x1={40} y1={15} x2={49} y2={24} stroke={sMain} strokeWidth={2} />
          <line x1={21} y1={43} x2={44} y2={20} stroke={sMain} strokeWidth={1.3} />
        </g>
      );

    case 'quilt':
      return (
        <g>
          <rect x={12} y={12} width={40} height={40} rx={3} fill={surface} stroke={sMain} strokeWidth={sw} />
          <rect x={12} y={12} width={20} height={20} fill={fPrimary} stroke={sMain} strokeWidth={1.6} />
          <rect x={32} y={12} width={20} height={20} fill={fSecondary} stroke={sMain} strokeWidth={1.6} />
          <rect x={12} y={32} width={20} height={20} fill={fAccent} stroke={sMain} strokeWidth={1.6} />
          <rect x={32} y={32} width={20} height={20} fill={fPrimary} stroke={sMain} strokeWidth={1.6} />
          <polygon
            points="32,21 43,32 32,43 21,32"
            fill={surface}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <circle cx={32} cy={32} r={3} fill={fAccent} stroke={sMain} strokeWidth={1.4} />
        </g>
      );

    case 'rocket':
      return (
        <g>
          <polygon points="22,36 12,45 19,49 25,44" fill={fPrimary} stroke={sMain} strokeWidth={1.8} strokeLinejoin="round" />
          <polygon points="42,36 52,45 45,49 39,44" fill={fPrimary} stroke={sMain} strokeWidth={1.8} strokeLinejoin="round" />
          <path
            d="M32 9 C24 16, 21 26, 22 44 L42 44 C43 26, 40 16, 32 9 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M26 17 C29.5 18.5, 34.5 18.5, 38 17 C36 13, 34 10.5, 32 9 C30 10.5, 28 13, 26 17 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.6}
          />
          <circle cx={32} cy={28} r={5} fill={surface} stroke={sMain} strokeWidth={1.8} />
          <path
            d="M27 44 L32 56 L37 44 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'star':
      return (
        <g>
          <polygon
            points="32,9 38.5,23 54,25 42.5,35.5 45.5,51 32,43.5 18.5,51 21.5,35.5 10,25 25.5,23"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="32,20 35,27 42.5,28 37,33 38.5,40.5 32,37 25.5,40.5 27,33 21.5,28 29,27"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'tent':
      return (
        <g>
          <line x1={27} y1={11} x2={37} y2={22} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
          <line x1={37} y1={11} x2={27} y2={22} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
          <polygon
            points="10,51 32,16 54,51"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="23,51 32,32 41,51"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <line x1={32} y1={32} x2={32} y2={51} stroke={sMain} strokeWidth={1.6} />
          <line x1={8} y1={51} x2={56} y2={51} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'ukulele':
      return (
        <g>
          <line x1={37} y1={27} x2={51} y2={13} stroke={sMain} strokeWidth={5} strokeLinecap="round" />
          <polygon points="48,10 54,16 57,11 53,7" fill={fPrimary} stroke={sMain} strokeWidth={1.6} strokeLinejoin="round" />
          <circle cx={23} cy={41} r={12.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={33} cy={31} r={8.5} fill={fAccent} stroke={sMain} strokeWidth={sw} />
          <circle cx={29} cy={35} r={4} fill={fPrimary} stroke={sMain} strokeWidth={1.6} />
          <line x1={19} y1={42} x2={24} y2={47} stroke={sMain} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={21.5} y1={44.5} x2={49} y2={15} stroke={lineOnly ? ink : surface} strokeWidth={1.2} />
        </g>
      );

    case 'vase':
      return (
        <g>
          <line x1={32} y1={19} x2={32} y2={30} stroke={sMain} strokeWidth={2} />
          <path
            d="M25 14 C25 22, 32 23, 32 23 C32 23, 39 22, 39 14 L35.5 17 L32 12 L28.5 17 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <path
            d="M23 28 L41 28 L38 34 C44 37, 45 45, 41 53 L23 53 C19 45, 20 37, 26 34 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={22} y1={43} x2={42} y2={43} stroke={lineOnly ? ink : surface} strokeWidth={1.8} />
        </g>
      );

    case 'watermelon':
      return (
        <g>
          <path
            d="M9 26 A23 23 0 0 0 55 26 Z"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M14 26 A18 18 0 0 0 50 26 Z"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <circle cx={23} cy={31.5} r={1.8} fill={sMain} />
          <circle cx={32} cy={36.5} r={1.8} fill={sMain} />
          <circle cx={41} cy={31.5} r={1.8} fill={sMain} />
          <circle cx={28} cy={30} r={1.6} fill={sMain} />
          <circle cx={36} cy={30} r={1.6} fill={sMain} />
        </g>
      );

    case 'x-ray':
      return (
        <g>
          <rect x={13} y={11} width={38} height={42} rx={4} fill={fPrimary} stroke={sMain} strokeWidth={sw} />
          <line x1={32} y1={17} x2={32} y2={47} stroke={lineOnly ? ink : surface} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M20 22 C24 20, 28 20, 32 22 C36 20, 40 20, 44 22" fill="none" stroke={lineOnly ? ink : surface} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M19 30 C24 28, 28 28, 32 30 C36 28, 40 28, 45 30" fill="none" stroke={lineOnly ? ink : surface} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M21 38 C25 36.5, 28.5 36.5, 32 38 C35.5 36.5, 39 36.5, 43 38" fill="none" stroke={lineOnly ? ink : surface} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M24 45 C27 44, 37 44, 40 45" fill="none" stroke={lineOnly ? ink : surface} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'yacht':
      return (
        <g>
          <line x1={34} y1={10} x2={34} y2={38} stroke={sMain} strokeWidth={2} strokeLinecap="round" />
          <polygon
            points="34,11 16,35 34,35"
            fill={fPrimary}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="36,19 48,35 36,35"
            fill={fSecondary}
            stroke={sMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M10 38 L54 38 L47 48 L15 48 Z"
            fill={fAccent}
            stroke={sMain}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={25} cy={43} r={1.6} fill={surface} stroke={sMain} strokeWidth={1.1} />
          <circle cx={33} cy={43} r={1.6} fill={surface} stroke={sMain} strokeWidth={1.1} />
          <circle cx={41} cy={43} r={1.6} fill={surface} stroke={sMain} strokeWidth={1.1} />
          <path
            d="M9 53 C15 50.5, 21 55, 27 53 C33 50.5, 39 55, 45 53 C50 51, 53 54, 56 53"
            fill="none"
            stroke={sAccent}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </g>
      );

    case 'zipper':
      return (
        <g>
          <rect x={16} y={10} width={32} height={44} rx={4} fill={fSecondary} stroke={sMain} strokeWidth={sw} />
          <line x1={32} y1={10} x2={32} y2={54} stroke={sMain} strokeWidth={1.6} />
          <line x1={26} y1={15} x2={32} y2={15} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={32} y1={19} x2={38} y2={19} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={26} y1={23} x2={32} y2={23} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={32} y1={27} x2={38} y2={27} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={26} y1={43} x2={32} y2={43} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={32} y1={47} x2={38} y2={47} stroke={sMain} strokeWidth={2.2} strokeLinecap="round" />
          <rect x={26.5} y={29} width={11} height={11} rx={2.5} fill={fPrimary} stroke={sMain} strokeWidth={1.8} />
          <rect x={29} y={38} width={6} height={11} rx={3} fill={fAccent} stroke={sMain} strokeWidth={1.7} />
        </g>
      );

    default:
      return null;
  }
}

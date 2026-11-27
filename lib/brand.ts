/** Brand tokens for code that can't use CSS variables (three.js scenes, canvas, OG images). Keep in sync with app/globals.css. */
export const brand = {
  color: {
    paper: '#F7F8F4',
    surface: '#FFFFFF',
    ink: '#071009',
    ink2: '#0E1C10',
    lime: '#CBFF65',
    leaf: '#80BF24',
    forest: '#244A1A',
    mint: '#EEF5E2',
    sage: '#8E9A88',
    muted: '#4F5B4B',
    subtle: '#AEB9AA',
    line: '#DFE5D9',
    lineStrong: '#C9D2C1',
    error: '#B42318',
  },
  font: { display: 'Unbounded Variable', sans: 'Inter Variable' },
  ease: [0.2, 0.7, 0.2, 1] as const,
} as const;

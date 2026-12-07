export const themes = {
  Apricot: {
    bg: '#FFF1E6',
    surface: '#FFF8F2',
    ink: '#39251F',
    muted: '#755246',
    accent: '#A74332',
    green: '#95402D',
    soft: '#F5DCC9',
    rule: '#D9BBAD',
  },
  'Blue Hour': {
    bg: '#EDF5FC',
    surface: '#F6FAFF',
    ink: '#152D48',
    muted: '#496078',
    accent: '#245CB4',
    green: '#205899',
    soft: '#D4E5F6',
    rule: '#B8CADA',
  },
  'Midnight Plum': {
    bg: '#241D2B',
    surface: '#302736',
    ink: '#F9F0E7',
    muted: '#D1BCCF',
    accent: '#ECB0DD',
    green: '#D8A3CF',
    soft: '#463748',
    rule: '#655365',
  },
};
export type ThemeName = keyof typeof themes;
export function isTheme(value: unknown): value is ThemeName {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(themes, value)
  );
}
export function screenScale(width: number, height: number) {
  const short = Math.min(width, height),
    long = Math.max(width, height);
  const scale = 0.7 * (short / 390) + 0.3 * (long / 844);
  return Math.min(1.35, Math.max(0.88, scale));
}
export type Tokens = {
  palette: typeof themes.Apricot;
  size: (base: number) => number;
};

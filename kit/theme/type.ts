/**
 * iOS text styles (Dynamic Type "Large" defaults) with an Arabic variant.
 * Latin: SF Pro metrics + tracking. Arabic: +15-25% leading, no tracking, 12pt floor.
 * Pair every style with its dynamicTypeRamp so text scales with the user's setting on iOS.
 */
import { Platform, type TextStyle } from 'react-native';

export type TextStyleName =
  | 'largeTitle' | 'title1' | 'title2' | 'title3' | 'headline' | 'body'
  | 'callout' | 'subheadline' | 'footnote' | 'caption1' | 'caption2';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Spec = { size: number; line: number; lineAr: number; weight: Weight; weightAr: Weight; tracking: number };

const SPEC: Record<TextStyleName, Spec> = {
  largeTitle:  { size: 34, line: 41, lineAr: 52, weight: 'bold',     weightAr: 'bold',     tracking: 0.4 },
  title1:      { size: 28, line: 34, lineAr: 42, weight: 'regular',  weightAr: 'bold',     tracking: 0.38 },
  title2:      { size: 22, line: 28, lineAr: 34, weight: 'regular',  weightAr: 'bold',     tracking: -0.26 },
  title3:      { size: 20, line: 25, lineAr: 31, weight: 'regular',  weightAr: 'semibold', tracking: -0.45 },
  headline:    { size: 17, line: 22, lineAr: 26, weight: 'semibold', weightAr: 'semibold', tracking: -0.43 },
  body:        { size: 17, line: 22, lineAr: 26, weight: 'regular',  weightAr: 'regular',  tracking: -0.43 },
  callout:     { size: 16, line: 21, lineAr: 25, weight: 'regular',  weightAr: 'regular',  tracking: -0.31 },
  subheadline: { size: 15, line: 20, lineAr: 23, weight: 'regular',  weightAr: 'regular',  tracking: -0.23 },
  footnote:    { size: 13, line: 18, lineAr: 20, weight: 'regular',  weightAr: 'regular',  tracking: -0.08 },
  caption1:    { size: 12, line: 16, lineAr: 18, weight: 'regular',  weightAr: 'regular',  tracking: 0 },
  caption2:    { size: 11, line: 13, lineAr: 18, weight: 'regular',  weightAr: 'regular',  tracking: 0.06 },
};

/** iOS dynamicTypeRamp per style (prop on <Text>, iOS only). */
export const ramp: Record<TextStyleName, NonNullable<import('react-native').TextProps['dynamicTypeRamp']>> = {
  largeTitle: 'largeTitle', title1: 'title1', title2: 'title2', title3: 'title3', headline: 'headline', body: 'body',
  callout: 'callout', subheadline: 'subheadline', footnote: 'footnote', caption1: 'caption1', caption2: 'caption2',
};

/**
 * Font families per weight. `undefined` = the system font (SF Pro / SF Arabic on iOS, Roboto / Noto on Android).
 * For a brand font, pass the loaded family names, e.g. IBM Plex Sans Arabic:
 *   { regular: 'IBMPlexSansArabic_400Regular', medium: '..._500Medium', semibold: '..._600SemiBold', bold: '..._700Bold' }
 * Custom fonts pick weight by family (Android fakes bold), so fontWeight is left out for them.
 */
export type FontFamilies = Partial<Record<Weight, string>>;

const SYSTEM_WEIGHT: Record<Weight, TextStyle['fontWeight']> = { regular: '400', medium: '500', semibold: '600', bold: '700' };

export function makeType(opts: { arabic?: boolean; families?: FontFamilies; systemOnIOS?: boolean } = {}) {
  const { arabic = false, families = {}, systemOnIOS = false } = opts;
  const useSystem = (w: Weight) => (systemOnIOS && Platform.OS === 'ios') || !families[w];
  const out = {} as Record<TextStyleName, TextStyle>;
  (Object.keys(SPEC) as TextStyleName[]).forEach(name => {
    const s = SPEC[name];
    const w = arabic ? s.weightAr : s.weight;
    const size = arabic ? Math.max(12, s.size) : s.size;
    out[name] = {
      fontSize: size,
      lineHeight: arabic ? s.lineAr : s.line,
      letterSpacing: arabic ? 0 : s.tracking,
      ...(useSystem(w) ? { fontWeight: SYSTEM_WEIGHT[w] } : { fontFamily: families[w] }),
    };
  });
  return out;
}

/** Numbers that tick or align in columns. */
export const tabular: TextStyle = { fontVariant: ['tabular-nums'] };

/**
 * Apple theme for Expo apps (iOS + Android). One semantic shape for every palette option.
 * Palettes live in palettes.json (single source of truth, also used by gallery/palettes.html).
 */
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme, I18nManager } from 'react-native';
import palettes from './palettes.json';
import { makeType, type FontFamilies } from './type';

export type Scheme = 'light' | 'dark';
export type PaletteId = keyof typeof palettes.options;

/** Every palette option provides exactly these keys, for both schemes. */
export type AppleColors = {
  bg: string; bgGrouped: string; surface: string; elevated: string; elevated2: string;
  label: string; label2: string; label3: string; label4: string;
  separator: string; hairline: string; fill: string; fill2: string; fill3: string;
  tint: string; tintText: string; onTint: string; tintSoft: string;
  metal: string[]; metalStops: number[];
  gain: string; loss: string; success: string; warning: string; danger: string; info: string;
  chart: string[];
};

export type AppleTheme = {
  option: PaletteId; scheme: Scheme; isDark: boolean; isRTL: boolean; dir: 1 | -1;
  c: AppleColors; type: ReturnType<typeof makeType>;
};

export function getTheme(option: PaletteId, scheme: Scheme, opts: { arabic?: boolean; families?: FontFamilies; systemOnIOS?: boolean } = {}): AppleTheme {
  const c = (palettes.options[option] as unknown as Record<Scheme, AppleColors>)[scheme];
  const isRTL = I18nManager.isRTL;
  return { option, scheme, isDark: scheme === 'dark', isRTL, dir: isRTL ? -1 : 1, c, type: makeType({ arabic: opts.arabic ?? isRTL, ...opts }) };
}

const Ctx = createContext<AppleTheme | null>(null);

/** Wrap the app once. `scheme` defaults to the system setting. The value is memoised so screens don't re-render. */
export function AppleThemeProvider(props: { option: PaletteId; scheme?: Scheme; arabic?: boolean; families?: FontFamilies; systemOnIOS?: boolean; children: ReactNode }) {
  const sys = useColorScheme();
  const scheme: Scheme = props.scheme ?? (sys === 'dark' ? 'dark' : 'light');
  const value = useMemo(
    () => getTheme(props.option, scheme, { arabic: props.arabic, families: props.families, systemOnIOS: props.systemOnIOS }),
    [props.option, scheme, props.arabic, props.families, props.systemOnIOS],
  );
  return <Ctx.Provider value={value}>{props.children}</Ctx.Provider>;
}

export function useAppleTheme(): AppleTheme {
  const t = useContext(Ctx);
  if (!t) throw new Error('useAppleTheme must be used inside <AppleThemeProvider>');
  return t;
}

export { spring, appleSpring, project, rubberBand, snapTarget, springTo, useReduceMotion } from './motion';
export { haptic } from './haptics';
export { makeType, ramp, tabular } from './type';

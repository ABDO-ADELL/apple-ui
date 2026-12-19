/**
 * Prices that look like Apple Stocks: tabular digits (no jitter), optional gain/loss colour + arrow (never colour alone),
 * locale-aware formatting (ar-EG / en), a bidi isolate around the number so units never reorder in Arabic.
 */
import { Text, type TextProps } from 'react-native';
import { useAppleTheme } from '../theme';
import { tabular, ramp, type TextStyleName } from '../theme/type';

export function formatMoney(value: number, opts: { locale?: string; currency?: string; digits?: number; arabicDigits?: boolean } = {}) {
  const { locale = 'en-EG', currency, digits = 2, arabicDigits = false } = opts;
  const loc = arabicDigits ? 'ar-EG' : locale.replace(/^ar(-\w+)?$/, 'en-EG');
  const f = new Intl.NumberFormat(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits, ...(currency ? { style: 'currency', currency } : null) });
  return '⁨' + f.format(value) + '⁩';
}

export function PriceText({ value, change, variant = 'title2', currency, digits, arabicDigits, style, ...rest }: Omit<TextProps, 'children'> & {
  value: number; /** shows ▲/▼ and colours gain/loss when given */ change?: number; variant?: TextStyleName;
  currency?: string; digits?: number; arabicDigits?: boolean;
}) {
  const { c, type } = useAppleTheme();
  const tone = change === undefined || change === 0 ? c.label : change > 0 ? c.gain : c.loss;
  const arrow = change === undefined || change === 0 ? '' : change > 0 ? '▲ ' : '▼ ';
  return (
    <Text dynamicTypeRamp={ramp[variant]} style={[type[variant], tabular, { color: tone }, style]} {...rest}>
      {arrow}{formatMoney(value, { currency, digits, arabicDigits })}
    </Text>
  );
}

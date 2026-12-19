/**
 * SF Symbols on iOS, Ionicons on Android (apps that already ship @expo/vector-icons).
 * Directional icons mirror in RTL: SF Symbols do it natively; Ionicons are flipped here when `directional`.
 */
import { I18nManager, Platform } from 'react-native';
import { SymbolView, type SFSymbol, type SymbolWeight } from 'expo-symbols';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

type IonName = ComponentProps<typeof Ionicons>['name'];

export function Symbol({ ios, android, size = 22, color, weight = 'regular', directional }: {
  ios: SFSymbol | string; android: IonName | string; size?: number; color: string; weight?: SymbolWeight;
  /** chevrons/arrows that point "forward": flipped on Android in RTL */
  directional?: boolean;
}) {
  if (Platform.OS === 'ios') {
    return (
      <SymbolView name={ios as SFSymbol} size={size} tintColor={color} weight={weight}
        fallback={<Ionicons name={android as IonName} size={size} color={color} />} />
    );
  }
  const flip = directional && I18nManager.isRTL;
  return <Ionicons name={android as IonName} size={size} color={color} style={flip ? { transform: [{ scaleX: -1 }] } : undefined} />;
}

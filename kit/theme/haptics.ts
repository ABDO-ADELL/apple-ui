/**
 * Apple haptic vocabulary -> expo-haptics (SDK 55+), on iOS and Android.
 * Fire once on the discrete event. System Switch / Slider / Picker already play their own; don't double up.
 */
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export type HapticEvent =
  | 'selection' // picker tick, segmented change, slider step, detent snap, tab change
  | 'light'     // small snap, card lift, pull-to-refresh threshold
  | 'medium'    // context-menu lift, full-swipe threshold, drag pickup
  | 'heavy'     // rare: big collision
  | 'success'   // task done, payment confirmed, sale saved
  | 'warning'   // needs attention
  | 'error';    // failed, wrong PIN

/** Android-native effects feel crisper than the Vibrator-backed impact/notification fallbacks. */
const ANDROID: Record<HapticEvent, Haptics.AndroidHaptics> = {
  selection: Haptics.AndroidHaptics.Segment_Tick,
  light: Haptics.AndroidHaptics.Clock_Tick,
  medium: Haptics.AndroidHaptics.Long_Press,
  heavy: Haptics.AndroidHaptics.Long_Press,
  success: Haptics.AndroidHaptics.Confirm,
  warning: Haptics.AndroidHaptics.Reject,
  error: Haptics.AndroidHaptics.Reject,
};

export function haptic(e: HapticEvent): void {
  const done = () => {};
  if (Platform.OS === 'android') { Haptics.performAndroidHapticsAsync(ANDROID[e]).catch(done); return; }
  switch (e) {
    case 'selection': Haptics.selectionAsync().catch(done); return;
    case 'light': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(done); return;
    case 'medium': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(done); return;
    case 'heavy': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(done); return;
    case 'success': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(done); return;
    case 'warning': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(done); return;
    case 'error': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(done);
  }
}

/**
 * iOS segmented control, identical on iOS and Android (RNGH 2 builder API; works on SDK 55).
 * Tap a segment, or press the thumb and slide it across (commits on release). Snappy spring, selection haptic, RTL-aware.
 */
import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, ReduceMotion } from 'react-native-reanimated';
import { useAppleTheme } from '../theme';
import { spring } from '../theme/motion';
import { haptic } from '../theme/haptics';

export function SegmentedControl({ segments, index, onChange, height = 32 }: {
  segments: string[]; index: number; onChange: (i: number) => void; height?: number;
}) {
  const { c, type, isDark, dir } = useAppleTheme();
  const n = segments.length;
  const [w, setW] = useState(0);
  const [shown, setShown] = useState(index);
  const segW = w > 0 ? (w - 4) / n : 0;
  const x = useSharedValue(index);          // thumb position in segment units
  const press = useSharedValue(1);
  const cur = useSharedValue(index);
  const mode = useSharedValue(0);           // 0 idle, 1 dragging thumb, 2 pressing another segment

  const idxAt = (px: number) => {
    'worklet';
    const raw = Math.floor((px - 2) / Math.max(1, segW));
    const i = Math.min(n - 1, Math.max(0, raw));
    return dir === 1 ? i : n - 1 - i;      // RTL: segments run right-to-left
  };
  const select = (i: number) => { setShown(i); haptic('selection'); onChange(i); };
  const preview = (i: number) => { setShown(i); haptic('selection'); };

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin(e => {
      const i = idxAt(e.x);
      if (i === cur.value) { mode.value = 1; press.value = withSpring(0.95, { ...spring.snappyS, reduceMotion: ReduceMotion.Never }); }
      else mode.value = 2;
    })
    .onUpdate(e => {
      if (mode.value !== 1) return;
      const i = idxAt(e.x);
      if (i !== Math.round(x.value)) { x.value = withSpring(i, spring.snappy); runOnJS(preview)(i); }
    })
    .onFinalize((e, ok) => {
      press.value = withSpring(1, { ...spring.snappy, reduceMotion: ReduceMotion.Never });
      const i = mode.value === 1 ? Math.round(x.value) : idxAt(e.x);
      mode.value = 0;
      if (!ok && i !== cur.value && Math.abs(e.translationY) > 30) return; // cancelled by vertical scroll
      if (i !== cur.value) { cur.value = i; x.value = withSpring(i, spring.snappy); runOnJS(select)(i); }
    });

  const thumb = useAnimatedStyle(() => ({ width: segW, transform: [{ translateX: dir * x.value * segW }, { scale: press.value }] }));

  return (
    <GestureDetector gesture={pan}>
      <View
        onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}
        accessibilityRole="tablist"
        style={[styles.track, { height, borderRadius: height / 2, backgroundColor: c.fill3 }]}
      >
        {w > 0 ? <Animated.View style={[styles.thumb, { borderRadius: (height - 4) / 2, backgroundColor: isDark ? '#636366' : '#FFFFFF' }, thumb]} /> : null}
        {segments.map((s, i) => (
          <View key={s} style={styles.seg} accessibilityRole="tab" accessibilityState={{ selected: i === shown }} accessibilityLabel={s}>
            <Text numberOfLines={1} style={[type.footnote, { color: c.label, fontWeight: i === shown ? '600' : '500' }]}>{s}</Text>
          </View>
        ))}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', padding: 2, alignSelf: 'stretch' },
  thumb: { position: 'absolute', top: 2, bottom: 2, start: 2,
    shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  seg: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
});

/**
 * Apple spring tokens for Reanimated 4 (works on 4.2+, iOS and Android).
 * Apple's model: spring(duration, bounce). Converted to the physics form, which Reanimated reproduces exactly.
 * Do NOT pass `duration` to withSpring as if it were Apple's: Reanimated settles at 1.5 x its duration.
 */
import { AccessibilityInfo } from 'react-native';
import { ReduceMotion, withSpring, withTiming, type WithSpringConfig } from 'react-native-reanimated';
import { useEffect, useState } from 'react';

export const appleSpring = (duration: number, bounce = 0): WithSpringConfig => {
  const stiffness = (2 * Math.PI / duration) ** 2;
  const zeta = bounce >= 0 ? 1 - bounce : 1 / (1 + bounce);
  return { mass: 1, stiffness, damping: 2 * zeta * Math.sqrt(stiffness) };
};

export const spring = {
  /** SwiftUI .smooth / .spring: navigation, sheets, cards opening, most UI */
  smooth: appleSpring(0.5),
  /** SwiftUI .snappy: switches, segmented thumb, toggles, selection pills */
  snappy: appleSpring(0.5, 0.15),
  /** .snappy(duration: 0.3): small controls that must feel instant, press feedback */
  snappyS: appleSpring(0.3, 0.15),
  /** SwiftUI .bouncy: likes, confirmations, badge pops. Never for navigation */
  bouncy: appleSpring(0.5, 0.3),
  /** SwiftUI .interactiveSpring: following a finger when not 1:1 */
  interactive: appleSpring(0.15, 0.14),
  /** App Store card expansion */
  open: appleSpring(0.55, 0.12),
} as const;

export type SpringToken = keyof typeof spring;

/** UIScrollView rubber band (c = 0.55). x = overscroll, d = viewport dimension. */
export function rubberBand(x: number, d: number, c = 0.55) {
  'worklet';
  return Math.sign(x) * (1 - 1 / ((Math.abs(x) * c) / d + 1)) * d;
}

/** WWDC18 momentum projection: where a flick comes to rest. velocity in pt/s. */
export function project(velocity: number, rate = 0.998) {
  'worklet';
  return ((velocity / 1000) * rate) / (1 - rate);
}

/** Nearest snap point to the projected resting position. */
export function snapTarget(position: number, velocity: number, points: readonly number[]) {
  'worklet';
  const p = position + project(velocity);
  let best = points[0];
  for (const q of points) if (Math.abs(q - p) < Math.abs(best - p)) best = q;
  return best;
}

/**
 * Apple-correct Reduce Motion: springs lose their bounce and get short; callers swap slides for fades.
 * Reanimated's default (ReduceMotion.System) would jump to the end instead, which is not Apple's behaviour.
 */
export function useReduceMotion() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setOn);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setOn);
    return () => sub.remove();
  }, []);
  return on;
}

/** withSpring using a token, honouring Reduce Motion the Apple way. Usable inside worklets. */
export function springTo(value: number, token: SpringToken, reduce: boolean, velocity = 0) {
  'worklet';
  if (reduce) return withTiming(value, { duration: 220, reduceMotion: ReduceMotion.Never });
  return withSpring(value, { ...spring[token], velocity, reduceMotion: ReduceMotion.Never });
}

# Motion: how Apple moves

Gallery: `mobile.html#springs` plays every token and prints its Reanimated config and CSS `linear()`.

## 1. Principles (WWDC18 "Designing Fluid Interfaces", WWDC23 "Animate with springs", HIG Motion)
1. **1:1 tracking.** While a finger is down, the content moves exactly with it: no easing, no lag, no threshold jump.
2. **Interruptible and redirectable.** Any animation can be grabbed or retargeted mid-flight. A new target starts from
   the current position and the current velocity. Never block input until an animation finishes.
3. **Velocity hand-off.** On release, the spring starts at the gesture's velocity, so momentum carries into the settle.
4. **Spatial consistency.** Things leave the way they came: a sheet goes back down, a menu shrinks into its button, a card returns to its slot.
5. **Bounce 0 by default.** Add bounce only when it means something physical: a flick with momentum, or a playful
   confirmation. About 0.15 feels brisk, about 0.3 is visibly bouncy, and above about 0.4 is rarely right.
   Apple's own split (WWDC18 ≈37:30): presenting Now Playing = 100% damping; swipe-dismissing it with momentum = 80% (≈ bounce 0.2).
6. **Think in perceptual duration.** A spring "feels done" at its duration, even though its tail runs longer. Update the UI at
   the perceptual duration; don't wait for it to settle.
7. **Purpose only.** Motion gives feedback, links two places in space, or shows a state change. Frequent actions use system
   controls, which already animate. Never make motion the only carrier of information.
8. **Gesture threshold.** A pan wins after about 10pt of movement. Below that it is a tap. Apple calls this "hysteresis,
   usually 10 points in iOS" (WWDC18 51:56).
   - **Tap:** highlight on touch-down, commit on touch-up. Dragging off cancels, dragging back re-arms (RN `Pressable` `pressRetentionOffset`). WWDC18 50:24.
   - **Detect every plausible gesture in parallel** from the first touch, then drop the losers. A double-tap delays every
     single tap by ≈0.5s, so add one only where it earns that. WWDC18 56:14.
   - **Keep the grab offset** (the point under the finger stays under it), and run X and Y on separate springs, each with its own release velocity.
   - **Hint in the direction of the gesture:** in-between frames lean toward the end state. WWDC18 13:38.
9. **Liquid Glass motion (iOS 26):** glass flexes and lights up under the finger, lifts while touched, materialises by
   lensing (not fading), and morphs between shapes on one floating plane. Menus pop out of their bubble. Apple publishes no numbers for this.

## 2. Spring tokens
Apple's model is `spring(duration, bounce)`. Conversion (mass 1): `stiffness = (2π / duration)²`,
`dampingRatio = 1 − bounce` (bounce ≥ 0), `damping = 4π(1 − bounce) / duration`.

| Token | Apple API | Reanimated (exact physics form) | CSS `linear()` duration | Use for |
|---|---|---|---|---|
| **smooth** | `.smooth`, `.spring` (0.5, 0) | `{mass:1, stiffness:157.9, damping:25.13}` | 750ms | navigation, sheets, cards opening, most UI |
| **snappy** | `.snappy` (0.5, 0.15) | `{mass:1, stiffness:157.9, damping:21.36}` | 720ms | switches, segmented thumb, toggles, tab pill |
| **snappy-s** | `.snappy(duration: 0.3)` | `{mass:1, stiffness:438.6, damping:35.6}` | 460ms | small controls that must feel instant |
| **bouncy** | `.bouncy` (0.5, 0.3) | `{mass:1, stiffness:157.9, damping:17.59}` | 840ms | likes, confirmations, Dynamic Island, badge pops |
| **interactive** | `.interactiveSpring` (0.15, ζ 0.86) | `{mass:1, stiffness:1754.6, damping:72.05}` | 240ms | following a finger when not 1:1 |
| **default** | `Animation.default` (iOS 17+: response 0.55, ζ 1) | `{mass:1, stiffness:130.5, damping:22.85}` | 810ms | anything unspecified |
| **open** | (App Store card, ≈) | `appleSpring(0.55, 0.12)` | — | hero card expansion |
| **system** | `UISpringTimingParameters()`, keyboard curve 7 (≈) | `{mass:3, stiffness:1000, damping:500}` | — | matching UIKit pushes and the keyboard |

**Reanimated trap:** `withSpring(x, { duration: 500 })` is *not* Apple's 0.5s. Reanimated settles at 1.5 × `duration`, so
it comes out faster. Use the physics form, or the matching duration form: smooth `{duration:656, dampingRatio:1}`,
snappy `{767, .85}`, bouncy `{926, .7}`. Reanimated 4's defaults (mass 4, stiffness 900, damping 120) and Reanimated 3's
(1/100/10, very bouncy) both differ from Apple's, so always pass a token.

```ts
// theme/motion.ts — copy into the app
export const appleSpring = (duration: number, bounce = 0) => {
  const stiffness = (2 * Math.PI / duration) ** 2;
  const zeta = bounce >= 0 ? 1 - bounce : 1 / (1 + bounce);
  return { mass: 1, stiffness, damping: 2 * zeta * Math.sqrt(stiffness) };
};
export const spring = {
  smooth: appleSpring(0.5), snappy: appleSpring(0.5, 0.15), snappyS: appleSpring(0.3, 0.15),
  bouncy: appleSpring(0.5, 0.3), interactive: appleSpring(0.15, 0.14), open: appleSpring(0.55, 0.12),
} as const;
// hand-off: withSpring(target, { ...spring.smooth, velocity: e.velocityY })
```

**CSS** (from rest only; CSS can't take a release velocity, so use a JS spring for anything gesture-driven):
```css
:root {
  --ease-smooth: linear(0, 0.037 3.1%, 0.120 6.2%, 0.224 9.4%, 0.333 12.5%, 0.436 15.6%, 0.530 18.8%, 0.613 21.9%, 0.683 25.0%, 0.743 28.1%, 0.793 31.2%, 0.835 34.4%, 0.868 37.5%, 0.895 40.6%, 0.917 43.8%, 0.948 50.0%, 0.968 56.2%, 0.991 71.9%, 1); --dur-smooth: 750ms;
  --ease-snappy: linear(0, 0.017 2.1%, 0.058 4.2%, 0.118 6.3%, 0.187 8.3%, 0.415 14.6%, 0.488 16.7%, 0.556 18.7%, 0.619 20.8%, 0.677 22.9%, 0.728 25.0%, 0.773 27.1%, 0.813 29.2%, 0.848 31.2%, 0.878 33.3%, 0.924 37.5%, 0.956 41.7%, 0.978 45.8%, 0.999 54.2%, 1); --dur-snappy: 720ms;
  --ease-bouncy: linear(0, 0.022 2.1%, 0.080 4.2%, 0.160 6.2%, 0.254 8.3%, 0.454 12.5%, 0.550 14.6%, 0.640 16.7%, 0.720 18.8%, 0.791 20.8%, 0.852 22.9%, 0.903 25.0%, 0.944 27.1%, 0.976 29.2%, 1.001 31.2%, 1.020 33.3%, 1.032 35.4%, 1.044 39.6%, 1.042 45.8%, 1.001 70.8%, 1); --dur-bouncy: 840ms;
}
```
Bezier fallbacks: smooth `cubic-bezier(.26,.47,.09,1.07)` 750ms · snappy `(.31,.63,.07,1.11)` 720ms.
UIKit `.easeInOut` = CSS `ease-in-out`; Core Animation's default = CSS `ease`.

## 3. Per-interaction table
Apple publishes almost none of these. They are the best measured values; check by eye against a 120fps screen recording.

| Interaction | Behaviour | Values |
|---|---|---|
| Button press (classic) | content dims to ≈30% on touch-down **instantly**, fades back on release | in 0ms · out ≈200–250ms ease-out · no scale |
| Button press (iOS 26 glass) | glass grows and lights up under the finger, springs back | scale ≈1.05–1.08 · snappy/bouncy release |
| Card / tile press | sinks slightly, springs back | scale 0.96–0.97 · quick in, snappy out |
| Switch | knob follows the finger; classic knob stretches ≈+7pt toward travel; iOS 26 knob lifts into a glass lens | snappy(-s) · track colour on the same spring |
| Segmented control | thumb slides; pressing the thumb shrinks it (classic) or lifts it into glass (iOS 26); drag across segments | snappy · pressed scale ≈0.95 |
| Slider | thumb exact 1:1; stepped snaps with a selection haptic; iOS 26 thumb is glass while dragged | snappy for keyboard and snaps |
| Wheel picker | flick → projected landing → snap to a row | smooth with release velocity · selection tick per row |
| Sheet | rises from the bottom; drag 1:1; release → nearest detent from the projected position | sheet ≈ smooth 0.5 · see §4 |
| Push / pop | new page from trailing edge; old page −30% with ≈10% dim; edge swipe tracks 1:1 | system spring ≈0.35–0.5s |
| Tab switch | content: **no animation**. iOS 26 selection pill: snappy morph | — |
| Large title | collapses 1:1 with scroll; snaps large/small if released mid-way | snap ≈ smooth 0.3 |
| Alert in / out | fade + scale 1.2→1 in; fade only out (faster) | in ≈0.3–0.4s · out ≈0.2s |
| Action sheet | slides up from the bottom (classic) / pops from its source (iOS 26) | smooth |
| Context menu | press sinks toward 0.95 over the hold; at ≈0.5s it lifts (≈1.04–1.06) with a haptic, the background blurs, the menu grows from the item | lift: bouncy ≈0.35–0.45 |
| Menu / pop-up | grows from its button (scale from ≈0.25 at the anchor) and fades in; exits fast | in: spring d .42 b .12 · out ≈150ms |
| Swipe actions | row 1:1; buttons share the revealed width; past ≈60% the last action fills the row | release: smooth with velocity · haptic at the threshold |
| Keyboard | system spring | `{mass:3, stiffness:1000, damping:500}` ≈ |
| Notification banner | drops in with a small overshoot, leaves the way it came | in: d .5 b .15 · flick up to dismiss |
| Dynamic Island | the shape morphs with visible overshoot, content crossfades after | bouncy (d .5 b ≈.2) |
| Badge / like | value change pops | set 0.5–0.6 → bouncy to 1 |
| HUD | small scale + fade in, auto-dismiss after ≈1.3s | in bouncy · out smooth |
| Rings / gauges | draw once from 0 when first shown, never again on refresh | smooth d ≈0.9 |
| Onboarding list | items rise ≈24pt and fade in, 60ms apart, ≤350ms total | smooth |

## 4. Gestures
- **Rubber band** (overscroll): `b = (1 − 1 / (x·0.55/d + 1)) · d`, where x is the overscroll and d the viewport size. It starts at about 0.55 × finger and approaches d.
- **Deceleration**: normal 0.998, fast 0.99 (per ms).
- **Projection** (WWDC18): `project(v) = (v / 1000) · rate / (1 − rate)`, about 0.5 × velocity (pt/s) at the normal rate.
- **Snap to a detent**: `target = nearest(detents, position + project(velocity))`, then spring to the target starting at the release velocity.
  Reanimated takes velocity in absolute units/s. UIKit and SwiftUI take it relative to the distance (`v / (target − current)`).
- **Decide open vs close** (swipe actions, edge-swipe back, flyouts) the same way: position plus projection, compared with the halfway point.
- Projection works for **scale and rotation** too (pinch, twist), not only position (WWDC18 47:26).

## 5. Haptics: pair them with motion, never as decoration
| Generator | Meaning | Components |
|---|---|---|
| selection | a value changed | picker ticks, segmented change, slider steps, detent snap, tab change |
| impact light | small snap or collision | switch (RN Switch already plays its own), card lift, pull-to-refresh threshold |
| impact medium | a firm event | context-menu lift, full-swipe threshold, drag pickup, edit-mode reorder |
| impact heavy / rigid / soft | weight or material | rarely: big collisions, crisp grid snaps, soft landings |
| notification success / warning / error | an outcome | task done, payment confirmed, needs attention, failed |

The system Switch, Slider and Picker already fire their own haptics, so don't add a second one. Fire on the discrete event, once,
on the same frame as the visual event, never in an animation-completion callback (WWDC17 "Designing Audio-Haptic Experiences").
RN: `expo-haptics` → `selectionAsync()`, `impactAsync(ImpactFeedbackStyle.Light)`, `notificationAsync(NotificationFeedbackType.Success)`.
On Android use `performAndroidHapticsAsync(AndroidHaptics.Confirm)`, because `impactAsync` falls back to the Vibrator.

## 6. Reduce Motion and Reduce Transparency
- **Reduce Motion (Apple's rules):** remove bounce (bounce 0), turn slides, zooms and depth changes into crossfades, don't
  animate into or out of blur, keep 1:1 finger tracking, and stop autoplaying or repeating motion. Liquid Glass loses its elastic response.
- **Reanimated trap:** its default `ReduceMotion.System` makes springs **jump to the end**. That is not Apple's behaviour. Set
  `reduceMotion: ReduceMotion.Never` on transitions and branch yourself: under Reduce Motion, replace translate/scale with
  a ~200–250ms opacity fade and use bounce 0. Read it with `AccessibilityInfo.isReduceMotionEnabled()` plus its change listener
  (`useReducedMotion()` reads once and doesn't re-render).
- **Reduce Transparency:** every material needs an opaque fallback (the gallery's toolbar switch shows them). Glass gets frostier
  on its own; custom blurs must switch to a solid surface. Check `AccessibilityInfo.isReduceTransparencyEnabled()`.
- Web: `@media (prefers-reduced-motion: reduce)` swaps transforms for fades, and `(prefers-reduced-transparency: reduce)`
  drops `backdrop-filter` (Chromium; elsewhere use a toggle). `@media (prefers-contrast: more)` → near-solid surfaces with a defined border.

## 7. apple.com motion (the web side)
- House curve `cubic-bezier(.4,0,.6,1)` (477 uses) at **.24s / .32s**, usually after an **80ms** delay. Item staggers are 20ms,
  group staggers 40–80ms.
- **Hover is instant**: no transition on `.button` or links. The exception is store and support cards:
  `box-shadow` + `transform` over .3s `cubic-bezier(0,0,.5,1)` to scale 1.01 (cards) or 1.02 (support tiles).
- Flyout panel height takes `clamp(240, contentHeight/2, 480)` ms. Its items fade in and drop 4px over .32s. The curtain is `rgba(232,232,237,.4)` + blur(20px).
- Hamburger: both lines collapse to the middle (ease-in), then rotate into an X (ease-out), 0.24s in total.
- Modal: opacity .4s ease, never slides. Accordion: height 400ms ease-in-out, plus → × 45° over .32s ease-out.
- Paddles and close buttons: 100ms linear colour changes. Timed dots expand into a 32px pill over 250ms ease-in, then fill over 3000ms linear.
- Scroll: **StaggeredFadeIn** moves each item 30px up over 0.7s and fades it in over 0.9s, 0.15s apart, with easeInOutQuad, triggered once.
  **WordAnim** starts when the text reaches 85% of the viewport: 0.5s easeOutQuad per word. **VideoScrub** sets
  `currentTime = duration × scrollProgress`. **Sticky** sections pin at the local-nav height.
- Overshoot exists but is rare: colour-chip pop `cubic-bezier(.3,2,.5,1)` 400ms, live badge `(.4,0,.3,2)` 240ms.

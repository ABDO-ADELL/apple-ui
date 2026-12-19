# iOS components: what, numbers, motion, RN/Expo route

Each entry links its gallery card (`gallery/mobile.html#id`). **≈** marks a measured or unpublished value; see
`foundations.md` for tokens and `motion.md` for spring names. RN routes are for Expo SDK 55+ (`react-native.md`; §0 lists what differs between 55 and 58).
Route order: **native** (system draws it) → **RN wrapper** → **custom** (Reanimated, matching these numbers exactly).
**Android:** the native iOS routes don't exist there. Use the `kit/components` versions, or follow `cross-platform.md`, so both platforms look the same.
**SDK 55 apps:** check `react-native.md` §0 for the import paths that differ.

---
## Navigation

### Navigation bar with large title — `#large-title`
- Top-level screens use a 34pt bold title (row +52) that scrolls under the bar. As it passes, the inline 17pt semibold title fades in.
  Deep screens use the inline title only.
- Classic: the bar has no background at the top, then gains chrome material and a hairline once content scrolls under it. iOS 26: no bar background at all,
  only a **soft scroll edge effect** (blur + fade) under the floating glass buttons.
- Bar buttons: the leading back chevron plus the previous title (or just the chevron with `displayMode: 'minimal'`); trailing actions are symbols. On
  iOS 26 the buttons sit on glass circles or capsules, and text buttons become symbol buttons.
- Motion: the collapse is driven 1:1 by scroll, with no clock. Released mid-way, it snaps large or small.
- **RN:** expo-router `Stack` → `headerLargeTitleEnabled: true`, `headerTransparent: true`, and on every root ScrollView
  `contentInsetAdjustmentBehavior="automatic"` (SDK 58 headers float). The large title collapses only if the ScrollView is the
  first child (or the wrappers have `collapsable={false}`). iOS 26 edges: `scrollEdgeEffects: { top: 'soft' }`; don't combine it with `headerBlurEffect`.
  Alpha composition API: `<Stack.Title large>` (SDK 58) / `<Stack.Screen.Title large>` (SDK 55), and `<Stack.Toolbar placement="right">`.

### Navigation stack: push, pop, edge swipe — `#push-pop`
- Push: the new page enters from the trailing edge; the old page drifts −30% under a ≈10% black dim. Pop reverses it.
- The left-edge swipe tracks 1:1. On release, position + projection past 50% finishes the pop, otherwise it cancels, and either way the spring starts at the finger's speed.
- **Never** disable or cover the edge swipe, and never put a horizontal pan in the left 20–24pt of a screen.
- **RN:** expo-router `Stack` gives it for free (`gestureEnabled` defaults to true; `fullScreenGestureEnabled` lets the swipe start anywhere). Never use a JS stack on iOS.

### Tab bar — `#tab-bar`
- 2–5 top-level **sections**, never actions. Selected: tint plus the `.fill` symbol. Badge: a red oval with white text.
- Classic: 49 + 34pt, chrome material, ≈25pt symbols, 10pt medium labels. Switching tabs is instant, with no transition.
- iOS 26: a floating glass capsule inset 21pt, a glass selection pill that springs (snappy) to the tab, Search as its own
  circle at the trailing end, an optional **bottom accessory** (mini player), and **minimise on scroll down** (it shrinks to the
  selected tab, and the accessory moves inline beside it).
- **RN:** `import { NativeTabs } from 'expo-router/native-tabs'` (stable in SDK 58; `unstable-native-tabs` on SDK 54–57).
  `<NativeTabs minimizeBehavior="onScrollDown">`, `<NativeTabs.Trigger name="home"><NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" /><NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label><NativeTabs.Trigger.Badge>3</NativeTabs.Trigger.Badge></NativeTabs.Trigger>`,
  `role="search"` for the search tab, and `<NativeTabs.BottomAccessory>` with `usePlacement()` → `'regular' | 'inline'`.
  On iOS 26 `backgroundColor`/`blurEffect` do nothing because the system draws the glass. Use `DynamicColorIOS` for tints. Tabs are static and render eagerly.

### Toolbar — `#toolbar`
- Actions for the current screen, not navigation. Classic: a 44pt chrome bar with evenly spaced symbols. iOS 26: floating glass
  **groups**, with the primary action alone as a tinted circle (Compose).
- **RN:** `<Stack.Toolbar placement="bottom">` with `Stack.Toolbar.Button icon="square.and.pencil" variant="prominent"`,
  `Stack.Toolbar.Spacer`, and `Stack.Toolbar.SearchBarSlot` (iOS 26 bottom search). On SDK 58 it needs `@expo/ui` installed; SDK 55 doesn't.

### Search — `#search-field`
- Classic: a 36pt field with radius 10 and tertiary fill under the large title. On focus, *Cancel* slides in from the trailing edge while the field shrinks (smooth).
- iOS 26: search moves to the **bottom**, as a search tab or a bottom-toolbar field, a glass capsule that rides up on the keyboard.
- **RN:** `headerSearchBarOptions` or `<Stack.SearchBar placement="automatic">`; for a search tab, `role="search"`.

### Page control — `#paging`
- Dots ≈7pt, 16pt apart. The current one is `label`, the others 25%. You can tap and scrub across them. Use it only for a few full-width pages.
- **RN:** `FlatList pagingEnabled` plus a small dots component; drive the dots from `onScroll`.

---
## Presentation

### Sheet with detents — `#sheet`
- A focused, dismissible sub-task. Detents: medium (≈½) and large, plus custom. Grabber 36×5. Swipe down to dismiss unless
  that would lose data (then confirm with an action sheet).
- Classic page sheet: radius ≈10, and the screen behind shrinks into a card (scale ≈0.92 at large) under a dim.
- iOS 26: at medium the sheet **floats inset**, is translucent glass and has concentric corners (display radius − inset); at large it
  becomes edge-to-edge and opaque. Headers use a glass **✕** (leading) and a tinted **✓** (trailing) instead of Cancel/Done.
- Motion: drag 1:1 with rubber-band above the top detent. On release, aim for the nearest detent to the projected position,
  starting at the release velocity (motion.md §4).
- **RN:** `presentation: 'formSheet'`, `sheetAllowedDetents: [0.5, 1]` (or `'fitToContents'`), `sheetGrabberVisible: true`,
  `sheetCornerRadius`, `sheetLargestUndimmedDetentIndex`, `sheetExpandsWhenScrolledToEdge`. You can't customise the duration, so don't try.
  In-component alternative: `@expo/ui/swift-ui` `BottomSheet` with the `presentationDetents` modifier.

### Full-screen cover — `#sheet`
- For immersive tasks (camera, player, onboarding). It slides up over everything, the screen behind doesn't shrink, and you leave with an explicit button.
- **RN:** `presentation: 'fullScreenModal'`.

### Alert — `#alerts`
- Only for decisions that can't wait. Title ≤ 2 lines, an optional message, 1–3 buttons. The **preferred** action is bold (classic) or tinted
  (iOS 26), **Cancel** never is, and destructive buttons are red. A third button stacks vertically.
- Classic: 270 wide, r14, centred, title 17 semibold, message 13, 44pt buttons with hairlines. iOS 26: ≈300 wide, r≈34, glass,
  **left-aligned** text, capsule buttons.
- Motion: in = fade + scale 1.2 → 1 (≈0.3–0.4s) with a ≈20% scrim; out = fade only, faster.
- **RN:** `Alert.alert(title, message, [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress }])`,
  `Alert.prompt` for a text field, or `@expo/ui/swift-ui` `Alert` / `ConfirmationDialog`. Never build a custom alert on iOS (Android: see `cross-platform.md`).

### Action sheet / confirmation dialog — `#alerts`
- Choices about an action the user just started. Classic: a bottom stack with 57pt rows of 20pt text, an optional 13pt title and message,
  destructive in red, and **Cancel** in its own block, bold. iOS 26: it pops out of the control that opened it, like a glass menu.
- **RN:** `ActionSheetIOS.showActionSheetWithOptions({ options, destructiveButtonIndex, cancelButtonIndex })` or Expo UI `ConfirmationDialog`.

### Menus: pop-up and pull-down — `#menu-buttons`
- **Pop-up button**: shows the current value plus `chevron.up.down`, and the menu checks the current item. **Pull-down**: often `ellipsis.circle`, listing actions.
- ≈250 wide, 44pt rows of 17pt text with trailing symbols. Classic: r13 with 8pt gaps between groups. iOS 26: glass, r≈24, hairlines between groups.
  Destructive actions are red and go last.
- Motion: grows out of its button (from scale ≈0.25 at the anchor) on a slightly bouncy spring, and exits fast (≈150ms fade + shrink).
- **RN:** `@expo/ui/swift-ui` `Menu` (tap) / `ContextMenu` (long press), and `Stack.Toolbar.Menu` + `MenuAction` in headers. Use zeego only if you need a web fallback.

### Context menu — `#context-menu`
- Long press (≈0.5s): the item first **sinks** toward 0.95 during the hold, then **lifts** (≈1.04–1.06, bouncy) with a medium impact.
  The background blurs and the menu unfolds below or above. A tap outside reverses everything.
- Holds a preview plus actions. Never hide the only route to an action in a context menu; it is a shortcut.
- **RN:** a row that navigates → `<Link href>` + `<Link.Trigger>` + `<Link.Preview />` + `<Link.Menu><Link.MenuAction title icon destructive onPress/></Link.Menu>`.
  A view that doesn't navigate → `@expo/ui/swift-ui` `ContextMenu` with `ContextMenu.Items` / `.Trigger` / `.Preview`.

### Popover and tips — `#popover-tip`
- On iPhone, popovers mostly adapt into sheets. Small, pointed popovers are for tips (TipKit): an arrow, a symbol, a title, a message and a ✕.
  Show one at a time, and never again once it is dismissed.
- **RN:** `@expo/ui/swift-ui` `Popover`; TipKit itself is SwiftUI-only.

### HUD confirmation — `#hud`
- A short, non-interactive confirmation for an action with no visible result ("Added to Library"). It scales in (bouncy) and fades out after ≈1.3s.
  **iOS has no toasts.** Use a HUD, an inline change, or nothing.

---
## Controls

### Buttons — `#button-styles` `#button-sizes` `#button-states` `#button-roles` `#button-glass` `#icon-buttons`
- **Hierarchy:** filled (primary: one per screen) → tinted (tint at 15%) → gray (secondarySystemFill) → plain (text only).
  iOS 26 adds **glass** (bar buttons, buttons over media) and **glassProminent** (the single primary action on glass).
- **Sizes:** small 28 / 15 regular · medium 34 / 15 semibold · large 50 / 17 semibold · extra large ≈56 (iOS 26). Classic radius
  7 / 8 / 12 / 14 continuous; iOS 26 large buttons are capsules. A primary large button is full width inside the 16pt margins.
- **States:** pressed (filled darkens; plain dims to 30%; **instant in, ≈250ms out**), disabled (tertiary fill + tertiary label, same shape),
  loading (the activity indicator replaces the label *in place*, keeping the width; use `aria-busy`/`accessibilityState={{ busy: true }}`).
- **Roles:** destructive turns any style red. Cancel is plain and leading. A bold plain label marks the default bar action.
- Icon-only buttons: a 30pt visible circle needs a 44pt hit target (`hitSlop`). Toggle symbols (Favourite) swap with a `bounce` effect on the way to *on* and none on the way back.
- **RN:** `@expo/ui/swift-ui` `<Button label modifiers={[buttonStyle('borderedProminent' | 'bordered' | 'borderless' | 'glass' | 'glassProminent'), controlSize('large')]} />`.
  Custom: `AppleButton` in `react-native.md` (Pressable, instant highlight, fade-out release, `borderCurve: 'continuous'`).

### Switch — `#switch`
- An immediate on/off, with no Save button. Classic 51×31 with a 27pt knob and 2pt inset; iOS 26 ≈64×28 with a ≈38×24 oval knob that turns into a glass lens
  while held. On = systemGreen (or the tint); off track = secondarySystemFill.
- Motion: tap, drag the knob 1:1, or flick (projection decides). Classic knob stretches ≈+7pt toward its travel while held. Spring: snappy.
- In a list row, the whole row toggles it.
- **RN:** `<Switch value onValueChange />` from react-native **is** UISwitch: use it. It gets the iOS 26 look and its own haptic. Expo UI: `Toggle`.

### Segmented control — `#segmented`
- 2–5 mutually exclusive views or modes of the same content. Height 32 (28 in bars), inset 2, tertiary-fill background.
  Classic: r≈9 with a white thumb (dark: #636366) r≈7 under a small shadow, and hairline dividers that hide next to the thumb. iOS 26: a capsule, no dividers, glass thumb while dragged.
- Labels are 13pt; the selected one is semibold. You can press the thumb and slide it across; it commits on release with a selection haptic.
- **RN:** `@react-native-segmented-control/segmented-control` (the real UISegmentedControl) or Expo UI `Picker` + `pickerStyle('segmented')`.

### Slider — `#slider`
- Continuous values. Track 4pt (classic) / ≈6 (iOS 26), min track = tint, max = systemFill, thumb 28 (classic) or a ≈38×24 oval that turns to glass while dragged.
  Optional min/max symbols. Stepped sliders snap with a selection haptic, and iOS 26 draws tick marks for them.
- The thumb tracks exactly. The keyboard and accessibility actions step it.
- **RN:** `@react-native-community/slider` (UISlider) or Expo UI `Slider`.

### Stepper — `#stepper`
- Small increments of a value that is always visible next to it. 94×32: two halves with a divider, r8 classic / capsule on iOS 26.
  Hold to auto-repeat (after 0.5s, accelerating). Minus disables at the minimum.
- **RN:** no native wrapper in Expo UI (SDK 58), so build it with the recipe in `react-native.md`.

### Wheel picker — `#wheel-picker`
- A cylinder: 216pt tall, ≈34pt rows of ≈22pt text, a selection band (tertiary fill, r8), and rows that curve and fade toward the edges.
  A flick projects its landing row, then snaps there with smooth plus a selection tick per row.
- **RN:** `@react-native-picker/picker` (UIPickerView) or Expo UI `Picker` + `pickerStyle('wheel')`.

### Date and time picker — `#date-picker`
- **Compact:** value chips (34pt, r6, tertiary fill; text turns tint while open) that open a calendar popover. **Inline:** the calendar sits in the page.
  **Wheels:** the classic spinner. Day cell 44 with a selected circle of 40 (tint fill, white semibold text); today is tint text; weekdays 13pt semibold tertiary.
  Changing month slides the grid in the direction of travel.
- **RN:** `@react-native-community/datetimepicker` with `display="compact" | "inline" | "spinner"`, or Expo UI `DatePicker`.

### Colour well — `#color-well`
- A rainbow ring around the current colour that opens the system picker. In-app palettes: swatch circles with a selection ring that springs in.
- **RN:** Expo UI `ColorPicker`; a palette is plain `Pressable` circles.

### Text field — `#text-field` `#form-fields`
- **No focus ring on iOS.** Focus shows as a tint caret plus the keyboard. 17pt text, placeholder = placeholderText.
  Rounded rect 34pt r5 (system), or filled 44–50pt with tertiary fill (a capsule on iOS 26). A clear button appears while editing with text.
- Errors: a red 13pt footnote under the field plus a red outline, validated on blur, cleared as soon as the input is valid.
- Forms: fields are rows of an inset grouped list, with an optional fixed-width label, and separators that start at the text.
- **RN:** `<TextInput clearButtonMode="while-editing" selectionColor={tint} textContentType=… autoComplete=… returnKeyType=… />`.
  Always set `textContentType` (AutoFill and passwords).

---
## Content

### Inset grouped list — `#inset-grouped`
- Settings, forms, detail screens. Rounded sections inset by the margin on `systemGroupedBackground`. Rows are
  `secondarySystemGroupedBackground`, 44 (classic) / ≈52 (iOS 26) tall. Headers: 13pt CAPS secondary (classic) or larger title case (iOS 26). Footers: 13pt secondary.
- Settings icons: 29–30pt continuous squircles (r7–8) in a system colour with a white symbol.
- Press highlight: instant tertiary fill on touch, fading out ≈350ms after release.
- **RN:** Expo UI `Form` + `Section` (the real SwiftUI form), or `SectionList` + PlatformColors + `borderCurve: 'continuous'`.

### Cell styles and accessories — `#cell-styles`
- Default, subtitle (15pt secondary under the title) and value (secondary trailing value).
- Accessories: disclosure chevron (navigates; tertiary, 14pt, heavy), checkmark (selected; tint), info button (details
  without navigating), badge, switch. Action rows are tint-coloured text; destructive rows are red. Never put a chevron on a row that doesn't navigate.

### Swipe actions — `#swipe-actions`
- Trailing (more, flag, delete) and leading (unread, pin). The buttons share the revealed width as it grows, ≈74 each at rest when open.
  Past ≈60% of the row the last action stretches to fill it (medium impact), and releasing there runs it. Delete collapses the row's height.
- Release: projection decides open vs closed, starting at the finger's speed. Opening another row closes the open one.
- **RN:** `ReanimatedSwipeable` (gesture-handler) with the spring tokens, or `SwipeActions` on an Expo UI `List`.

### Edit mode and reorder — `#edit-mode`
- *Edit* slides rows right to show red ⊖ controls and grips. Tap ⊖: it rotates 90° and a Delete button slides in.
  Dragging a grip lifts the row (shadow, medium impact) while the others spring out of its way, with a selection tick per slot.
- **RN:** `react-native-draggable-flatlist` or a Reanimated list where each row's Y is a spring.

### Disclosure group — `#disclosure`
- An expandable section. The chevron turns right → down on the same spring as the height, so the two arrive together.
- **RN:** Expo UI `DisclosureGroup`, or a Reanimated height plus rotation on one shared value.

### Pull to refresh — `#pull-refresh`
- Spokes appear one by one as you pull. Past the threshold it spins (light impact) and stays open while loading, then springs closed and highlights the new item briefly.
- **RN:** `<RefreshControl refreshing onRefresh />` on the ScrollView/FlatList. It is native, so use it.

### Cards — `#expand-card` `#widgets` `#wallet` `#photo-grid`
- Use cards only for content that is itself a destination (Today stories, widgets, passes), not as a wrapper around rows.
- **Expanding card** (App Store): r≈22, a soft shadow, pressing sinks it to 0.96, and tapping grows it into a full screen (spring d .55 b .12) with
  its corners rounding up to the display radius. Drag down from the top of the story to shrink it interactively (scale 1 → 0.85), and let go to send it home.
  **RN:** `Link.AppleZoom` (alpha, iOS 18+) for the native zoom transition, or Reanimated shared values over the measured rect.
- **Widgets:** 158 / 338×158 / 338×354 on a 393 phone, 16pt padding, r≈22, Rounded numerals, one idea each. They need a native WidgetKit target.
- **Wallet stack:** overlapping cards; the tapped one rises while the others pile at the bottom, staggered ≈25ms each.
- **Grid + zoom:** square tiles with 2pt gaps; the zoom grows a tile from its exact frame to full screen while the background fades in, and it returns to the same frame.

### Paging and shelves — `#paging`
- Full-width pages snap one at a time and drive the page control. Shelves show ≈15% of the next item and snap to item edges.
- **RN:** `FlatList horizontal pagingEnabled` (pages) or `snapToInterval` + `decelerationRate="fast"` (shelves).

---
## Feedback and status

### Activity indicator — `#activity`
- Eight spokes rotating in steps: medium 20, large 37. Only for waits of unknown length; add a label for long ones. **RN:** `<ActivityIndicator />`.

### Progress — `#progress`
- Bar: 4pt capsule, tint on systemFill, easing to each new value on a spring. Show progress inside the control that started it:
  the App Store button goes **GET → circle spinner → ring with a stop square → OPEN**, and you can tap to cancel.

### Gauges and rings — `#gauges`
- Circular gauges show a value in a range, and rings show progress toward a goal. They draw from zero once when first shown, never again on refresh. **RN:** Expo UI `Gauge`, or SVG + Reanimated.

### Badges — `#badges`
- A red oval with a white count. When the count changes it pops (0.5 → 1 bouncy), and it never pulses.

### Notification banner — `#banner`
- Drops in from the top with a small overshoot, sits ≈4s, then leaves upward. A flick up dismisses it early. Radius ≈24 (rounder on iOS 26).

### Dynamic Island / Live Activity — `#dynamic-island`
- Compact (two glanceable pieces) ↔ expanded (the whole activity, ≈371×160, r44). The shape morphs on a bouncy spring and the content crossfades after.
  It needs ActivityKit in a native target; RN only starts and updates it.

### Empty and placeholder states — `#empty-state`
- `ContentUnavailableView` pattern: a 48pt secondary symbol, a Title 2 bold title, one line of secondary help, at most one tinted action.
  Loading: redacted grey bars in the real layout, with **no shimmer**.

---
## Onboarding and system

### Welcome / What's New — `#welcome`
- A 34pt bold title, three features (tinted symbol + headline + subheadline), and one large *Continue* at the bottom. They enter
  staggered 60ms apart, ≤350ms in total, once.
- Ask for permissions in context, right before you need them, with a one-line reason first. Never a wall of prompts on launch.

### App icons — `#home-icons`
- A superellipse (≈64 on the Home Screen, 60 in lists). Long press enters edit mode, where every icon jiggles (±2°, ≈0.26s, each on its own phase).

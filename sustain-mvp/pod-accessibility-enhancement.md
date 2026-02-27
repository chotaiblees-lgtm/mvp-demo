# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 5: People of Determination (POD) Features

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Scope:** Cross-cutting (all screens)  
**Revert Strategy:** CSS classes + context toggle

---

## 🎯 Goal

Implement industry-leading accessibility features that:
1. **Adapt UI** based on user's accessibility needs
2. **Support all impairment types** (visual, motor, cognitive, hearing)
3. **Personalize tasks** based on abilities
4. **Exceed WCAG AAA** compliance
5. **Integrate with UAE accessibility initiatives**

---

## 🔑 Key Insight

POD is not just accessibility - it's a **differentiator**. No competitor does this well.

---

## 🏗️ Architecture

```
POD System
├── AccessibilityContext (React Context)
│   ├── mode: 'standard' | 'visual' | 'motor' | 'cognitive' | 'hearing'
│   ├── highContrast: boolean
│   ├── reducedMotion: boolean
│   ├── textScale: 1 | 1.25 | 1.5 | 2
│   └── voiceEnabled: boolean
├── AccessibilityProvider (wraps App)
├── useAccessibility hook
└── POD-specific CSS classes
```

---

## 📋 Task Breakdown

### Phase 5A: Accessibility Context Setup [15 min]

- [ ] **Task 1.1**: Create AccessibilityContext
  - File: `src/context/AccessibilityContext.tsx`
  - State: mode, settings, preferences
  - Persist: localStorage

- [ ] **Task 1.2**: Create useAccessibility hook
  - Returns: current settings + updater functions
  - Pattern: Similar to useState but with context

- [ ] **Task 1.3**: Wrap App with AccessibilityProvider
  - File: `App.tsx` or main entry
  - Verify: Context available throughout app

- [ ] **Task 1.4**: Add settings detection
  - Detect: `prefers-reduced-motion`
  - Detect: `prefers-contrast`
  - Apply: Automatically on load

---

### Phase 5B: POD Settings Screen [20 min]

- [ ] **Task 2.1**: Add POD toggle in onboarding
  - Location: Inclusivity screen (already exists)
  - Action: Opens POD settings flow

- [ ] **Task 2.2**: Create POD Settings modal/screen
  - Sections: Visual, Motor, Cognitive, Hearing
  - Each: Toggle for specific accommodations

- [ ] **Task 2.3**: Visual impairment options
  - Settings:
    - [ ] High Contrast Mode (7:1 ratio)
    - [ ] Larger Text (1.25x, 1.5x, 2x)
    - [ ] Screen Reader Optimized
    - [ ] Reduced Visual Clutter

- [ ] **Task 2.4**: Motor impairment options
  - Settings:
    - [ ] Large Touch Targets (min 48px)
    - [ ] Simplified Gestures (no swipes)
    - [ ] Extended Timeouts
    - [ ] Voice Control Hints

- [ ] **Task 2.5**: Cognitive impairment options
  - Settings:
    - [ ] Simplified Mode
    - [ ] Step-by-Step Guidance
    - [ ] Reading Assistant
    - [ ] Progress Always Visible

- [ ] **Task 2.6**: Hearing impairment options
  - Settings:
    - [ ] Visual Alerts (no audio-only)
    - [ ] Captions Enabled
    - [ ] Vibration Feedback

---

### Phase 5C: High Contrast Mode [15 min]

- [ ] **Task 3.1**: Create high contrast CSS class
  - File: `src/index.css`
  - Class: `.hc-mode` (high contrast mode)
  
- [ ] **Task 3.2**: Define high contrast palette
  - Background: Pure white (#FFFFFF) or Pure black (#000000)
  - Text: Black on white, White on black
  - Links: Underlined, distinct color
  - Borders: Strong, visible (2px)

- [ ] **Task 3.3**: Apply to all screens
  - Pattern: `className={hcMode ? 'hc-...' : 'normal-...'}`
  - Or: CSS variables with overrides

- [ ] **Task 3.4**: Test contrast ratios
  - Tool: Use browser DevTools
  - Target: 7:1 for all text

---

### Phase 5D: Simplified Mode [15 min]

- [ ] **Task 4.1**: Create simplified layout variants
  - Hide: Complex charts, secondary info
  - Show: Key metrics, primary actions only
  
- [ ] **Task 4.2**: Impact screen simplified
  - Show: 2 metrics (Trees, CO2) + score
  - Hide: Graphs, integrations details

- [ ] **Task 4.3**: Community screen simplified
  - Show: Feed (text only), post button
  - Hide: Stories, complex filters, stats

- [ ] **Task 4.4**: Target screen simplified
  - Show: Active tasks, complete button
  - Hide: Analytics, recommendations

---

### Phase 5E: Screen Reader Optimization [20 min]

- [ ] **Task 5.1**: Add ARIA labels to all screens
  - Pattern: `aria-label="..."` on all interactive elements
  - Focus: Buttons, cards, navigation

- [ ] **Task 5.2**: Add role attributes
  - Roles: `button`, `navigation`, `main`, `region`
  - Landmarks: Proper heading hierarchy (h1, h2, h3)

- [ ] **Task 5.3**: Add aria-live regions
  - For: Dynamic content updates
  - Pattern: `aria-live="polite"` for notifications

- [ ] **Task 5.4**: Add skip links
  - Pattern: "Skip to main content" at top
  - Design: Hidden until focused

- [ ] **Task 5.5**: Add alt text to all images
  - Cover: All screens, all images
  - Pattern: Descriptive, contextual

---

### Phase 5F: Adaptive Tasks (POD-Specific) [15 min]

- [ ] **Task 6.1**: Tag activities with accessibility info
  - Data: Add `accessibilityTags` to SDG_ACTIVITIES
  - Tags: `wheelchair`, `visual`, `motor`, `cognitive`

- [ ] **Task 6.2**: Filter recommendations based on POD mode
  - Logic: If user is in wheelchair mode, don't suggest walking
  - AI: Adjust suggestions based on capabilities

- [ ] **Task 6.3**: Add accessibility indicators to tasks
  - Design: Icon badges showing accommodations
  - Example: Wheelchair icon for accessible events

- [ ] **Task 6.4**: Create POD-specific challenges
  - Examples:
    - Vocal activism (for motor impairments)
    - Audio learning (for visual impairments)
    - Simplified daily tasks (for cognitive)

---

### Phase 5G: Motion & Animation Control [10 min]

- [ ] **Task 7.1**: Respect prefers-reduced-motion
  - Pattern: `@media (prefers-reduced-motion: reduce)`
  - Action: Disable all animations

- [ ] **Task 7.2**: Add animation toggle in settings
  - Options: Full, Reduced, None
  - Persist: localStorage

- [ ] **Task 7.3**: Apply throughout app
  - Replace: `animate-*` with conditional classes
  - Framer Motion: Add `transition` conditionals

---

### Phase 5H: Testing & Verification [15 min]

- [ ] **Task 8.1**: Test with screen reader
  - Tool: VoiceOver (Mac) or NVDA (Windows)
  - Check: All elements announced correctly

- [ ] **Task 8.2**: Test keyboard navigation
  - Tab through entire app
  - Verify: Focus visible, logical order

- [ ] **Task 8.3**: Test high contrast mode
  - Toggle on, browse all screens
  - Verify: All text readable

- [ ] **Task 8.4**: Test simplified mode
  - Toggle on, use app
  - Verify: Essential features work

- [ ] **Task 8.5**: Test reduced motion
  - Enable OS setting
  - Verify: No animations

---

## 🔍 Done Criteria

- [ ] AccessibilityContext implemented
- [ ] POD settings screen accessible from settings
- [ ] High contrast mode works on all screens
- [ ] Simplified mode hides complex UI
- [ ] All images have alt text
- [ ] All buttons have ARIA labels
- [ ] Reduced motion respected
- [ ] Keyboard navigation works
- [ ] Tasks filtered based on accessibility needs

---

## 🎨 Design Guidelines

### High Contrast Colors
```css
--hc-bg: #000000 or #FFFFFF
--hc-text: #FFFFFF or #000000
--hc-link: #0000FF (blue, underlined)
--hc-focus: 2px solid #FFFF00 (yellow)
--hc-border: 2px solid currentColor
```

### Touch Targets
- Minimum: 48x48px (WCAG AAA)
- Recommended: 56x56px for motor impairments
- Spacing: 8px minimum between targets

### Typography Scaling
```css
--text-scale-sm: 1.25  /* 20% larger */
--text-scale-md: 1.5   /* 50% larger */
--text-scale-lg: 2.0   /* 100% larger */
```

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/context/AccessibilityContext.tsx` | NEW CREATE | No |
| `src/index.css` | Add POD classes | YES |
| `App.tsx` | Wrap with provider | YES |
| All screen files | Add ARIA, conditional classes | YES |
| `src/data/sdgActivities.ts` | Add accessibility tags | YES |

---

**End of Action Plan - Phase 5: POD Features**

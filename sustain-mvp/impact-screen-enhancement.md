# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 1: Impact Screen (Dual-Mode Dashboard)

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Approach:** Option C - Dual-Mode Impact Hub  
**Revert Strategy:** Comment out old code (do not delete)

---

## 🎯 Goal

Transform the Impact screen from a passive metrics display into an active, verified data hub with:
1. **Individual Mode**: Personal metrics + integration deep-dives
2. **Organization Mode**: Company contribution + team ranking (when linked)
3. **POD Accessibility**: High contrast, voice narration, simplified view options
4. **No Content Overlap**: Clear differentiation from Target (missions) and Home screens

---

## 🔒 Safety Protocol (MANDATORY)

### Before Any Edit:
```tsx
// =============================================================================
// [BACKUP] ORIGINAL CODE START - DO NOT DELETE
// Date: 2026-01-22
// Reason: Keep for reverting if enhancement fails
// =============================================================================

/* ORIGINAL CODE COMMENTED OUT:
   [paste original code here]
*/

// [BACKUP] ORIGINAL CODE END
// =============================================================================
```

### Revert Process:
1. Uncomment backup code
2. Delete new code
3. Test the rollback

---

## 📋 Task Breakdown

### Phase 1A: Core Structure & Mode Toggle [15 min]

- [ ] **Task 1.1**: Add view mode state → `'personal' | 'organization'`
  - Verify: State toggles correctly via UI switch
  - File: `Impact.tsx` line ~15 (near other state declarations)
  - Comment out: Nothing (additive)

- [ ] **Task 1.2**: Add toggle UI at top of screen
  - Verify: Toggle switches visually between modes
  - File: `Impact.tsx` after header section (~line 160)
  - Design: Pill-shaped segmented control (match existing style)

- [ ] **Task 1.3**: Add organization data mock
  - Verify: Console log shows org data structure
  - File: `Impact.tsx` in data section (~line 40)
  - Data: `{ orgName, teamRank, contribution, department }`

---

### Phase 1B: Enhanced Hero Section [10 min]

- [ ] **Task 2.1**: Add "Verified Impact" badge to hero
  - Verify: Badge shows with verification icon
  - Purpose: Differentiates from competitors (who use estimates)
  - Keep: Current Impact Forecast layout (just enhance)

- [ ] **Task 2.2**: Add integration health indicators to hero
  - Verify: 3 icons (DEWA, RTA, Health) with status dots
  - Design: Mini icons next to forecast title
  - Color: Green dot = connected, Gray = disconnected

---

### Phase 1C: Integration Cards Enhancement [15 min]

- [ ] **Task 3.1**: Expand integration cards to show live data preview
  - Verify: Each card shows a meaningful metric
  - DEWA: "This week: -15% vs neighbors"
  - RTA: "12 metro trips, 89kg CO₂ saved"
  - Health: "8,432 steps today"
  - Comment out: Current simple cards (lines ~240-260)

- [ ] **Task 3.2**: Add "Sync Now" action to each card
  - Verify: Button triggers sync animation
  - Design: Small icon button, subtle

- [ ] **Task 3.3**: Add "Last synced: X min ago" timestamp
  - Verify: Timestamp visible on each card
  - Purpose: Builds trust in data freshness

---

### Phase 1D: Organization Mode Components [20 min]

- [ ] **Task 4.1**: Create Organization Dashboard Card
  - Verify: Shows org name, total impact, rank
  - Design: Gradient card similar to existing style
  - Visible only when: `viewMode === 'organization'`

- [ ] **Task 4.2**: Create Team Ranking Widget
  - Verify: Shows department list with progress bars
  - Design: Leaderboard-style list
  - Mock data: 5 departments with scores

- [ ] **Task 4.3**: Create "Your Contribution" Card
  - Verify: Shows percentage of company total
  - Design: Circular progress + stats
  - Motivational: "You're in top 20% of contributors"

- [ ] **Task 4.4**: Conditional rendering for org components
  - Verify: Components only appear in organization mode
  - Pattern: `{viewMode === 'organization' && <OrgDashboard />}`

---

### Phase 1E: POD Accessibility Features [15 min]

- [ ] **Task 5.1**: Add accessibility toggle in settings area
  - Verify: Toggle switches UI mode
  - Options: Standard, High Contrast, Simplified
  - Design: Icon button at top (fa-universal-access)

- [ ] **Task 5.2**: Implement high contrast mode
  - Verify: Text contrast meets WCAG AAA (7:1 ratio)
  - Changes: White text on dark backgrounds, larger fonts
  - Trigger: CSS class on container

- [ ] **Task 5.3**: Implement simplified view mode
  - Verify: Only shows top 2 metrics + main score
  - Hides: Graphs, complex charts, secondary info
  - Purpose: Reduces cognitive load

- [ ] **Task 5.4**: Add ARIA labels to all interactive elements
  - Verify: Screen reader correctly announces elements
  - Pattern: `aria-label="Your sustainability score is 824, excellent rating"`

- [ ] **Task 5.5**: Ensure focus states are visible
  - Verify: Tab navigation shows clear focus rings
  - Design: 2px emerald outline on focus

---

### Phase 1F: Remove Redundancy [10 min]

- [ ] **Task 6.1**: Audit overlap with Target screen
  - Compare: Review Target.tsx achievements/streaks
  - Document: What's duplicated
  - Decide: Keep in one place only

- [ ] **Task 6.2**: Ensure Impact focuses on OUTCOMES (not missions)
  - Keep: Metrics, integrations, historical data
  - Remove/Hide: Any mission-like elements
  - Differentiator: Target = what to DO, Impact = what you DID

- [ ] **Task 6.3**: Update Recent Contributions section
  - Verify: Only shows completed impact (not active tasks)
  - Design: Timeline style with verification badges

---

### Phase 1G: Export & Share Features [10 min]

- [ ] **Task 7.1**: Add Export Button to header
  - Verify: Button visible, opens modal
  - Design: Small icon button (fa-download)

- [ ] **Task 7.2**: Create Export Modal
  - Verify: Shows export options (PDF, Share, Certificate)
  - Mock: Generates placeholder certificate
  - Purpose: Proven impact for organizations/personal

- [ ] **Task 7.3**: Add Social Share functionality
  - Verify: Share button creates shareable card preview
  - Design: Bottom sheet with social platforms

---

### Phase 1H: Verification & Testing [10 min]

- [ ] **Task 8.1**: Test Individual Mode flow
  - Run app, navigate to Impact
  - Verify all widgets display correctly
  - Check modal interactions work

- [ ] **Task 8.2**: Test Organization Mode flow
  - Toggle to organization mode
  - Verify org widgets appear
  - Verify personal widgets adapt/hide

- [ ] **Task 8.3**: Test POD Features
  - Toggle high contrast mode
  - Tab through all elements (keyboard navigation)
  - Test with screen reader (if available)

- [ ] **Task 8.4**: Visual regression check
  - Compare before/after screenshots
  - Ensure no broken layouts
  - Verify mobile responsiveness

---

## 🔍 Done Criteria

- [ ] Mode toggle switches between Personal and Organization views
- [ ] Integration cards show live data previews (not just status)
- [ ] Organization mode shows company dashboard (when applicable)
- [ ] POD accessibility mode toggle works (high contrast, simplified)
- [ ] All elements have ARIA labels for screen readers
- [ ] Export/Share functionality works
- [ ] No overlap with Target screen content
- [ ] Original code preserved in comments for revert

---

## 📐 Design Guidelines (From Existing)

### Color Palette (Keep Consistent)
- Primary: Emerald (#10B981, #064E3B)
- Integration: DEWA green (#00703C), RTA red (#D71921), Health teal (#00B0B9)
- Background: var(--bg-primary), var(--bg-tertiary)
- Text: var(--text-primary), var(--text-secondary), var(--text-muted)

### Components (Reuse)
- Rounded cards: `rounded-[28px]` or `rounded-[32px]`
- Shadows: `shadow-sm`, `shadow-lg shadow-{color}-200`
- Gradients: `bg-gradient-to-br from-X to-Y`
- Spacing: Tailwind scale (gap-3, p-5, mb-4)

### Typography
- Headings: `font-black uppercase tracking-widest text-[10px]`
- Values: `text-3xl font-extrabold font-jakarta`
- Labels: `text-[10px] font-bold uppercase`

---

## 🚨 Vision Alignment Check

Before marking complete, verify:

1. **Verified Data**: ✅ Integration cards show REAL data (not estimates)
2. **Wda Value**: ✅ All actions connect to Wda earning potential
3. **POD-First**: ✅ Accessibility is built-in, not an afterthought
4. **Dual Experience**: ✅ Both individual and org modes work
5. **UAE-Specific**: ✅ DEWA, RTA, UAE context preserved
6. **No Copying**: ✅ Original approach, not competitor clone

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/screens/Impact.tsx` | Major Edit | YES - Comment out replaced sections |
| `src/index.css` | Minor Add | Optional - Add accessibility classes |

---

## 🔄 Revert Instructions

If enhancement fails or needs rollback:

1. Open `Impact.tsx`
2. Find `// [BACKUP] ORIGINAL CODE START` markers
3. Delete new code between markers
4. Uncomment original code
5. Save and verify

---

**End of Action Plan - Phase 1: Impact Screen**

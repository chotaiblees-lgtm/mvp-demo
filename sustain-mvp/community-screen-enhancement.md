# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 2: Community Screen Restructure

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Revert Strategy:** Comment out old code (do not delete)

---

## 🎯 Goal

Restructure the Community screen to:
1. **Reduce clutter** - Move Rewards to dedicated screen
2. **Enhance social features** - Friend circles, family tagging, better connections
3. **Add organization layer** - Company challenges, team leaderboards
4. **Boost blog platform** - Write + earn Wda system
5. **POD accessibility** - Screen reader, alt text, simplified navigation

---

## 📊 Current State Analysis

| Component | Lines | Status | Action |
|-----------|-------|--------|--------|
| Header + User Info | 307-385 | ✅ Good | Keep, add org badge |
| Stories | 403-420 | ✅ Good | Keep |
| Feed Posts | 422-458 | ✅ Good | Add friend circle filter |
| Reward Tab | 460-465 | ⚠️ Move | Extract to dedicated screen |
| Hub Tab | 467-600 | ✅ Good | Add org challenges |
| Global Goals Carousel | 470-530 | ✅ Excellent | Keep |
| Tribes | 532-552 | ✅ Good | Keep |
| Blog Section | 554-598 | 🔄 Enhance | Add write/earn Wda |
| FAB Button | 603-612 | ✅ Good | Keep |
| Modals | 614-1036 | ✅ Good | Add POD labels |

---

## 🔒 Safety Protocol (MANDATORY)

Same pattern as Phase 1 - comment out old code, never delete.

---

## 📋 Task Breakdown

### Phase 2A: Reward Tab Extraction [10 min]

- [ ] **Task 1.1**: Create new tab structure (Feed / Hub / Connect)
  - Verify: 3 tabs visible, Reward removed
  - Replace: 'reward' tab with 'connect' tab
  - Comment out: Lines ~375-384 reward button

- [ ] **Task 1.2**: Update viewMode type
  - Verify: Type shows `'feed' | 'hub' | 'connect'`
  - File: Community.tsx line ~49

- [ ] **Task 1.3**: Create placeholder for Connect tab view
  - Verify: Connect tab shows new content
  - Design: Friend circles UI (see Phase 2C)

---

### Phase 2B: Organization Integration [15 min]

- [ ] **Task 2.1**: Add organization state
  - State: `isOrganizationLinked`, `orgData`
  - Mock data: company name, department

- [ ] **Task 2.2**: Add org badge to header
  - Verify: Badge shows next to user level
  - Design: Small company logo + name
  - Conditional: Only if `isOrganizationLinked`

- [ ] **Task 2.3**: Add Organization Challenges section to Hub
  - Verify: New section below Global Goals
  - Design: Similar card style, company branding
  - Data: Team challenges, department competitions

- [ ] **Task 2.4**: Add Team Leaderboard widget
  - Verify: Shows team ranking in org
  - Design: Compact horizontal list
  - Conditional: Only if organization linked

---

### Phase 2C: Friend Circles Implementation [20 min]

- [ ] **Task 3.1**: Create Connect tab view
  - Verify: Tab shows friend circles UI
  - Structure: Tabs for Family / Friends / Work / Followers

- [ ] **Task 3.2**: Build Friend Circle tabs
  - Verify: Each circle shows filtered connections
  - Design: Horizontal pill tabs at top
  - Data: Use existing `relation` field from posts

- [ ] **Task 3.3**: Create Connection Cards
  - Verify: Each connection shows name, avatar, relation, Wda
  - Actions: Message, View Profile, Remove

- [ ] **Task 3.4**: Add "Tag Family" feature
  - Verify: Modal for tagging family members
  - Purpose: Family sustainability tracking
  - Design: Search + select interface

- [ ] **Task 3.5**: Add friend activity feed
  - Verify: Shows what friends are doing
  - Design: Compact activity stream
  - Filter: By circle (Family, Friends, Work)

---

### Phase 2D: Blog Platform Enhancement [15 min]

- [ ] **Task 4.1**: Enhance Create Blog modal
  - Verify: Rich text editor visible
  - Features: Title, category, content, image upload
  - Wda display: "Earn 50-200 Wda for quality content"

- [ ] **Task 4.2**: Add blog engagement Wda
  - Verify: Blogs show earned Wda from views/likes
  - Design: +5 Wda per 100 views, +1 per like
  - Display: Author earnings visible

- [ ] **Task 4.3**: Add reading Wda rewards
  - Verify: "You earned X Wda for reading"
  - Trigger: After 2 min reading time
  - Design: Toast notification

- [ ] **Task 4.4**: Add blog categories filter
  - Verify: Filter tabs (All, Tips, Innovation, Personal)
  - Design: Horizontal scroll pills

---

### Phase 2E: Feed Enhancements [10 min]

- [ ] **Task 5.1**: Add friend circle filter to feed
  - Verify: Toggle to filter by Family/Friends/Work/All
  - Design: Small filter icon in header

- [ ] **Task 5.2**: Add "Following Activity" section
  - Verify: Shows recent activity from followed users
  - Design: Compact cards (Ahmed planted a tree)

- [ ] **Task 5.3**: Add organization posts filter
  - Verify: Toggle to see org-only posts
  - Conditional: Only if organization linked

---

### Phase 2F: POD Accessibility [15 min]

- [ ] **Task 6.1**: Add ARIA labels to all interactive elements
  - Pattern: `aria-label="Post from Ahmed about beach cleanup"`
  - Cover: Posts, buttons, tabs, modals

- [ ] **Task 6.2**: Add alt text to all images
  - Verify: Screen reader describes images
  - Pattern: `alt="Ahmed at beach cleanup event"`

- [ ] **Task 6.3**: Ensure focus states visible
  - Verify: Tab navigation shows clear outlines
  - Design: 2px emerald focus ring

- [ ] **Task 6.4**: Add simplified navigation mode
  - Verify: Toggle reduces visible elements
  - Hides: Stories, advanced filters
  - Shows: Feed, Post button, basic navigation

- [ ] **Task 6.5**: Add voice posting option placeholder
  - Verify: Microphone icon in create post
  - Design: "Tap to speak your post"
  - Note: Actual voice rec requires backend

---

### Phase 2G: Verification & Testing [10 min]

- [ ] **Task 7.1**: Test new tab structure
  - Run app, verify Feed/Hub/Connect tabs work
  - Check animations are smooth

- [ ] **Task 7.2**: Test organization features
  - Toggle org mode, verify widgets appear
  - Check org challenges display

- [ ] **Task 7.3**: Test friend circles
  - Navigate to Connect tab
  - Filter by each circle, verify filtering works

- [ ] **Task 7.4**: Test blog enhancements
  - Create new blog, verify Wda display
  - Read blog, check reading reward trigger

- [ ] **Task 7.5**: Test POD features
  - Tab through elements, verify focus visible
  - Check ARIA labels with inspection

---

## 🔍 Done Criteria

- [ ] Reward tab extracted (moved to dedicated screen)
- [ ] Connect tab added with friend circles
- [ ] Organization challenges visible (when linked)
- [ ] Blog platform shows Wda earning potential
- [ ] Feed can filter by friend circles
- [ ] All images have alt text
- [ ] All interactive elements have ARIA labels
- [ ] Original code preserved in comments

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/screens/Community.tsx` | Major Edit | YES |
| `src/components/RewardView.tsx` | Minor (move to Rewards screen) | YES |

---

**End of Action Plan - Phase 2: Community Screen**

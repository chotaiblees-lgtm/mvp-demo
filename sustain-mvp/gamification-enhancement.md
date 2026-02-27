# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 7: Gamification Boost

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Scope:** Cross-cutting (all screens)  
**Revert Strategy:** Feature flags + context

---

## 🎯 Goal

Enhance gamification to create addictive engagement:
1. **Streaks & Habits** - Daily engagement loops
2. **Levels & Progression** - Long-term motivation
3. **Achievements** - Discovery and pride
4. **Seasonal Events** - Time-limited excitement
5. **Social Competition** - Friend challenges

---

## 📊 Current Gamification

| Feature | Status | Enhancement |
|---------|--------|-------------|
| Wda Points | ✅ Exists | Add earning animations |
| Badges | ✅ Exists (RewardView) | Add more, make discoverable |
| Leaderboard | ✅ Exists | Add filters, friend comparison |
| Challenges | ✅ Exists | Add streak bonuses |
| Levels | ⚠️ Basic (Lvl 12 shown) | Full progression system |
| Streaks | ⚠️ Basic (Target screen) | Expand throughout app |

---

## 📋 Task Breakdown

### Phase 7A: Streak System Enhancement [20 min]

- [ ] **Task 1.1**: Create StreakContext
  - File: `src/context/StreakContext.tsx`
  - Track: Current streak, longest, history, freeze count

- [ ] **Task 1.2**: Add streak tracking logic
  - Trigger: Any activity completion
  - Reset: Missed day (midnight check)
  - Grace: 1 freeze per month

- [ ] **Task 1.3**: Add global streak indicator
  - Location: Navigation bar or header
  - Design: Fire icon + number
  - Animation: Flame animation at milestones

- [ ] **Task 1.4**: Create streak milestone rewards
  - 7 days: 50 bonus Wda
  - 30 days: 200 bonus Wda + badge
  - 100 days: 500 bonus Wda + rare badge
  - 365 days: 2000 bonus Wda + legendary badge

- [ ] **Task 1.5**: Add streak freeze UI
  - Design: "Use Freeze" button when missed day
  - Options: Watch ad, spend 50 Wda
  - Limit: 1 per month free, more cost Wda

---

### Phase 7B: Level System [20 min]

- [ ] **Task 2.1**: Create LevelContext
  - File: `src/context/LevelContext.tsx`
  - Track: Current level, XP, next level XP

- [ ] **Task 2.2**: Define level progression
  - Levels: 1-100
  - XP curve: Exponential (harder at higher levels)
  - Sources: Wda earned = XP gained

- [ ] **Task 2.3**: Create level-up celebration
  - Trigger: When XP crosses level threshold
  - Animation: Confetti + modal
  - Content: "You reached Level X!"

- [ ] **Task 2.4**: Add level perks
  - Level 10: Unlock custom profile colors
  - Level 25: Unlock special badges
  - Level 50: Premium marketplace access
  - Level 100: Legendary status + perks

- [ ] **Task 2.5**: Display level throughout app
  - Locations: Profile, posts, leaderboard
  - Design: Colored badge (bronze→silver→gold→platinum)

---

### Phase 7C: Achievement System Expansion [20 min]

- [ ] **Task 3.1**: Create comprehensive achievement list
  - Categories: Beginner, Social, Impact, Rare, Legendary
  - Total: 50+ achievements

- [ ] **Task 3.2**: Add hidden achievements
  - Examples:
    - "Night Owl" - Complete task after midnight
    - "Early Bird" - Complete task before 6 AM
    - "Perfectionist" - 100% monthly completion
    - "Easter Egg" - Find hidden UI feature

- [ ] **Task 3.3**: Create achievement notification
  - Trigger: When achievement unlocked
  - Animation: Slide-in + glow effect
  - Sound: Optional chime (respects settings)

- [ ] **Task 3.4**: Add achievement showcase
  - Location: Profile screen
  - Design: Trophy case layout
  - Feature: Pin favorite achievements

- [ ] **Task 3.5**: Add rarity indicators
  - Common: 50%+ users have it (gray)
  - Uncommon: 25-50% (green)
  - Rare: 10-25% (blue)
  - Epic: 1-10% (purple)
  - Legendary: <1% (gold glow)

---

### Phase 7D: Seasonal Events [15 min]

- [ ] **Task 4.1**: Create event system architecture
  - Data: Event name, dates, challenges, rewards
  - Logic: Time-based activation

- [ ] **Task 4.2**: Design UAE National Day event
  - Date: November 28 - December 5
  - Theme: UAE colors, national symbols
  - Challenges: UAE-specific sustainability
  - Rewards: Exclusive UAE badge

- [ ] **Task 4.3**: Design Earth Day event
  - Date: April 15-25
  - Theme: Global green
  - Challenges: Extra impact activities
  - Rewards: Earth badge, bonus Wda

- [ ] **Task 4.4**: Design Ramadan event
  - Date: Ramadan period
  - Theme: Giving, sustainability
  - Challenges: Donation, food waste reduction
  - Rewards: Charity badge

- [ ] **Task 4.5**: Create event banner UI
  - Location: Home screen top
  - Design: Themed banner with countdown
  - Action: Tap to see event details

---

### Phase 7E: Social Competition [15 min]

- [ ] **Task 5.1**: Create friend challenge feature
  - Type: 1v1 challenge
  - Duration: 1 day, 3 days, 7 days
  - Stakes: Wda wager (optional)

- [ ] **Task 5.2**: Create group battles
  - Type: Team vs team
  - Formation: Create team or join existing
  - Competition: Weekly impact showdown

- [ ] **Task 5.3**: Add "Challenge Friend" button
  - Location: Friend profile, leaderboard
  - Flow: Select challenge → Set duration → Send invite

- [ ] **Task 5.4**: Create competition results UI
  - Design: VS screen with both profiles
  - Content: Metrics breakdown, winner announcement
  - Rewards: Winner gets Wda bonus

---

### Phase 7F: Reward Tier System [15 min]

- [ ] **Task 6.1**: Define tier structure
  - Bronze: 0-1000 lifetime Wda
  - Silver: 1001-5000
  - Gold: 5001-15000
  - Platinum: 15001-50000
  - Diamond: 50001+

- [ ] **Task 6.2**: Add tier benefits
  - Bronze: Standard rates
  - Silver: 5% bonus Wda on tasks
  - Gold: 10% bonus + priority support
  - Platinum: 15% bonus + exclusive offers
  - Diamond: 20% bonus + VIP access

- [ ] **Task 6.3**: Create tier display
  - Location: Profile, wallet, posts
  - Design: Colored tier badge with icon

- [ ] **Task 6.4**: Add tier progress indicator
  - Design: Progress bar to next tier
  - Content: "X Wda to reach Gold"

---

### Phase 7G: Wda Earning Animations [10 min]

- [ ] **Task 7.1**: Create Wda popup animation
  - Trigger: When earning Wda
  - Design: Coins floating up + number
  - Duration: 2 seconds

- [ ] **Task 7.2**: Add combo multiplier visual
  - Trigger: Multiple tasks in short time
  - Design: "2x COMBO!" flash
  - Effect: Bonus Wda for consecutive completions

- [ ] **Task 7.3**: Add daily bonus popup
  - Trigger: First action of the day
  - Content: "Daily bonus: +10 Wda!"
  - Animation: Present box opening

---

### Phase 7H: Testing & Verification [10 min]

- [ ] **Task 8.1**: Test streak system
  - Complete task, verify streak increments
  - Simulate missed day, verify reset
  - Test streak freeze

- [ ] **Task 8.2**: Test level system
  - Earn XP, verify level progress
  - Trigger level-up, verify celebration

- [ ] **Task 8.3**: Test achievements
  - Trigger achievement, verify notification
  - Check achievement appears in collection

- [ ] **Task 8.4**: Test social challenges
  - Send challenge to friend
  - Complete and verify winner determined

---

## 🔍 Done Criteria

- [ ] Streak system with global indicator
- [ ] Level system (1-100) with perks
- [ ] 50+ achievements with rarity
- [ ] Event banner for seasonal content
- [ ] Friend challenge feature
- [ ] Tier system with benefits
- [ ] Wda earning animations

---

## 🎨 Design Guidelines

### Streak Indicator
- Icon: 🔥 Fire emoji or fa-fire
- Color: Orange gradient
- Animation: Pulse at milestones

### Level Badge
- Bronze: #CD7F32
- Silver: #C0C0C0
- Gold: #FFD700
- Platinum: #E5E4E2
- Diamond: #B9F2FF (with sparkle)

### Achievement Cards
- Unlocked: Full color, glow effect
- Locked: Grayscale, question mark
- Progress: Circular progress indicator

### Event Banners
- Height: 80-100px
- Style: Themed gradients
- Countdown: Days/hours remaining

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/context/StreakContext.tsx` | NEW CREATE | No |
| `src/context/LevelContext.tsx` | NEW CREATE | No |
| `src/data/achievements.ts` | NEW CREATE | No |
| `src/data/events.ts` | NEW CREATE | No |
| Navigation component | Add streak indicator | YES |
| Profile screen | Add achievements showcase | YES |
| Home screen | Add event banner | YES |

---

**End of Action Plan - Phase 7: Gamification Boost**

# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 3: Rewards & Wallet Screen (NEW)

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Revert Strategy:** New file - delete if needed

---

## 🎯 Goal

Create a dedicated Rewards screen that serves as the **heart of Wda value proposition**:
1. **Wallet view** - Wda balance, transaction history
2. **Conversion hub** - Wda → AED, loyalty points
3. **Marketplace** - Partner offers, redemption
4. **Loyalty integration** - ADNOC, Emirates, Carrefour

**THE HOOK**: Users can convert Wda to real money or loyalty points!

---

## 📊 Current State

- RewardView component exists in `src/components/RewardView.tsx`
- Shows leaderboard and awards
- Embedded in Community screen
- **Missing**: Wallet, conversion, marketplace, loyalty

---

## 🏗️ Architecture

```
Rewards Screen
├── Wallet Section (Hero)
│   ├── Wda Balance (large)
│   ├── Conversion quick actions
│   └── Transaction history preview
├── Conversion Hub
│   ├── Wda → AED calculator
│   ├── Loyalty partner cards
│   └── Real-time rates
├── Marketplace
│   ├── Partner offers
│   ├── Sustainability products
│   └── Event tickets
└── My Rewards
    ├── Awards (existing)
    └── Leaderboard (existing)
```

---

## 📋 Task Breakdown

### Phase 3A: Create Rewards Screen File [15 min]

- [ ] **Task 1.1**: Create new screen file
  - Path: `src/screens/Rewards.tsx`
  - Template: Copy structure from Impact.tsx

- [ ] **Task 1.2**: Add screen to navigation
  - File: `App.tsx` or main navigation
  - Verify: Screen accessible from bottom nav or Community

- [ ] **Task 1.3**: Update types if needed
  - File: `src/types.ts`
  - Add: ScreenName.REWARDS

---

### Phase 3B: Wallet Section (Hero) [20 min]

- [ ] **Task 2.1**: Create Wallet Hero Card
  - Design: Dark gradient (similar to Impact forecast)
  - Content: Large Wda balance, "Total Earned" label
  - Animation: Count-up effect on balance

- [ ] **Task 2.2**: Add quick conversion buttons
  - Design: 3 pill buttons (Cash Out, Convert, History)
  - Actions: Open respective modals

- [ ] **Task 2.3**: Add transaction history preview
  - Design: Last 3 transactions
  - Data: Mock transactions (earned, spent, converted)
  - CTA: "View All" button

- [ ] **Task 2.4**: Add "Pending Wda" indicator
  - Verify: Shows Wda being processed
  - Design: Small badge with pulse animation

---

### Phase 3C: Conversion Hub [25 min]

- [ ] **Task 3.1**: Create Conversion Calculator Card
  - Design: Input field for Wda amount
  - Output: Real-time AED equivalent
  - Rate: 100 Wda = 1 AED (configurable)

- [ ] **Task 3.2**: Add Loyalty Partner Cards
  - Partners: ADNOC, Emirates Skywards, Carrefour Share, Etihad Guest
  - Design: Horizontal scrolling cards with logos
  - Each card: Conversion rate, partner logo, CTA

- [ ] **Task 3.3**: Create Conversion Modal
  - Verify: Opens on partner card tap
  - Content: Input amount, preview output, confirm button
  - Validation: Minimum conversion, balance check

- [ ] **Task 3.4**: Add "Best Rate" indicator
  - Verify: Shows which partner has best rate today
  - Design: Star badge on best partner card

- [ ] **Task 3.5**: Add conversion confirmation flow
  - Verify: Success animation after conversion
  - Design: Checkmark + balance update animation

---

### Phase 3D: Marketplace Section [20 min]

- [ ] **Task 4.1**: Create Partner Offers Grid
  - Design: 2-column card grid
  - Data: Starbucks, Carrefour, Spinneys (existing + new)
  - Each card: Discount, Wda cost, partner logo

- [ ] **Task 4.2**: Add Wda price tags
  - Verify: Each offer shows Wda cost
  - Design: Amber badge with coins icon

- [ ] **Task 4.3**: Create Offer Detail Modal
  - Verify: Shows full offer details
  - Content: Description, terms, redeem button
  - Action: Deduct Wda, show voucher code

- [ ] **Task 4.4**: Add "Products" category
  - Design: Sustainability products section
  - Examples: Reusable bags, solar chargers, eco kits
  - Note: Future expansion point

- [ ] **Task 4.5**: Add "Events" category
  - Design: Eco-event tickets section
  - Examples: Beach cleanup, tree planting, workshops
  - Wda: Discounted tickets or free with Wda

---

### Phase 3E: Migrate Existing Components [10 min]

- [ ] **Task 5.1**: Move RewardView content to new screen
  - Awards section → My Rewards tab
  - Leaderboard → My Rewards tab
  - Keep: Existing styling

- [ ] **Task 5.2**: Create tabbed view for Rewards
  - Tabs: Wallet / Marketplace / My Rewards
  - Default: Wallet

- [ ] **Task 5.3**: Update Community screen
  - Remove: Reward tab
  - Verify: Community has Feed/Hub/Connect only

---

### Phase 3F: POD Accessibility [10 min]

- [ ] **Task 6.1**: Voice-guided conversion
  - Design: "Tap to hear your options" button
  - Content: Reads out conversion rates

- [ ] **Task 6.2**: High contrast mode support
  - Verify: All text readable in high contrast
  - Design: Dark text on light backgrounds

- [ ] **Task 6.3**: Screen reader optimization
  - ARIA: All balances, buttons, cards
  - Pattern: "Your balance is 2,850 Wda"

- [ ] **Task 6.4**: Simplified checkout flow
  - Verify: Maximum 3 taps to redeem
  - Design: Clear buttons, minimal distractions

---

### Phase 3G: Verification & Testing [10 min]

- [ ] **Task 7.1**: Test wallet display
  - Verify: Balance shows correctly
  - Check: Transaction history loads

- [ ] **Task 7.2**: Test conversion flow
  - Convert Wda to loyalty partner
  - Verify: Balance updates, confirmation shows

- [ ] **Task 7.3**: Test marketplace redemption
  - Select offer, redeem
  - Verify: Wda deducted, voucher displayed

- [ ] **Task 7.4**: Test navigation
  - Access from Community or bottom nav
  - Verify: Back navigation works

---

## 🔍 Done Criteria

- [ ] Dedicated Rewards screen exists
- [ ] Wallet shows Wda balance prominently
- [ ] Conversion calculator works
- [ ] At least 4 loyalty partners shown
- [ ] Marketplace offers are redeemable
- [ ] Awards/Leaderboard migrated
- [ ] POD accessibility implemented
- [ ] Navigation updated

---

## 🎨 Design Guidelines

### Wallet Hero
- Background: Dark gradient (slate-900 to emerald-900)
- Balance: 48px+ font, white, bold
- Coins icon: Animated pulse

### Conversion Cards
- Partner logos: Official SVGs
- Rates: Clear, updated display
- Best rate: Gold star indicator

### Marketplace
- Card style: White, rounded-[28px], shadow-sm
- Price: Amber/orange Wda badge
- CTA: Emerald gradient button

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/screens/Rewards.tsx` | NEW CREATE | No (new file) |
| `src/screens/Community.tsx` | Minor Edit | YES |
| `src/components/RewardView.tsx` | Content migrated | YES |
| `src/types.ts` | Add ScreenName | No |
| `App.tsx` | Add navigation | YES |

---

**End of Action Plan - Phase 3: Rewards & Wallet Screen**

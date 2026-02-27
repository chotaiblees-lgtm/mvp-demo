# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 4: Shop & Market Section (NEW)

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Revert Strategy:** New file - delete if needed

---

## 🎯 Goal

Create a sustainable marketplace that:
1. **Products** - Eco-friendly products from UAE vendors
2. **Services** - Green services (solar, recycling pickup)
3. **Experiences** - Eco-tours, workshops, events
4. **Wda Integration** - Earn/spend Wda on purchases

---

## 📊 Strategy Decision

### Option Chosen: Hybrid Marketplace
- **Shop Tab**: Physical products
- **Services Tab**: Green services  
- **Experiences Tab**: Events & workshops
- **Wda Boost**: Earn extra Wda for sustainable purchases

---

## 📋 Task Breakdown

### Phase 4A: Create Shop Screen [15 min]

- [ ] **Task 1.1**: Create Shop screen file
  - Path: `src/screens/Shop.tsx`
  - Template: Standard screen structure

- [ ] **Task 1.2**: Add to navigation
  - Location: Bottom nav or accessible from Rewards
  - Icon: fa-store or fa-shopping-bag

- [ ] **Task 1.3**: Design screen header
  - Title: "Eco Market"
  - Subtitle: "Sustainable shopping, Wda rewards"
  - Search bar: Product search

---

### Phase 4B: Product Categories [20 min]

- [ ] **Task 2.1**: Create category tabs
  - Categories: All, Home, Travel, Fashion, Tech
  - Design: Horizontal scroll pills

- [ ] **Task 2.2**: Create Product Grid
  - Design: 2-column card grid
  - Card: Image, name, price, Wda boost badge
  - Style: Match existing card design

- [ ] **Task 2.3**: Add mock products
  - Examples:
    - Reusable Water Bottle (AED 59, +50 Wda)
    - Bamboo Cutlery Set (AED 35, +30 Wda)
    - Solar Phone Charger (AED 149, +150 Wda)
    - Organic Cotton Tote (AED 25, +25 Wda)
    - Beeswax Wraps Set (AED 45, +40 Wda)

- [ ] **Task 2.4**: Create Product Detail Modal
  - Content: Image carousel, description, specs
  - Actions: Add to cart, Buy now
  - Wda display: "Earn X Wda with this purchase"

---

### Phase 4C: Services Section [15 min]

- [ ] **Task 3.1**: Create Services tab view
  - Design: List of service cards
  - Each: Provider name, service type, price range

- [ ] **Task 3.2**: Add mock services
  - Examples:
    - Solar Panel Installation (DEWA certified)
    - E-waste Recycling Pickup (Free)
    - Organic Cleaning Service
    - EV Charging Installation
    - Composting Setup Service

- [ ] **Task 3.3**: Create Service Detail Modal
  - Content: Provider info, reviews, contact
  - CTA: "Request Quote" or "Book Now"
  - Wda: Earn bonus for using green services

---

### Phase 4D: Experiences Section [15 min]

- [ ] **Task 4.1**: Create Experiences tab view
  - Design: Card carousel/grid
  - Each: Event image, title, date, Wda reward

- [ ] **Task 4.2**: Add mock experiences
  - Examples:
    - Beach Cleanup Jumeirah (Free, +300 Wda)
    - Ghaf Tree Planting (AED 50, +500 Wda)
    - Zero Waste Workshop (AED 100, +200 Wda)
    - Desert Conservation Tour (AED 250, +400 Wda)
    - Urban Farming Class (AED 75, +150 Wda)

- [ ] **Task 4.3**: Create Experience Detail Modal
  - Content: Full description, schedule, location map
  - CTA: "Register" or "Book Spot"
  - Integration: Could link to Community events

---

### Phase 4E: Wda Integration [15 min]

- [ ] **Task 5.1**: Add "Wda Boost" badges to products
  - Design: Amber badge showing Wda earned
  - Position: Top-right of product card

- [ ] **Task 5.2**: Add "Pay with Wda" option
  - Verify: Checkout shows Wda payment option
  - Rate: 100 Wda = 1 AED discount

- [ ] **Task 5.3**: Create checkout flow
  - Steps: Cart → Payment → Confirmation
  - Options: AED, Wda, or mixed payment

- [ ] **Task 5.4**: Add purchase history
  - Design: Transaction list in profile
  - Each: Product, date, Wda earned

---

### Phase 4F: POD Accessibility [10 min]

- [ ] **Task 6.1**: Voice search
  - Design: Microphone icon in search bar
  - Note: Placeholder for future implementation

- [ ] **Task 6.2**: Product descriptions with audio
  - Design: Speaker icon for read-aloud
  - Content: Product name and description

- [ ] **Task 6.3**: Accessibility ratings
  - For services: Wheelchair access, signing available
  - Design: Icon badges on service cards

- [ ] **Task 6.4**: Easy checkout flow
  - Verify: Maximum 3 steps to purchase
  - Large buttons, clear pricing

---

### Phase 4G: Verification & Testing [10 min]

- [ ] **Task 7.1**: Test product browsing
  - Switch categories, verify filtering
  - Open product detail, check info

- [ ] **Task 7.2**: Test services flow
  - View services, open detail
  - Check "Request Quote" works

- [ ] **Task 7.3**: Test experiences
  - Browse events, register for one
  - Verify Wda reward display

- [ ] **Task 7.4**: Test Wda payment
  - Add to cart, pay with Wda
  - Verify balance update

---

## 🔍 Done Criteria

- [ ] Shop screen accessible from navigation
- [ ] Three tabs: Products, Services, Experiences
- [ ] At least 5 products with Wda boost
- [ ] At least 5 services listed
- [ ] At least 5 experiences/events
- [ ] Wda earn/spend integration works
- [ ] POD features (voice, audio, accessibility ratings)

---

## 🎨 Design Guidelines

### Product Cards
- Image: Square or 4:3 ratio
- Name: Bold, 14px
- Price: Green text for AED, Amber for Wda
- Badge: "Earn +X Wda" in amber

### Service Cards
- Icon: Provider type icon
- Title: Service name
- Subtitle: Provider name
- CTA: Emerald button

### Experience Cards
- Image: Full width, rounded top
- Overlay: Date badge
- Title: Event name
- Wda: Prominent reward badge

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/screens/Shop.tsx` | NEW CREATE | No |
| `src/types.ts` | Add ScreenName | No |
| Navigation file | Add route | YES |

---

**End of Action Plan - Phase 4: Shop & Market Section**

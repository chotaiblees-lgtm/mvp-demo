# SUSTAIN APP ENHANCEMENT - ACTION PLAN
# Phase 6: Organization Experience & Dual Dashboard

**Version:** 1.0  
**Date:** January 22, 2026  
**Status:** Ready for Execution  
**Scope:** Cross-cutting (all screens)  
**Revert Strategy:** Context toggle + conditional rendering

---

## 🎯 Goal

Implement a dual-experience system where:
1. **Individual users** see personal dashboard (current default)
2. **Organization-linked users** see enhanced corporate view
3. **Admins/Managers** get additional management features
4. **Data separation** ensures privacy and compliance

---

## 🔑 Key Differentiator

Unlike competitors (Pawprint = B2B only, others = B2C only), we serve **BOTH** seamlessly.

---

## 🏗️ Architecture

```
Organization System
├── OrganizationContext (React Context)
│   ├── isLinked: boolean
│   ├── organization: { id, name, logo, department }
│   ├── role: 'employee' | 'manager' | 'admin'
│   └── teamData: { rank, members, goals }
├── OrganizationProvider (wraps App)
├── useOrganization hook
└── Conditional screen components
```

---

## 📋 Task Breakdown

### Phase 6A: Organization Context Setup [15 min]

- [ ] **Task 1.1**: Create OrganizationContext
  - File: `src/context/OrganizationContext.tsx`
  - State: org data, role, team info
  - Persist: localStorage (mock), API later

- [ ] **Task 1.2**: Create useOrganization hook
  - Returns: org data + role + team stats
  - Functions: linkOrganization, unlinkOrganization

- [ ] **Task 1.3**: Wrap App with OrganizationProvider
  - File: `App.tsx`
  - Verify: Context available throughout

- [x] **Task 1.4**: Create mock organization data
  - Companies: "Green Tech Dubai", "EcoSolutions UAE"
  - Departments: Engineering, Marketing, HR
  - Roles: Employee, Manager, Admin

---

### Phase 6B: Organization Linking Flow [20 min]

- [ ] **Task 2.1**: Add "Link Organization" in settings
  - Location: Profile or Settings screen
  - Design: Card with company search/code entry

- [ ] **Task 2.2**: Create Organization Search Modal
  - Search: By company name or code
  - Results: Company cards with logos
  - Action: "Request to Join"

- [ ] **Task 2.3**: Create Company Code Entry
  - Input: 6-digit company code
  - Verify: Validates against mock data
  - Success: Links user to organization

- [ ] **Task 2.4**: Add email verification step
  - Check: Company email domain
  - Pattern: user@company.ae
  - Note: Mock verification for now

- [x] **Task 2.5**: Show success confirmation
  - Design: Welcome to [Company] card
  - Content: Your role, department, team

---

### Phase 6C: Dual Dashboard - Home Screen [15 min]

- [ ] **Task 3.1**: Add organization badge to header
  - Design: Small company logo + name
  - Position: Next to user name/level
  - Conditional: Only if linked

- [ ] **Task 3.2**: Add "Organization View" toggle
  - Design: Switch in header
  - States: Personal / Organization
  - Animation: Smooth transition

- [ ] **Task 3.3**: Create Organization Dashboard Widget
  - Content: Company impact, your contribution
  - Design: Dark gradient card (like hero)
  - Conditional: Only in org mode

- [x] **Task 3.4**: Add Team Activity Widget
  - Content: "3 colleagues also completed this task"
  - Design: Avatar stack + message
  - Purpose: Social proof for engagement

---

### Phase 6D: Dual Dashboard - Impact Screen [15 min]

- [ ] **Task 4.1**: Create Organization Impact Hero
  - Content: Company-wide impact stats
  - Design: Large metrics (Trees, CO2, Wda)
  - Toggle: Personal vs Company view

- [ ] **Task 4.2**: Add "Your Contribution" card
  - Content: % of company total you contributed
  - Design: Circular progress + rank
  - Motivation: "Top 10% contributor"

- [ ] **Task 4.3**: Add Department Leaderboard
  - Content: Ranking of departments
  - Design: Horizontal bar chart
  - Highlight: User's department

- [x] **Task 4.4**: Add Team Members Activity
  - Content: Recent activity from team
  - Design: Compact list
  - Action: Cheer/Like colleague actions

---

### Phase 6E: Dual Dashboard - Community Screen [10 min]

- [ ] **Task 5.1**: Add Organization Challenges section
  - Content: Company-specific challenges
  - Design: Cards with company branding
  - Location: Hub tab, after Global Goals

- [ ] **Task 5.2**: Add Company Posts filter
  - Toggle: All / Company Only
  - Design: Filter pill in header
  - Content: Posts from colleagues

- [x] **Task 5.3**: Add Team Chat shortcut
  - Design: Quick access to team chat
  - Position: Header or FAB menu

---

### Phase 6F: Manager Features [15 min]

- [x] **Task 6.1**: Add Manager Dashboard (role === 'manager')
  - Content: Team overview, progress, alerts
  - Design: Stats cards + activity list
  - Access: Via profile or settings

- [x] **Task 6.2**: Create Team Challenge Creator
  - Features: Title, goal, duration, reward
  - Action: Published to team
  - Limit: Based on manager permissions

- [x] **Task 6.3**: Add Team Progress View
  - Content: Each member's progress
  - Design: List with progress bars
  - Actions: Send encouragement

- [x] **Task 6.4**: Add Performance Reports
  - Content: Weekly/monthly team summary
  - Design: Charts + key metrics
  - Export: Share with leadership

---

### Phase 6G: Admin Features [15 min]

- [x] **Task 7.1**: Add Admin Dashboard (role === 'admin')
  - Content: Full company view
  - Metrics: Total impact, engagement, Wda spend
  - Design: Executive dashboard layout

- [x] **Task 7.2**: Create Company Challenge Creator
  - Features: Company-wide challenges
  - Budget: Wda allocation for rewards
  - Visibility: All employees

- [x] **Task 7.3**: Add ESG Reporting Section
  - Content: CSRD/GRI compliance metrics
  - Design: Report-style layout
  - Export: PDF/CSV download

- [x] **Task 7.4**: Add Employee Management View
  - Content: List of employees
  - Actions: View stats, assign roles
  - Note: Mock for now, real backend later

---

### Phase 6H: Integration Enhancements [10 min]

- [ ] **Task 8.1**: DEWA Commercial Accounts
  - Design: "Your office" electricity data
  - Content: Building vs individual comparison
  - Conditional: If org has DEWA integration

- [ ] **Task 8.2**: RTA Fleet Data
  - Design: Company fleet sustainability
  - Content: Total fleet emissions
  - Conditional: If org has RTA integration

- [ ] **Task 8.3**: Organization Wda Pool
  - Concept: Company Wda rewards budget
  - Display: "Sponsored by [Company]"
  - For: Company challenges rewards

---

### Phase 6I: Testing & Verification [10 min]

- [ ] **Task 9.1**: Test organization linking
  - Link to mock company
  - Verify: Org data loads, badge shows

- [ ] **Task 9.2**: Test dual dashboard toggle
  - Switch between Personal/Org views
  - Verify: Correct content displays

- [ ] **Task 9.3**: Test manager features
  - Set role to manager
  - Verify: Manager dashboard accessible

- [ ] **Task 9.4**: Test admin features
  - Set role to admin
  - Verify: Admin features visible

---

## 🔍 Done Criteria

- [ ] OrganizationContext implemented
- [ ] Organization linking flow works
- [ ] Dual dashboard toggle on Home/Impact
- [ ] Organization challenges visible in Community
- [ ] Manager dashboard accessible
- [ ] Admin dashboard with ESG reporting
- [ ] DEWA/RTA show org data when linked
- [ ] All original individual features still work

---

## 🎨 Design Guidelines

### Organization Badge
- Size: 24px logo + company name
- Position: Header, near user info
- Style: Subtle, professional

### Dual Dashboard Toggle
- Design: Segmented control
- Labels: "Personal" / "Company"
- Animation: Slide transition

### Company Impact Cards
- Style: Corporate gradients (blue/teal)
- Branding: Company logo watermark
- Data: Large numbers, clear labels

### Admin Dashboard
- Style: More formal, report-like
- Colors: Professional blues/grays
- Charts: Clean, data-focused

---

## 📁 Files Affected

| File | Action | Backup Required |
|------|--------|-----------------|
| `src/context/OrganizationContext.tsx` | NEW CREATE | No |
| `App.tsx` | Wrap with provider | YES |
| `src/screens/Home.tsx` | Add org widgets | YES |
| `src/screens/Impact.tsx` | Add org mode | YES |
| `src/screens/Community.tsx` | Add org challenges | YES |
| `src/screens/Profile.tsx` (or Settings) | Add org linking | YES |

---

## 📊 Role Permissions Matrix

| Feature | Employee | Manager | Admin |
|---------|----------|---------|-------|
| View org dashboard | ✅ | ✅ | ✅ |
| View team activity | ✅ | ✅ | ✅ |
| Create team challenge | ❌ | ✅ | ✅ |
| Create company challenge | ❌ | ❌ | ✅ |
| View team progress | ❌ | ✅ | ✅ |
| View ESG reports | ❌ | ❌ | ✅ |
| Manage employees | ❌ | ❌ | ✅ |
| Allocate Wda budget | ❌ | Team | Company |

---

**End of Action Plan - Phase 6: Organization Experience**

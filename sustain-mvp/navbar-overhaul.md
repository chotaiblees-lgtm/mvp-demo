# Task: Navbar Overhaul & Behavioral Enhancements

## Phase 1: Planning & Design
- [ ] Research and design the "Wheel" popup component for the "More" button.
- [ ] Design the "Camera/Scan" overlay with the personal QR code and action options.
- [ ] Plan the "Minimizing" logic: 5-second timeout on non-home screens.
- [ ] Define the "EcoTarget" screen layout with a visual target board.

## Phase 2: Layout & Navbar Components
- [ ] Update `Layout.tsx`:
    - [ ] Create `FloatingNav` component with mobile-first dimensions.
    - [ ] Implement `NavItem` with the round green button style.
    - [ ] Add the large center "Camera" button.
    - [ ] Implement `isMinimized` state and the transition to the slim glass bar.
    - [ ] Add the `^` (expand) button.
- [ ] Implement the "More Wheel" popup in `Layout.tsx`.
- [ ] Implement the "Scan Portal" popup in `Layout.tsx`.

## Phase 3: Screen Updates
- [ ] Update `Target.tsx`:
    - [ ] Add a "Literal Target" SVG/Component for visual goal tracking.
- [ ] Update Navigation logic:
    - [ ] `Reward` button in Navbar should navigate to `Community` with `viewMode === 'leaderboard'`.
    - [ ] `GreenShare` button should navigate to `Community` with `viewMode === 'feed'`.

## Phase 4: Interactions & Animations
- [ ] Implement the fade-out/minimize animation using CSS or Framer Motion (if available).
- [ ] Ensure the navbar stays visible on the Home screen.
- [ ] Implement the "Auto-Minimize" timer.

## Verification
- [ ] Verify navbar persists on Home screen.
- [ ] Verify navbar minimizes on Impact/Community screens.
- [ ] Verify "More" wheel opens and navigates correctly.
- [ ] Verify "Scan Portal" shows QR and options.
- [ ] Verify "Expand" button restores navbar.

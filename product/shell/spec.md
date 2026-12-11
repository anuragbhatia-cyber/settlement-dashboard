# Application Shell Specification

## Overview
The shell wraps every signed-in page of LOTS247 Insurance Assistance. A full-height left sidebar carries the LOTS247 logo at the top, the nav, and Settings pinned to the bottom. A header to its right carries the notifications bell and the profile avatar. The nav lists only the pages the user's plan includes. Before the shell, a separate login flow handles OTP sign-in and policy matching.

## Navigation Structure
- **Home** → Home (always shown)
- **My vehicle** → Reminders & Tickets, My vehicle view: RC, insurance and PUC details with alerts (always shown)
- **Legal & RTO help** → Legal & RTO Help (shown when the plan includes bucket A or C)
- **Challans** → Challans (shown when the plan includes bucket B)
- **Reminders** → Reminders & Tickets, reminders view (shown when the plan includes bucket D)
- **My tickets** → Reminders & Tickets, tickets view (always shown)
- **Transactions** → Transactions: credits, debits and plan credits (always shown; on phones, opened from Profile)

## Header Actions
Top right of the header: a notifications bell (red dot when there are unread notifications) followed by the profile avatar with initials (name and masked mobile beside it from tablet up). Tapping the avatar opens the Profile page, which holds the account, policy and vehicle details, "View my plan", help links and Log out. There is no dropdown.

## Layout Pattern
Sidebar navigation. A full-height sidebar on the left (logo, nav items, Settings at the bottom behind a divider) stays fixed while the content scrolls; a round toggle on its right edge collapses it to an icon-only rail. The header (notifications bell and profile avatar) sits above the content area.
Onboarding (LoginFlow, separate from the shell, no nav), grouped into three phases shown by a progress bar — Verify number, Find your policy, Ready:
1. Mobile number, with a consent line (Terms, Privacy Policy, insurer data sharing).
2. 4-digit OTP shown as four boxes over one real input (paste and SMS autofill keep working), with "Change number" and a resend countdown.
3. Setting up your dashboard: a live checklist — mobile verified, finding your policy with your insurer, fetching RC details.
4. Only if needed: vehicle number entry (policy found without a vehicle) or, when no policy is linked to the mobile number, a "No policy found" step: it names the number (+91 98765 43210), asks for the policy number and has a "Continue to dashboard" button that stays disabled (grey) until at least 6 characters are entered; it goes straight to the dashboard with provisional access while the policy is verified. In the preview, signing in with 9876543210 (or any number with "Matched" off) shows this step.
5. Welcome: "You're covered" (or "You're in" while verifying) with the plan card and "Go to my dashboard". The plan card matches the Home cover card: a road-photo header under a plan-coloured overlay (Max green, Plus orange, others blue) with "Your plan", the plan name and an Active or Verifying chip, then a white row with the number plate and the make and model in semibold.

On desktop a side panel shows the product promise and the four service buckets, with a landmark-highway illustration (India Gate, Taj Mahal, Qutub Minar, Lotus Temple, a white sedan) along the bottom, its sky blended into the panel green.

## Responsive Behavior
- **Desktop:** 256px sidebar on the left (80px when collapsed), header and content on the right.
- **Tablet:** Same as desktop with a narrower 224px sidebar.
- **Mobile (designed first):** The header (logo, bell and profile, each on a round grey background) shows on Home only; every other page starts with its own title. The sidebar is replaced by the sidebar is replaced by a bottom tab bar docked to the screen edge (white, thin top border; the active tab has a green line along the top, a tinted icon and a green label) with four tabs: Home, Vehicles (opens My vehicle), Tickets and Legal (Legal & RTO help). A tab is left out when the plan excludes its page. Content gets bottom padding so the bar never covers it, and anything pinned to the bottom (the Challans pay bar, preview controls) sits above the bar. The profile button shows the avatar and a chevron. Challans is reached from Home on phones.

## Design Notes
- The sidebar is always dark (stone-900, stone-800 dividers, stone-400 items) in both light and dark mode, with the white-lettering LOTS247 logo; the active item is emerald-400 on a faint emerald tint.
- Emerald (primary) for the active nav item and primary buttons; amber (secondary) for warnings; slate for surfaces, borders and text. Poppins throughout, with tabular numerals for mobile, policy and vehicle numbers.
- Navigating to a page the plan excludes falls back to Home; the app decides which nav items to pass in.
- Login errors are announced with `role="alert"`; touch targets are at least 44px.
- Vehicle numbers must match `AA00AAA0000` (e.g. DL01AB1234); policy numbers need at least 6 characters.

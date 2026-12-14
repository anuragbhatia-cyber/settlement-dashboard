# Home Specification

## Overview
Home is the policyholder's landing page after login, built around act → attend → know. It leads with a one-tap way to reach a lawyer, then lists what needs the user's attention (expiring documents, pending challans), then shows remaining benefits, their cover (plan and vehicle) and the services in their plan.

## User Flows
- User with more than one plan taps "Switch" on the cover card, picks another plan, and Home shows that plan's vehicle, benefits and alerts
- User in trouble taps "Call a lawyer now" on Home and the phone dialler opens the 24x7 assistance number
- User sees an expiring PUC or insurance in "Needs your attention" and taps it to open Reminders
- User sees pending challans with their total amount and fee-waiver count, and taps Check and pay to open Challans
- User taps a benefit stat (On-site lawyer visits, Convenience fee waiver challans) to open its page
- User taps a service card (Legal assistance, Traffic challans, Documents and RTO, PUC and insurance) to open that service
- User with provisional access sees a "Policy under verification" banner and can still use every benefit

## UI Requirements
- "Quick actions" heading, then quick links at the top of the main column (below the cover card on phones): white cards with an illustration and label, sized to the card's own width so long words like "Compliance" never overflow (44px art and 14px label in narrow cards, 56px and 16px in wide ones; art stacks above the label in very narrow cards) — "Legal Support", "Check challans", "RTO Support", "Compliance Reminder" (labels wrap to two lines when needed) — each opening its service; two by two on phones, one row of four from sm; services outside the plan are left out
- Emergency card (bucket A only): "Stopped, detained or in an accident?", a primary "Call a lawyer now" button using a `tel:` link to the plan's assistance number
- "Needs your attention" list, most urgent first: PUC or insurance expiring within 30 days (amber) or expired (red); pending challans with count and total amount (₹, Indian grouping) and how many fee-waiver payments remain; an "all set" empty state when nothing is due
- "Needs your attention" heading sits above its card (like Quick actions and Your benefits; all three Home section headings are 24px semibold) and the card shows at most three rows (expiries, pending challans, then open tickets with "View tickets" → My tickets); the header has a "View all" link (no count badge); rows are text only (title, detail and action), with no icons that opens the Alerts tab on My vehicle. The attention and benefit cards are flat (thin border, no shadow)
- "Your benefits" stats shown as what is left: On-site lawyer visits (x of 2 left, bucket A), Convenience fee waiver challans (x of 2 left, bucket B), side by side; each with a meter where there is a limit and clickable to its page
- "Your cover" card, compact: a short emerald header with "Your cover", the plan name (insurer-branded when matched) and the status chip ("Active · Valid till 14 Sep 2027" (the policy end date)); one row with a small Indian number plate, the make and model (beside the plate on phones and tablets; below it on desktop, so the full name fits); the make and model is semibold, with no status line under it (expiries show in the details and in Needs your attention). On phones and tablets the rest is collapsed behind a chevron toggle (`aria-expanded`): insurance and PUC dates (amber within 30 days, red when expired), registration date, policy valid till, policy number, and two buttons — "Plan details" and "Download policy" (disabled while the policy is being verified) — side by side on phones and tablets, one below the other on desktop. On desktop the details are always shown
- Cover header: a road-and-car photo under a plan-coloured overlay (Roadcare Max green, Roadcare Plus orange, Roadcare blue); the label, status dot and Switch button text follow the same colour
- No plan yet: when no plan is linked to the mobile number (in the preview, signing in with 9876543210), the cover header drops the plan name, status line and Switch; it reads "Your cover", "Add your plan" and "Link a plan to see your cover", with a white "Add plan" button on the right. An "Add my plan" dialog (bottom sheet on phones, dialog from md up) also opens on arrival and from that button: "We couldn't find your plan" explains that no plan is linked to the mobile number and why (insurer has a different number on record, or a recent policy hasn't reached us yet), with "Add my plan" and "Not now"; then, in the same dialog with a two-step progress bar and Back, the vehicle number (validated like DL01AB1234), then the insurance provider picked from a list ("Find my plan" stays disabled until one is chosen); it ends on a confirmation showing the plate and that the user will get an SMS once the plan is linked
- Multiple plans: a user can hold several Roadcare plans, each covering one vehicle. With more than one, the cover header reads "Your cover · N plans", shows the status under the plan name and offers a white "Switch" button. It opens a "Switch plan" sheet (bottom sheet on phones, dialog from md up) listing each plan with its status chip, number plate and make and model, the current one ticked. Picking one swaps everything on Home together: plan name, vehicle and expiry hint, cover details, benefits (on-site visits and fee-waiver challans left), attention items and which quick actions show
- Amber "Policy under verification" banner at the top for provisional users only; the rest of Home works as normal
- Content for buckets not in the plan is hidden, not disabled
- Dates shown in Indian format (e.g. 14 Mar 2027)
- Responsive: on desktop the left two-thirds holds quick links, emergency, attention and benefits, while the cover card on the right stays pinned below the header as the left column scrolls; on phones everything stacks: the cover card first, then quick links (2 × 2), the emergency card, attention and benefits (two side by side)

- Loading: while data loads (`isLoading`), each screen shows a grey pulsing skeleton in the shape of its real layout — same cards, rows and columns at every screen size — instead of a spinner; the pulse stops for users who prefer reduced motion

## Configuration
- shell: true

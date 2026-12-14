# My Plan Specification

## Overview
My Plan explains everything the policyholder's assistance plan includes. It shows the plan and policy term with time remaining, each included service with its limits and how much has been used, what the plan does not cover, and the policy and vehicle on record. It is opened from "My plan" in the user menu and from "View plan details" on Home.

## User Flows
- User opens My plan from "View my plan" on the Profile page or from "View plan details" on Home
- User taps their avatar in the header to open Profile: identity (initials, name, mobile, policy verification chip), a "Your plans" heading with one card per plan below it, each styled like the Home cover header (road photo under the plan-coloured overlay, vehicle number label, plan name, Active · Valid till status, and a white "View my plan" pill that opens My plan for that vehicle), stacked one below the other in the left column on desktop with Account and Help stacked on the right, Account (name, mobile, Transactions), Help (call 24x7 assistance, Terms, Privacy) and a Log out button
- User sees the plan name, insurer, status and how many days of cover remain
- User reviews each included service, its entitlements and remaining limits (on-site visits, fee-waiver challans)
- User taps a service's action to go to that service (Legal & RTO help, Challans, Reminders)
- User checks what is not covered and where to go for it
- User downloads the policy document
- User calls the 24x7 assistance number from the help card

## UI Requirements
- Plan hero: plan name, insurer, "Active · Valid till 14 Sep 2027" (the policy end date) chip, policy term from and to dates with a progress bar and days left; styled like the Home cover card — the road-and-car photo under a plan-coloured overlay (Roadcare Max green, Plus orange, Basic blue), with the small labels, status dot, progress bar and Switch text in that colour; flat, no shadow
- Multiple plans: when the user holds more than one, the hero has a white "Switch" button (top right) and a chip with the vehicle it covers. "Switch" opens the same "Switch plan" sheet as Home (plan, status, plate, make and model; current one ticked). Picking one swaps the hero, the service cards and their usage, policy and vehicle details, and plan terms (price, term options, waiting periods)
- One card per included bucket with its illustration (gavel, traffic light, document with car, shield with car) and the service link at the top, then the bucket name and its entitlements (no descriptions); meters use the bucket colour (A teal, B green, C amber, D violet); each entitlement shows a value ("Unlimited", "Included", "On") or remaining usage with a meter ("1 of 2 left"); a link to the service
- Buckets not in the plan are listed in a muted "Not in your plan" group
- Entitlements follow the Roadcare Max plan: Legal (on-call support unlimited; on-the-spot lawyer consultation 2 a year; FIR filing service 1 a year, fixed scope), Traffic challans (view unlimited; real-time alerts; resolve online challans 6 a year; resolve court / Lok Adalat challans 2 a year), Documents and RTO (priority RTO assistance; doorstep paperwork), PUC and insurance (renewal notifications)
- "Plan terms" card in the side column: price (₹2,498 a year, per vehicle, incl. GST), term options (1 year or 3 years at ₹4,980), waiting periods (helpline and challans from day one; on-the-spot visits after 7 days; FIR filing after 30 days) and a note that included services reset each plan year and don't carry forward
- "Not covered" list with where to go instead (challan amounts and government fees; on-the-spot legal work beyond the FIR service, at member rates; policy purchase, renewal or claims)
- Policy and vehicle details: policy number, insurer, policy holder mobile, verification status, vehicle number, make and model
- Help card with the 24x7 number (tel: link) and a "Download policy" button (disabled while the policy is being verified)
- Responsive: two columns on desktop (services left, details and help right); stacked on phones

- Loading: while data loads (`isLoading`), each screen shows a grey pulsing skeleton in the shape of its real layout — same cards, rows and columns at every screen size — instead of a spinner; the pulse stops for users who prefer reduced motion

## Configuration
- shell: true

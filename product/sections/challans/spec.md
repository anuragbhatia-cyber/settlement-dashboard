# Challans Specification

## Overview
Challans shows every traffic challan found against the policyholder's vehicle, split into Pending, In progress and Closed. Users select online pending challans, see a live payment summary with the convenience fee waived for their remaining fee-waiver challans, review the total and pay. Online and court challans can both be selected and paid.

## User Flows
- User opens Challans and sees the vehicle number, when challans were last synced and a Refresh button; tapping Refresh re-checks for challans
- User switches between Pending, In progress and Closed, each showing its live count
- All pending challans (online and court) are selected when the page opens; the user unticks any they do not want to pay
- User selects one or more pending challans (or "Select all") and the payment summary updates as they go
- User taps "Pay and submit", reviews the itemised total (a bottom sheet on phones; its own "Review and pay" page from tablet up, with a back arrow to the list), and taps "Pay ₹X"
- After payment the user sees a success screen with the ticket ID; the paid challans move to Submitted with status In progress and the fee-waiver count goes down
- User opens Paid and sees which challans were "Resolved by Lawyered"
- User opens a tab with no challans and sees an empty state

## UI Requirements
- Header: vehicle number, "Last synced" time and a Refresh button with a loading state
- Status menu: Pending, In progress, Closed, each with a count badge; on phones and tablets a segmented tab bar — three equal pills inside one white rounded track, the active one solid green, count beside each label; a sticky vertical menu on the left with the challan cards on the right from laptop width up, and horizontal tabs above the cards on tablets and phones
- Challan card: a small "Online challan" (sky) or "Court challan" (amber) corner tab; the "#" challan number in small grey text with a copy button and the checkbox on the top row; the amount (₹, Indian grouping, semibold 20px); the offence as the card title; date · location on one truncated line; compact vertical spacing; a divider, then a status chip on the left (amber "Pending 11 days", sky "In progress", emerald "Paid", teal "Resolved by Lawyered") and an emerald "Details" link on the right
- Pending challans (online and court) can be selected by tapping the card or its checkbox; selected cards get an emerald outline
- Type chips above the list on every status tab — All, Online challans, Court challans — each with its count, styled like My tickets (active chip solid green); on Pending, "Select all" / "Clear selection" sits on the right and applies to the challans the chips are showing. A chip with nothing in it shows "No online challans here." (or court) with a hint to pick All
- Challan cards in a two-column grid from tablet width up (one column on phones); cards in a row match heights so footers line up
- Payment summary: challan amount (n), convenience fee (₹200 per challan), waived under plan (fee for the remaining fee-waiver challans, shown as a negative line), total to pay; fee marked as tentative and before GST; "Pay and submit" button
- Payment summary is a floating bar pinned to the bottom of the content area on every screen size, spanning the full width of the challan list (edge to edge with the cards), held 42px above the bottom of the window from tablet up (above the tab bar on phones), with roomier padding and a larger total and button from sm: selection count, fee-waiver challans left, total and fee waived, and "Pay and submit"; it does not expand (the full breakdown is in the review sheet); the challan list uses the full width
- Review before payment — on phones a bottom sheet over the list; from tablet up a "Review and pay" page inside the shell (sidebar and header stay) that replaces the list, with a back arrow beside the title, the challans on the left, three fifths of the width (Online challans in one white card and Court challans in another, each card holding its numbered challans on a light grey fill and its total) and the coupon card and a "Payment summary" card with the Pay button on the right, two fifths of the width (kept in view while scrolling on desktop, below the challans on tablet): challans grouped as "Online challans N" (blue heading) then "Court challans N" (rose heading); each challan a numbered card with the challan number in monospace, amount on the right, the offence below and a clock chip with how long it has been pending; each group ends with its total. Then "Payment summary": a bordered box listing each type (count and amount) with its convenience fee line (count × fee) and a Subtotal; a green "Waived under your plan" row with the waiver; "Grand total"; the GST note; and a "Pay ₹X" button
- Coupons, above the payment summary on both the phone sheet and the web review page: when one is applied, a green panel with the coupon name, "CODE applied · saved ₹X" and "Remove", then each saving inside it — "Pledge reward" (amber icon, −₹500) and a LOTS247 savings strip (logo, road photo, ₹500 struck through to −₹250, "View benefits" expanding a short list); with none applied, a dashed panel suggesting the biggest usable saving with "Apply". "View all N offers" at the bottom opens a sheet (dialog from tablet up) with a code box and every offer, each with Apply, "Applied", or "Add ₹X more in challans" when below its minimum. The saving shows as a green "Coupon CODE" line in the payment summary and comes off the grand total
- Success screen: ticket ID, challans submitted, amount paid, "View in My tickets" and "Back to challans"
- Submitted challans show an "In progress" status; Paid challans show "Paid" and, where applicable, a "Resolved by Lawyered" chip
- Empty state per tab: "No challans here yet."
- Touch targets at least 44px; responsive from 360px phones to desktop

- Loading: while data loads (`isLoading`), each screen shows a grey pulsing skeleton in the shape of its real layout — same cards, rows and columns at every screen size — instead of a spinner; the pulse stops for users who prefer reduced motion

## Configuration
- shell: true

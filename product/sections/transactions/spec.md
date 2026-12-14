# Transactions Specification

## Overview
Transactions is the user's ledger. It lists every credit and debit on their account, newest first. Money entries are challan payments, refunds and cashback. Plan-credit entries are the benefits the plan adds (fee-waiver challans, on-site lawyer visits) and each time one is used. The user can see what they paid, what came back to them, what their plan covered and how many plan credits are left.

## User Flows
- User opens Transactions from the sidebar (on phones, from Profile) and sees a summary, their plan credits and every transaction grouped by month
- User filters with the All, Credits and Debits chips, narrows by type (Payments, Refunds and cashback, Plan credits) and searches by transaction ID, title, challan number or ticket ID
- User taps a transaction to see its detail: amount, status, breakdown, payment method, linked ticket and challans, and a related transaction (a failed payment and its refund point to each other)
- User downloads a receipt for a successful payment, or a statement of all transactions
- User opens the linked ticket from a transaction
- User with no transactions, or none matching a filter, sees an empty state

## UI Requirements
- Header: "Transactions" title and a "Download statement" button (icon-only on phones)
- Summary: three tiles. "Paid": total of successful payments. "Credited to you": successful refunds and cashback, with "₹X on the way" when a refund is pending. "Saved with your plan": the worth of plan credits used. From desktop up they sit in a row; on phones they scroll sideways
- Plan credits card: one row per limited benefit (fee-waiver challans, on-site lawyer visits) with "X of Y left", a green meter and the policy year
- Filters: a search box and a type select, then chips All, Credits and Debits with counts. The active chip is solid green (as on My tickets)
- List: grouped under month headings. Each row has the title, a detail line (date, time and method or ticket), and on the right the amount: "+₹250" in green for credits, "−₹1,500" in slate for debits. A plan credit shows "+6 fee-waiver challans" or "−1 on-site visit" with "Worth ₹X" below. A Pending (amber) or Failed (red) chip shows when not successful; a failed amount is struck through
- Transaction page, shown on click in place of the list: a header card with a back arrow, the icon, title, large amount, status chip and date. Below, a "Breakdown" card (fine, convenience fee, waived fee, coupon savings, total paid) for payments, and a "Details" card (transaction ID, type, method, vehicle, challan numbers, ticket with "View ticket", related transaction with "View"). A note in amber or red explains pending and failed transactions. "Download receipt" for successful payments. Two columns on desktop, stacked on phones
- Empty states: "No transactions yet" with a hint, and "No transactions match" with "Clear search and filters"
- Loading: a grey pulsing skeleton in the shape of the summary, credits card and list
- Touch targets at least 44px; responsive from 360px phones to desktop

## Configuration
- shell: true

# Legal & RTO Help Specification

## Overview
Legal & RTO Help is where policyholders get a lawyer or document guidance. A Legal tab lets them call a lawyer 24x7, or request a call-back for a specific case type. An RTO tab works the same way as the call-back: pick a service, then fill in a short form for an expert to call. Every request creates a ticket and confirms it in place.

## User Flows
- User opens the Legal tab, taps "Call a lawyer now" and the phone dialler opens the 24x7 assistance number
- User picks one case type (Theft, Detention, Bail, Accident, FIR, Superdari, Vehicle impound, E-way bill, Others) ; a "Continue" button appears once one is picked (pinned above the tab bar on phones) and opens the incident form (bottom sheet on phones, dialog from tablet up), prefilled with the vehicle number, the chosen case type and the user's mobile as reporter phone. Fields: vehicle number, case type, incident state and city (city list depends on state), authority involved, road name, PIN code, incident area, reporter name and phone, case detail. State, city, reporter name and a 10-digit phone are required; PIN must be 6 digits if given. "Request a call back" submits and raises the ticket
- After a call-back request, the user sees an inline confirmation with the ticket ID and expected call time, and can tap "View in My tickets"
- User opens the RTO tab, picks one service tile; a "Continue" button appears once one is picked (pinned above the tab bar on phones) and opens the RTO form (bottom sheet on phones, dialog from tablet up), prefilled with the vehicle number, the chosen service and the user's mobile. Fields: vehicle number, service type, state and city, name, phone, optional note. State, city, name and a 10-digit phone are required. "Request RTO help" submits; an inline confirmation with the ticket ID replaces the card
- User arriving from Home's "Get RTO help" lands on the RTO tab; from "Get legal help" or "Request a call back", on the Legal tab

## UI Requirements
- Tabs at the top: Legal and RTO; a tab is hidden when its bucket (A for Legal, C for RTO) is not in the plan, and the tab bar is hidden if only one remains
- Legal tab, call-back card (no intro line; "What happened?" is the card heading above the case types): case types as a single-select grid of tiles, each a row with the icon on its own coloured square on the left and the label on the right (Theft red, Detention orange, Bail indigo, Accident rose, FIR sky, Superdari amber, Vehicle impound violet, E-way bill teal, Others slate) (toggle buttons exposing `aria-pressed`); tapping one selects it and reveals Continue
- Legal tab, "How it works" card beside the call-back card (below it on phones), matching the RTO tab: phone icon, "Legal help on the phone. No documents to upload." and three numbered steps — tell us what happened and where; a lawyer for that kind of case calls you back; they guide you step by step until it is sorted
- Case-type and RTO service tiles each show a round selector on the right at all times: an empty grey ring when not picked, a filled green tick when picked, so the label and description never move
- Inline success state after any request: ticket ID, what happens next, and a "View in My tickets" link
- RTO tab, mirroring the Legal tab: a card headed "What do you need?" (no intro line) with services as a single-select grid of tiles styled like the Legal case types — coloured icon square on the left, name on the right (RC renewal, RC retrieval, Licence retrieval, Licence renewal, Fitness retrieval, Fitness renewal, Ownership transfer, Number updating, PUC renewal, Insurance renewal, Others) and Continue revealed after a pick; beside it a "How it works" card with three numbered steps
- The "How it works" card states that guidance is given by phone and no documents are uploaded
- Touch targets at least 44px; responsive from 360px phones to desktop

- Loading: while data loads (`isLoading`), each screen shows a grey pulsing skeleton in the shape of its real layout — same cards, rows and columns at every screen size — instead of a spinner; the pulse stops for users who prefer reduced motion

## Configuration
- shell: true

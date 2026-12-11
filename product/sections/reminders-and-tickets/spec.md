# Reminders & Tickets Specification

## Overview
Reminders & Tickets covers four screens. My vehicle is the vehicle's home: its RC, insurance and PUC at a glance, with alerts. Reminders shows when the vehicle's PUC certificate and insurance expire and lets the user control how they are reminded. My tickets lists every request the user has raised, in the portal or by phone, with its status and a timeline of what has happened. Notifications, opened from the bell in the header, collects updates on tickets, challans, reminders and the plan.

## User Flows
- User opens Reminders and sees PUCC and insurance expiry dates, with a warning when one expires within 30 days or has expired
- User turns a reminder on or off; when off, the row explains they will not be reminded
- User chooses SMS, WhatsApp or both for a reminder, and how far ahead to be reminded
- User sees when they will be reminded and the date of the next reminder
- User opens My tickets and sees every ticket newest first, including ones raised by phone
- User searches by ID, request or details, filters by status and sorts by newest, oldest or last updated
- User taps a ticket to see its detail: what was requested, a timeline of status changes and agent notes.
- User with no tickets, or none matching a filter, sees an empty state
- User taps the bell to open Notifications, filters by All or Unread, taps one to mark it read and open the page it is about, or marks all as read

## UI Requirements
- My vehicle (the phone Vehicles tab): a green hero with "My vehicle", the make and model on one line between thin rules (make lighter), a large HSRP-style number plate in the centre with left and right arrows either side to switch between the user's vehicles (dimmed at the first and last), and dots showing which vehicle is shown (tappable); arrows and dots are hidden with a single vehicle; four round tabs on the hero (spread evenly on phones and tablets; grouped on the left from desktop up) — Alerts (bell), RC details (RTO document art), Insurance and PUC (shield art, as on Home) — the active one ringed in white with an underline; the others shown at full strength
- Alerts tab: one list with Insurance (status chip, expiry date, View → Insurance tab), Challans (red "N pending" chip and amount, Pay now → Challans; "None pending" when clear), PUC certificate (status chip, expiry date, Reminders → Reminders) and RC (status chip, valid-till date, View → RC tab). Status chips: Active green, Expiring soon amber (30 days or less), Expired red
- RC details, Insurance and PUC tabs: label–value lists (owner, registration and validity dates, RTO, class, fuel, masked chassis and engine numbers; insurer, policy number, validity; certificate number, validity, and a "Manage PUC reminders" link)
- Reminders: one card per reminder (PUCC, Insurance) with the document name, expiry date, days left, a "Reminder on" or "Reminder off" chip and an on/off switch
- Expiry within 30 days shown in amber, expired in red, otherwise neutral
- Channel choice per reminder: a "Send by" dropdown — SMS and WhatsApp, WhatsApp only, SMS only (so at least one is always on)
- Timing per reminder: a "When" dropdown — 30, 7 and 1 days before; 7 and 1 days before; 1 day before — with "Next reminder <date>" below it; the "Remind me" line repeats the choice
- My tickets: a search box with status and sort selects, then category chips — All, Legal (call-backs, on-site and phone requests), Challans, RTO — each with its count; the active chip is solid green
- Ticket table from tablet up (Ticket ID with raised date, Request title with one-line detail, Type with a phone icon for phone-raised tickets, Status chip — Open amber, In progress sky, Closed slate — Last update, chevron); each row opens the ticket page. On phones the rows become cards
- Ticket page, shown on click in place of the list: a header card (back arrow, ticket ID, status chip, request type and raised date, last update on the right); below, a "Ticket details" card with the title and icon rows for request type, vehicle, raised on, raised via and what was requested, and beside it on desktop (below on phones) a "Timeline" card with a count and status changes and notes, newest first
- Empty states: "No tickets yet" with a hint to get help, and "No tickets match" with "Clear search and filters" when filters return nothing
- Notifications: title with the unread count ("You're all caught up" at zero), "Mark all as read" ("Read all" on phones), and a back arrow on phones only; two filter chips, All and Unread, with counts styled like My tickets; notifications grouped under Today, Yesterday and Earlier, each with a coloured icon tile by type (tickets sky, challans red, reminders amber, plan green), bold title, message, time (date and time when older than today), an optional green action (View ticket, Pay now, View reminders, View plan) and a red dot while unread; unread rows have a faint green tint. On desktop the list takes two thirds of the width with a "PUC and insurance alerts" card beside it linking to Reminders; on phones that card sits below the list. Empty state: "No unread notifications" or "Nothing here yet" with "Show all notifications"
- Touch targets at least 44px; responsive from 360px phones to desktop

- Loading: while data loads (`isLoading`), each screen shows a grey pulsing skeleton in the shape of its real layout — same cards, rows and columns at every screen size — instead of a spinner; the pulse stops for users who prefer reduced motion

## Configuration
- shell: true

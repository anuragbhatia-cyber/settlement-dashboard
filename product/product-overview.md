# LOTS247 Insurance Assistance

## Description
No driver should face the law alone. LOTS247 Insurance Assistance is a co-branded web dashboard where motor-insurance policyholders can see and use the legal, challan, RTO and reminder benefits that come with their policy. After an OTP login, it matches the user to their insurer policy and vehicle, then turns each benefit into a one-tap action that creates a ticket they can track.

## Problems & Solutions

### Problem 1: Policyholders don't know what they're entitled to
After login, the dashboard shows the plan, the vehicle and remaining entitlements (on-site visits, fee-waiver challans), limited to the services the plan includes.

### Problem 2: Benefits are hard to use and only reachable by phone
Each benefit is one tap away: call a lawyer now, request a call-back by case type, ask for RTO guidance, or pay challans. Every request becomes a ticket.

### Problem 3: Pending challans pile up
The dashboard finds online and court challans and lists them by status. Online challans can be paid in the portal, with the convenience fee waived for the plan's fee-waiver allowance.

### Problem 4: PUC and insurance expire without warning
Expiry dates come from the vehicle's RC data, and the user gets reminders before each one.

### Problem 5: Insurers can't show the add-on is used, and usage isn't tracked
Entitlement use is counted per policy so limits are enforced and can be reported. The insurer's name and logo appear in the header, and plans are set up in config.

## Key Features
- OTP login that matches the user to their insurer policy, with a provisional path if no policy is found
- Home view with plan card, usage tiles, one service card per included bucket, and a vehicle card
- Legal help: call a lawyer now, call-back by case type, on-site lawyer requests
- RTO guidance requests (RC, licence, fitness, ownership transfer, number update)
- Challans: Pending, Submitted and Paid tabs, selecting several challans, a payment summary with waived fees, and pay-and-submit
- PUC and insurance expiry reminders
- My tickets: every request, including ones raised by phone, with its status
- Service buckets A–D configured per insurer plan

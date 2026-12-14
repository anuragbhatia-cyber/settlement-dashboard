# Data Model

## Entities

### Insurer
A partner insurance company that bundles LOTS247 assistance into its motor policies. It supplies the policy feed and the name and logo used to co-brand the dashboard.

### Plan
An insurer's assistance plan. It sets which service buckets are included (A Legal assistance, B Traffic challans, C Documents and RTO, D PUC and insurance reminders) and their limits, such as on-site lawyer visits, fee-waiver challans, the convenience fee and the 24x7 assistance number.

### User
A policyholder who signs in with their mobile number and an OTP. Their match state shows whether they were found in the insurer feed, added their vehicle themselves, or have provisional access while their policy is verified.

### Policy
The motor-insurance policy that entitles a user to a plan, with its policy number, validity period and verification state.

### Vehicle
The vehicle the policy covers. Its registration details, insurance expiry and PUC expiry are fetched from RC data.

### Challan
A traffic fine found against the vehicle. It is either Online (payable in the portal) or Court (sent to legal help). It moves from Pending to Submitted to Paid and may be marked as resolved by LOTS247.

### EntitlementUsage
A count of how much of a limited benefit (on-site lawyer visits or fee-waiver challans) a policy has used in the current period. It is used to enforce limits and report to the insurer.

### Ticket
A trackable service request: a call-back, RTO guidance, challan resolution, on-site lawyer visit or a request raised by phone. It moves from Open to In progress to Closed.

### Reminder
An expiry alert for the vehicle's PUCC or insurance. It has an expiry date and can be turned on or off.

### Transaction
One credit or debit on the user's account. Money transactions are challan payments (debits), refunds and cashback (credits). Plan-credit transactions record benefits added when a plan starts (credits) and each one used, such as a fee-waiver challan or an on-site visit (debits). Each is Successful, Pending or Failed.

## Relationships

- Insurer has many Plans
- Insurer has many Policies
- Plan has many Policies
- User has one active Policy
- Policy belongs to a User, an Insurer and a Plan
- Policy covers one Vehicle
- Policy has many EntitlementUsage records
- Vehicle has many Challans
- Vehicle has many Reminders (one each for PUCC and insurance)
- User has many Tickets
- Ticket may reference the Challans it covers (challan resolution tickets)
- User has many Transactions
- A challan payment Transaction covers one or more Challans and belongs to a Ticket
- A plan-credit Transaction changes an EntitlementUsage count
- A refund Transaction points to the failed payment it returns

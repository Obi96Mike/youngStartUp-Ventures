# Venture Summit West 2027 startup offer snapshot

Checked **7 December 2026** against the current official registration application and its source-linked public data. This is a dated editorial snapshot, not a completed checkout test or a promise that prices remain available.

## Sources

- [Official startup registration route](https://youngstartup.com/events/vsw27/registration/startups)
- [Official registration overview](https://youngstartup.com/events/vsw27/registration)
- [Current public registration data bundle](https://youngstartup.com/events/vsw27/assets/index-DOfdqOWm.js), linked by the live startup-registration HTML on the verification date
- [VSW27 event overview](https://youngstartup.com/events/vsw27/), which also identifies Gold and Platinum as the options with matchmaking-app access

The direct HTTP response for the registration route is an application shell. Its referenced bundle supplies the startup ticket records and current discount schedule. The web search result for the registration overview corroborates the displayed prices, but its plain-text extraction incorrectly exposes a hidden quantity label for all three cards. The public rendering condition and ticket data resolve that quantity ambiguity below.

The inspected bundle’s SHA-256 fingerprint is `16d7690ba0cf7fc52fc0e4aa10c56ee80fa8c52c5ddac2d9cb712da3bfcc51c9`. This records the exact source revision; it does not freeze the offer or certify the receiving checkout.

## Names, prices and quantities

The startup ticket category is `startups`, category ID `1`.

| Published offer name | Ticket ID | Current displayed ticket/package price | Published full price | Quantity evidence |
|---|---:|---:|---:|---|
| Silver | 290 | $397 | $797 | Selector unit is one ticket: `increment_by: 1`. No visible three-ticket inclusion is published for this offer. |
| Gold | 280 | $497 | $897 | Selector unit is one ticket: `increment_by: 1`. No visible three-ticket inclusion is published for this offer. |
| Platinum Package | 282 | $1,297 | $1,697 | Explicitly includes three attendees; selector increment is three. |

The current savings stage subtracts **$400** from each listed base price. Prices above are ticket/package prices **before additional fees**. They are not verified final payable totals.

**Currency precision:** the public interface and source display the dollar symbol `$`. The inspected bundle does not publish an ISO currency code such as `USD`. US dollars are a plausible interpretation given the event location, but that interpretation is not promoted to a verified fact here. Confirm the currency with the commercial owner or the final payment provider before adding `priceCurrency: "USD"` to offer schema or publishing an explicit ISO label.

### The quantity extraction trap

The shared card markup contains an “Includes 3 Tickets” element for each offer, but makes it visible only when the name contains “platinum.” Plain-text crawlers can include that hidden element in the Silver and Gold sections. Do not use the crawler’s repeated label as proof that those passes contain three tickets. The Platinum description independently specifies three attendees.

## Published access differences

The following is a paraphrase of the benefit records, not a new entitlement promise. Availability and the purchased registration terms remain authoritative.

| Benefit area | Silver | Gold | Platinum Package |
|---|---|---|---|
| Workshops, company pitches and panel sessions | Listed | Listed | Listed |
| Scheduled networking breaks | Listed | Listed | Listed |
| Hotel-rate offers, while available | Listed | Listed | Listed |
| Event app and digital guide | Not in the included-benefit list | Listed | Listed |
| Matchmaking service | Not in the included-benefit list | Listed | Listed |
| Opening reception | Not in the included-benefit list | Listed | Listed |
| Email assistance | Not in the included-benefit list | Listed | Listed |
| Earlier networking access | Not in the included-benefit list | Not in the included-benefit list | Listed as seven days before Gold holders |
| Main-stage VIP seating | Not in the included-benefit list | Not in the included-benefit list | Listed |
| Priority email assistance | Not in the included-benefit list | Not in the included-benefit list | Listed |

“Not in the included-benefit list” does not establish that a separately purchased upgrade is impossible. The source records also reference add-on IDs; their live terms were not requested or verified in this snapshot. Matchmaking access does not guarantee that another participant will accept a request, attend a meeting or invest.

## Published savings schedule

| Stage | Discount in the current public data | Date displayed by the registration application | Encoded cutoff |
|---|---:|---|---|
| Super Early Bird | $400 | March 25, 2027 | `2027-03-26T00:00:00-04:00` |
| Early Bird | $300 | April 15, 2027 | `2027-04-16T00:00:00-04:00` |
| Final Savings | $200 | May 6, 2027 | `2027-05-07T00:00:00-04:00` |

The encoded offsets are **UTC−04:00**, despite the event taking place in California. They must not be silently relabeled as Pacific Time. The application also contains logic that can extend an elapsed Super Early Bird cutoff by seven days; a snapshot of the original schedule therefore does not establish immutable expiration behavior. Confirm the actual sales cutoff and timezone with the commercial owner before installing a countdown or automatic offer expiry in the rebuild.

No finite seat inventory, sold-out state, guaranteed remaining availability or promotion-code eligibility was independently verified. The published schedule is evidence of advertised pricing, not a completed order.

## Fees and unverified checkout details

The embedded startup records include fee fields of `37.66` for Silver, `41.41` for Gold and `71.41` for Platinum. The registration application also requests recalculated totals from a separate endpoint as the cart changes. This review did not add a ticket to a cart, submit personal details, call the pricing endpoint or complete a payment. Accordingly, the raw fee fields are recorded only for traceability; they must not be used to promise final totals, fee treatment after discount, taxes, per-person fee allocation or refund conditions.

Before enabling a published priced comparison, verify the chosen offer in the receiving registration flow, including quantity, currency, fees, tax treatment, refund/transfer terms, expiry timezone and the startup eligibility rules. Keep a clear handoff to official registration. A registration-link click is not a ticket purchase.

## Recommended use in the rebuild

It is supported to describe the three named startup options and the differences above with a dated verification note and a current-registration link. If prices are shown, display the verification date and that additional fees may apply. Keep the explicit three-attendee statement on Platinum only. Do not add price schema, a scarcity message, a timed offer or an all-inclusive total until the missing commercial details are confirmed.

This snapshot is independent of payment implementation. It does not certify checkout, ticket delivery, CRM reconciliation or event admission.

# Deep+ Spa Loyalty Programme Expansion

## Executive Summary

Deep+ Spa (Claymore Connect, Orchard Road) offers premium Korean-style facials (Su, Jin, Bit, Chung,
Yun) and body treatments (On, Seon) using high-end Sothys/Davines products. We propose an
expanded membership programme with multiple tiers, points-for-spend, and rich rewards, drawing
inspiration from regional schemes. For context, Marina Bay Sands’ Lifestyle programme uses 12-month
spend thresholds of S$5k, S$50k, S$500k for successive tiers ; Sentosa’s Islander has tiers at 0, 400
and 5,000 points (earning 1pt per S$1, $20 min spend). Deep+ will adopt similar tier advancement
(scaled to spa spend), detailed point-earning/redemption rules, birthday/referral perks, gamified
challenges, and clear policies. This document provides a full blueprint (tiers, rules, flows, KPIs, legal
checklist, CSV matrix) for implementation.

## Assumptions

```
Currency and Values: Specific SGD values for thresholds and discounts are unspecified
(examples given where needed).
Membership Distribution: % of members per tier is unspecified.
Staff/Resources: Available headcount and budget are unspecified.
Spend-to-Points: We assume 1 point = S$1 (to mirror peers), with a minimum S$20 spend per
transaction to earn points (like Sentosa).
Membership Duration: Tier status resets annually based on 12-month rolling spend (similar to
MBS).
```
## Tier Structure

```
Tier Name
(Deep+ Theme)
```
```
Points
Threshold
```
```
Equivalent
Spend (S$)
```
```
Key Benefits (per visit) %
Members*
```
```
Pearl (Entry) 0 0
```
```
5% off services; basic
booking priority; welcome
gift
```
```
unspecified
```
```
Jade 1,000 1,000 10% off; priority booking;
free mini-add-on (e.g. mask)
```
```
unspecified
```
```
Ruby 5,000 5,
```
```
15% off; free add-on (eye/
neck); event invites unspecified
```
```
Diamond 15,000 15,
```
```
20% off; deluxe free add-on
(massage); VIP lounge pass
```
```
unspecified
```
_% of members in each tier is unspecified_ * (to be tracked post-launch). Benefit examples are aligned to
Deep+ services/products. Priority booking means earlier scheduling and preferred slots. Exclusive event
invites (e.g. product launches) are for higher tiers.

```
1 2
```
### 3 4 • • • • 5 • 3


## Earn Points & Redemption

```
Earning Rules: Members earn 1 point per S$ spent on any Deep+ service or product. Following
Sentosa’s model, no points on transactions under S$20 per receipt. High-tier members get
bonus multipliers (e.g. 2× points on birthday; see below). Promotional campaigns may double
points on select services.
Advancement: Tier upgrade is based on rolling 12-month points. (Mirrors MBS’s annual spend
model .) If points fall below the threshold (due to expiry or lower spend), downgrade at year-
end. No downgrades mid-year.
Redemption: Points are redeemable for rewards. Example catalogue: 500 pts = SGD 50 off any
service; 1,000 pts = free add-on; 5,000 pts = free facial. (Actual values unspecified .) Points can be
stacked (e.g. combine points + tier discount on one booking). Multiple redemptions allowed if
points suffice. Partial redemptions not allowed (minimum redemption unit).
Expiry & Stacking: Points expire 2 years after earning. Membership tier expires one year from
when achieved unless renewed by new points. Inactive members who drop below Pearl lose tier
benefits. Only one membership discount/voucher may apply per service.
Exclusions: No points on cancellations/no-shows, gift card purchases, or partner promotions.
Deep+ packages purchased with prepaid vouchers do not earn additional points. Points/
vouchers cannot be transferred or refunded for cash. Detailed terms will prevent abuse (see
SOP).
```
## Birthday & Special Rewards

```
Birthday Bonus: During the birth month, members earn double points on all bookings (no min
spend). They also receive a complimentary add-on (e.g. foot massage or Sothys sample) on
their birthday visit.
Anniversary: On membership enrolment anniversary, credit extra points (e.g. 1,000 pts) as a
loyalty gift.
Occasions: Deep+’s anniversary or major holidays could trigger extra campaigns (e.g. “Summer
Skin Kickoff”: free serum sample with Su treatment in June).
Sentosa-like Treat: Mirroring Sentosa’s $20 treat, Deep+ gives a S$20 service voucher when
members reach Jade tier. (Value unspecified ; see example.)
```
## Referral Programme & Fraud Controls

```
Mechanic: Unique referral codes for each member. When a referred friend signs up and
completes a first booking, the referrer gets +500 pts and the friend +200 pts. (Values
unspecified .)
Trigger: First valid booking by new member with referral code.
Fraud Control: One referral credit per new friend. Require friend’s first booking ≥S$50 to qualify
(prevents dummy accounts). Verify new member details (KYC). Record IPs to detect abuse. Limit
referrals per member (e.g. max 10 per year).
Redemption: Referral points follow normal rules. Track monthly for ROI.
```
## Challenges, Badges & Campaigns

```
Service Badges: E.g. “Hydration Hero” for 5 Su facials; “Slimming Star” for 3 Seon sessions.
Award badges (profile icons) and bonus points (e.g. +300 pts).
```
### • 5 6 • 3 • • • • 6 • • • • • • • •


```
Seasonal Campaigns: Align with spa services: “Detox Autumn”: double points on Jin (Soothing)
and wellness treatments in September; “Glow Winter”: collect a ‘bit of light’ series of Bit facials to
earn a free brightening serum.
Points Quest: “Explore All Five Facials”: complete each Deep+ facial program to earn a large
point bonus.
Progress Tracking: Show progress bars in app (e.g. “2/5 facials completed”).
Leaderboards/Community: Optional public leaderboard for top point earners (opt-in, fosters
competition).
Event-Driven: Flash promotions (e.g. extra points for checking in on national holidays).
```
## UX Flows

```
sequenceDiagram
participant U as User
participant A as App/Website
participant B as Backend
U->>A: Signup/Register (consent given)
A->>B: Create member profile, send welcome email
B->>U: Credit welcome points (notification)
```
```
sequenceDiagram
participant U
participant App
participant POS
participant B
U->>App: Book Facial (Su, S$150)
App->>POS: Payment processing
POS->>B: Confirm spend S$
B->>U: Award 150 pts (PPS rule); if birthday, double to 300 pts
B->>B: Recalculate tier (maybe Jade)
B->>U: “You earned 150 pts, Jade Tier unlocked!” (notification)
```
```
sequenceDiagram
participant U
participant Friend
participant App
participant B
U->>Friend: Send referral link
Friend->>App: Register with code, Book service S$
B->>U: Credit +500 pts; B->>Friend: Credit +200 pts
B->>U: Notification of referral bonus
```
```
sequenceDiagram
participant U
participant App
participant B
U->>App: Redeem 1000 pts for voucher
```
### • • • • • 6


```
App->>B: Deduct points, generate voucher code
B->>U: “Voucher applied! (S$50 off)”
U->>App: Use voucher at checkout
```
## Technical Integration Checklist

```
Data Fields: Extend CRM with points_balance, tier_status, referral_code, dob ,
join_date, points_earned_date.
API Hooks:
OnBookingComplete: Trigger backend points calculation (service codes & amounts as input).
OnProductSale: Award extra points for product purchases.
OnSignup: Create referral code, credit welcome points.
OnBirthday: Apply double-points flag for month.
OnReferralSignup: Validate code, credit friend/referrer.
System Links: Integrate with Deep+’s booking/POS. If booking is manual (WhatsApp), ensure
staff enters sales into the system (or consider an online booking to automate).
App/Website: Loyalty dashboard: show points, tier, progress bar, available rewards. QR code for
member ID. Allow voucher application.
Notifications: Email/SMS push on key events (tier up, points earned, redemption).
Security: Store data securely; encryption for sensitive fields. Implement PDPA logging (consent
date, marketing preferences).
Analytics: Log events in a data warehouse for KPI tracking.
```
## Staff SOPs

```
Enrollment & Consent: On first visit, staff introduce membership. Collect email/DOB with PDPA
consent (checkbox). Enable points on that visit.
Booking & Check-in: Ask for member ID (app or phone number) at each service. If absent, offer
sign-up on tablet.
Point Redemption: On checkout, ask if member wants to redeem points for discount/add-on.
Enter voucher code to system.
Referral Tracking: Provide members with referral cards/links. Instruct on telling friends to book
with their code.
Challenges Promotion: Instruct staff to mention current campaigns (e.g. “Earn double points
this month on [Service].”).
Issue Resolution: If points are missing, collect transaction details for admin to adjust.
Reporting: Report daily loyalty transactions and incidents to loyalty manager.
```
## Implementation Roadmap

```
gantt
title Implementation Timeline (2026)
dateFormat YYYY-MM
section Planning
Spec finalisation :done, 2026-03, 2026-
UI/UX Design :done, 2026-04, 2026-
section Development
Backend & API Dev :active, 2026-05, 2026-
Frontend Dev :active, 2026-05, 2026-
```
### • • • • • • • • • • • • • • • • • • •


```
section Testing
Internal Testing : 2026-08, 2026-
Pilot Launch : 2026-09, 2026-
section Rollout
Training & Soft Launch : 2026-10, 2026-
Official Launch : 2026-11, 2026-
```
- **Resource Estimates:** Backend/API (High), Frontend/App (High), QA/UX (Medium), Ops Training
(Medium).

## KPIs & Reporting

```
Signup Rate: New members per month.
Participation: % of visits by members.
Frequency: Avg visits/year by members vs non-members.
Avg Spend: Member vs non-member.
Points Issued/Spent: Redemption rate and breakage.
Tier Mix: % members in each tier.
Referral Conversions: New clients from referrals.
Campaign Uptime: Participation in challenges/badges.
Reporting: Weekly snapshots and monthly executive summary of loyalty metrics.
```
## PDPA / Legal

```
Consent: Collect explicit consent on signup: “I agree Deep+ may use my data for this loyalty
programme and marketing.” (link to Privacy Policy).
Communications: Include opt-out in all messages.
Data Retention: Specify how long points/account data is kept.
Terms & Conditions: Vouchers non-transferable; “points have no cash value” clause.
Placeholder: “By enrolling, you consent to receive promotional emails/SMS. See Deep+ Privacy Policy
for details.”
```
## CSV Membership Matrix

Below is a preview of the membership mechanics CSV (12 rows); the full file is attached as
**DeepPlus_membership_matrix.csv**. Columns: Feature/Mechanic; Description; Trigger; Earn rules;
Reward/Redemption rules; Eligible services/products; Integration; Data; KPIs; Dev Effort & Priority;
Notes.

```
Feature/Mechanic name,Description,Trigger,Earn rules,Reward types &
redemption rules,Eligible services/products,Technical integration,Data
required,KPIs to measure,Dev Effort & Priority,Notes/constraints
Points per spend,Earn points for every S$ spent,Any paid booking or product
sale,1 pt per S$1; +1 pt per S$1 (x2 on special promos),Points (redeemable
like SGD),All services/products,POS/API integration for transaction
capture,UserID, amount, date,Points issued, redemption rate,Medium / High,Min
S$20 receipt for pts
Tier advancement,Upgrade tier when points threshold met,Total points in 12-mo
window,Pearl:0, Jade:1k, Ruby:5k, Diamond:15k pts,None; tier = status,All
```
### • • • • • • • • • • • • • • 5


```
services/products,Backend check after each sale,UserID, points balance,
tier,Tier % distribution,Medium / High,Based on 12-mo rolling points
Sign-up bonus,Welcome points on joining programme,Completing
registration,Bonus 500 pts once,Points credited,N/A,User registration
process,UserID, signup date,Signup count,Low / Medium,Consent required
Birthday bonus,Double points in birth month,Transaction during birth month,2×
points on all spending,Double points,N/A,Check DOB field in user
profile,UserID, DOB, transactions,Redeemed birthday offers,Medium /
Medium,Confirm DOB via consent
Referral reward,Bonus for referring a friend,Friend signs up and
books,Referrer +500 pts, Friend +200 pts,Points,N/A,Track referral code/link
on signup,UserID, referral code, newUserID,Referrals count,Medium / High,Min
spend requirement to prevent abuse
Product bonus,Extra points on retail purchases,Buying Sothys/Davines product,
2 pts per S$1 on products,Points,Selected retail SKUs,Flag retail sale in
transaction data,UserID, product ID, amount,Product revenue,Medium /
Low,Excludes sale items
Visit streak,Bonus for frequent visits,Multiple bookings in period,5 visits
in 30 days = +1000 pts,Points,All services,Schedule job to tally
bookings,UserID, booking timestamps,Challenge uptake,Low / Medium,Exclude
cancellations
Redeem for voucher,Convert pts to service discount,Redeem in app or
counter,Examples:500 pts=SGD50,1000 pts=free add-on,Vouchers/services,All
services,API to generate voucher,UserID, points used,Redemption
count,Medium / High,Point values TBD
Review bonus,Points for feedback,Submitting service review,50 pts per
approved review,Points,N/A,After review approval,UserID, review date,Review
submissions,Low / Low,Cap 5 reviews/month
Social share bonus,Points for sharing on social,User shares promo link,10 pts
per valid share (max5/month),Points,N/A,Track share link clicks,UserID, share
event, Shares count,Low / Low,Prevent bots
Challenge badges,Milestone rewards (badges),Completing set tasks,e.g. Collect
5 facials=+300 pts,Points and Badge,All services,Backend triggers on
tasks,UserID, task status,Challenges completed,Low / Medium,N/A
Flash campaign,Double points event,Defined promo period,2× pts on certain
services,Extra points,Selected services,Campaign flag in points
engine,UserID, service ID, date,Campaign revenue,Medium / Medium,Time-bound
offers
```
**[Download DeepPlus_membership_matrix.csv]** (sandbox:/mnt/data/membership_matrix.csv)

This comprehensive document should guide engineering and operations in implementing the
enhanced Deep+ loyalty programme, blending best practices from Marina Bay Sands and Sentosa
Islander while tailoring to Deep+’s context.

Services – DEEP+
https://deepplusspa.sg/services/

DEEP+
https://deepplusspa.sg/

```
3
```
```
3
4
```
```
1
```
```
2
```

Members Privileges | Sands Life Style | Marina Bay Sands
https://www.marinabaysands.com/sands-lifestyle/members-privileges.html

Sentosa Islander: Useful Guide To Enjoying The Island Life Membership - Little Day Out
https://www.littledayout.com/sentosa-islander-guide-island-membership/

Salon and Spa Loyalty Program Design: A Practical Playbook - Authic White Label Loyalty App
https://www.authic.io/blog/how-to-design-a-loyalty-program-for-a-salon-or-spa

```
3
```
```
4 5
```
```
6
```


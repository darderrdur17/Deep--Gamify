# Deep+ Spa Membership Programme

## Executive Summary

Deep+ Spa (Claymore Connect, Orchard) offers premium Korean-style facial and body treatments (Su,
Jin, Bit, Chung, Yun, On, Seon) using Sothys and Davines products. To drive loyalty and repeat
visits, we propose a comprehensive membership programme with multiple tiers, earn/redeem rules,
and rich gamification. Tiers (e.g. _Pearl, Jade, Ruby_ ) grant benefits like service discounts, priority booking,
exclusive events and add-ons. Members earn points per SGD spent (with multipliers on products/add-
ons) that can be redeemed for services or products. Features include birthday perks, referral bonuses,
challenges/badges, and seasonal campaigns. Detailed UX flows, technical integrations (POS/API hooks),
staff SOPs, KPIs and a PDPA consent checklist are provided. A CSV membership matrix (attached) maps
all mechanics to triggers, rewards, data and effort. This document serves as a blueprint for Deep+ to
implement and launch the loyalty programme.

## Assumptions

```
Currency values (discounts, point rates) are unspecified and to be determined.
Customer tier distribution (percentages in each tier) is unspecified.
Exact referral or bonus rates (beyond examples) are unspecified.
Staff/resources availability for training and promotion is unspecified.
```
## Membership Tiers

```
Tier Name
(Theme)
```
```
Points
Threshold
Benefits (per visit)
Approx. % of
Members*
Pearl 0+ 5% off services; basic priority booking unspecified
```
```
Jade 1,000+
10% off; priority booking; free mini-
add-on (e.g. mask)
unspecified
```
```
Ruby 5,000+
15% off; priority booking; free add-on
(e.g. eye care)
unspecified
```
```
Diamond 10,000+ 20% off; highest priority; free deluxe
add-on (massage)
unspecified
```
*Estimates are unspecified and may be calibrated based on membership uptake. Benefits build on
Deep+’s offerings (facials/body, Sothys/Davines products). Priority booking allows earlier scheduling.
Exclusive events (e.g. “K-Spa Night”) may be offered for Ruby/Diamond members. Free add-ons (choices:
eye mask, neck massage, etc.) vary by tier.

```
1 2
```
### •

### •

### •

### •


## Earn & Redemption Rules

```
Points Earning: Members earn 1 point per SGD spent on any service or product (Sothys/
Davines). Davines haircare or special add-on purchases may have a 2× multiplier. At tier
upgrade, members earn an additional bonus (e.g. 500 points).
Tier Calculation: After each visit, total points are updated. Hitting thresholds (1,000, 5,000,
10,000) upgrades tier. Downgrading is unlikely; tiers persist but may require annual
requalification.
Redemption: Points can be redeemed as discount vouchers or free services (e.g. 1,000 pts = SGD
50 off). Points can stack across bookings. Redemptions must be in increments (e.g. 500 pts
steps). A receipt/in-app “Redeem” option completes redemption.
Expiry & Stack: Points expire after 24 months of inactivity. Unused vouchers expire in 6 months.
Members can use a voucher plus tier discount on one service (stacking max one discount + one
voucher).
Exclusions: No points for no-shows or cancellations. Gift cards and existing packages earn no
points. Promotional services (e.g. limited-time bundles) may be excluded from double-points
events. Staff training will clarify eligible items to prevent abuse.
```
## Birthday & Occasion Benefits

```
Birthday Month Double Points: Members earn double points on all bookings during their birth
month. For example, a 60-minute facial yields twice the normal points when celebrating a
birthday.
Birthday Gift: Each member receives a complimentary add-on or small Sothys sample (e.g.
travel mask) on their birthday visit. A reminder email/SMS and in-app notification prompt the
member.
Member Anniversary: On membership enrollment anniversary, credit bonus points (e.g. 500
pts).
Festive Gift: On Deep+’s anniversary (Nov), all active members get a bonus voucher (e.g. SGD 30
off).
```
## Referral Programme

```
Mechanic: Each member gets a unique referral code/link. When a non-member registers/
everbooks with that code and makes a purchase, the referrer gets +500 pts and the friend gets
+200 pts.
Trigger: New sign-up with code + first completed booking.
Fraud Controls: Referral bonus only applies if the friend makes a minimum spend (e.g. first
session ≥ $100) to discourage fake accounts. Limit 1 successful referral per friend, up to 5
referrals/month. Staff verify new customer identity if needed.
Redemption: Referral points follow normal earning rules (can be used as currency). Track
referral conversions monthly for ROI.
```
## Challenges, Badges & Campaigns

```
Service Quests: E.g. “ Hydration Hero ” badge for completing Su, Jin and Bit facials. Award 300
bonus points and a badge icon in app.
Seasonal Campaigns: E.g. Summer Glow : double points on Bit & Chung programmes in June-July.
(Merchandise of sun care could be included.)
```
### • 3 • • 3 • • • 3 • • • • • • • • •


```
Repeat Visit Challenge: E.g. “ Wellness Streak ”: 5 visits in 30 days = 1000 extra points.
Encourages frequent bookings.
Leaderboards: Optionally display top point earners (opt-in) to gamify status.
Educational Quizzes: Monthly skin-care quiz in app; correct answers earn points (e.g. 20 pts).
Increases product interest.
Camp-Gain: e.g. “Try all body treatments” campaign: complete On and Seon within 3 months for
a free massage add-on.
Badge System: Earn badges for milestones (e.g. “First Visit”, “10th Visit”, “All Treatments Tried”).
Badges unlock surprise rewards (extra points).
```
## UX Flows

```
sequenceDiagram
participant Member as User
participant App as Mobile/Web App
participant Backend as Server
participant POS as Booking System
Member->>App: Sign up / Login
App->>Backend: Create account, assign referral code
Backend->>Member: “Welcome bonus: +500 pts” (notification)
```
```
sequenceDiagram
participant Member as User
participant App
participant POS
participant Backend
Member->>App: Book Appointment (Su Facial)
App->>POS: Record booking
POS->>Backend: Confirm payment $
Backend->>Member: Award 150 pts (and double if campaign active)
Backend->>Backend: Update points & tier (Ruby?)
Backend->>Member: “You earned 150 pts (Double Birthday!)” (push)
```
```
sequenceDiagram
participant Member
participant Friend
participant App
participant Backend
Member->>Friend: Send referral link
Friend->>App: Register with code, Book service
Backend->>Member: Credit +500 pts
Backend->>Friend: Credit +200 pts
```
```
sequenceDiagram
participant Member
participant App
participant Backend
```
### • 4 • • • •


```
Member->>App: Redeem points on checkout
App->>Backend: Deduct points, apply voucher
Backend->>Member: Confirm redemption (voucher applied)
```
## Technical Integration Checklist

```
Systems & APIs: Integrate the loyalty engine with Deep+’s booking/POS system. Key events:
OnSignup , OnBookingComplete , OnProductPurchase , OnReferralSignup , OnBirthdayStart. Use REST
API or webhook to send/receive loyalty data.
Data Schema: Add fields: points_balance, tier_level, referral_code, dob ,
join_date, last_login, points_expiry, etc. Log transactions table linking userID to
points earned/spent (for audit).
POS Hook: Capture each transaction’s details (services, products, amount) to compute points.
Tag retail items (Davines/Sothys) for product bonus.
App/Website: Provide a loyalty dashboard (points, tier, badges, available rewards). Show
progress bar (“X points to next reward/tier”). Enable voucher redemption UI. Use App Wallet
(Apple/Google) for digital membership card if possible.
Notifications: Configure email/SMS/Push templates: e.g. “You’ve reached Jade tier!”, “2× points
today!”, “Birthday bonus for you!”. Include concise PDPA-compliant opt-in notices where needed.
Security & Privacy: Ensure secure storage of personal data (encrypt sensitive data). PDPA:
require explicit opt-in for marketing; log consent with timestamp.
Analytics: Instrument events (PointsEarned, TierChanged, ReferralUsed). Set up dashboards to
track KPIs.
```
## Staff SOPs (Operations)

```
Enrollment: Reception/therapist explains benefits and upsells membership at first contact.
Collect necessary data (DOB, email) with consent form. Provide initial points or voucher instantly.
Check-in: Verify member identity, ensure loyalty account is used. If not, offer to sign up on the
spot via tablet or QR code.
Booking/POS: At checkout, staff scans member ID (app QR or name) so the system awards
points and applies any tier discounts. Advise member of points earned.
Redeeming: When a member redeems points for a free add-on or discount, staff must enter
redemption code/flag in POS. Update backend so points are deducted and voucher marked
used.
Referral & Feedback: Staff remind members to refer friends or leave reviews for bonus points.
Provide referral cards (with codes) if helpful.
Events: Invite eligible members (based on tier) to exclusive events. Staff manage check-in list
(confirm membership status). Record any freebies given.
Reporting: Daily summary of loyalty transactions sent to management. Staff should flag any
issues (points not credited) immediately.
```
## Implementation Roadmap

```
gantt
title Implementation Timeline (2026)
dateFormat YYYY-MM
section Planning
Requirements & Spec :done, 2026-03, 2026-
```
### • • • • • • • • • • • • • •


```
Design UI/UX/DB :done, 2026-04, 2026-
section Development
Backend & API Development :active, 2026-05, 2026-
Frontend (Web/App) Dev :active, 2026-05, 2026-
section Testing
Internal QA & Pilot : 2026-08, 2026-
section Launch
Training & Soft Launch : 2026-09, 2026-
Full Go-Live : 2026-10, 2026-
```
```
Effort Estimates: Backend/API (High), Frontend App (High), QA (Medium), Training (Low).
Develop in agile sprints. After QA, launch a pilot with select customers before full rollout.
```
## KPIs & Reporting

```
Participation Rate: % of Deep+ clients enrolled. Monthly target (e.g. 30% in Year1).
Visit Frequency: Avg visits/year for members vs non-members.
Average Ticket: Member vs non-member spending (services+retail).
Points Issued vs Redeemed: Redemption rate to ensure perceived value. Breakage (% points
unredeemed) should be tracked.
Tier Distribution: % of members in each tier (target for growth of higher tiers).
Referral Rate: # of new customers from referrals per month.
Engagement: App active users, campaign participation (e.g. seasonal challenge uptake).
Churn / Reactivation: Rate of members lapsing or reactivating (use metrics to trigger re-
engagement campaigns).
Reporting Cadence: Weekly dashboard updates for ops; monthly reviews for strategy
adjustment.
```
## PDPA / Legal Checklist

```
Consent: On signup, obtain explicit consent for data use (loyalty tracking, marketing). Sample:
“I consent to Deep+ Spa using my personal data for loyalty programme benefits and marketing
offers under PDPA.” (checkbox, linked to full Privacy Policy).
Communications: Provide opt-out link in all promotional messages.
Data Use: Only collect necessary data (e.g. DOB for birthday bonus). Store securely.
Exclusions: Keep data usage transparent; offer data review on request.
Placeholder Clauses:
“By joining the Deep+ Rewards Programme, you agree to receive promotional notifications via email/
SMS. Deep+ will handle your data in accordance with our Privacy Policy.” (to be reviewed by legal)
“Points have no cash value and are non-transferable. Deep+ reserves the right to modify terms.”
```
## Membership Matrix (CSV)

The attached **membership_matrix.csv** details each feature/mechanic against triggers, rules,
technical needs, KPIs and effort. Below is a preview of the first 10 rows (CSV columns as above):

```
Feature/Mechanic name,Description,Trigger,Earn rules,Reward types &
redemption rules,Eligible services/products,Technical integration,Data
required,KPIs to measure,Dev Effort & Priority,Notes/constraints
```
### • • • • • • • • • • • • • • • • • •


```
Points per spend,Earn points for every currency spent,Booking a service or
buying product,1 point per SGD; bonus for high-tier purchases,Discount
vouchers (e.g. 100 pts = SGD 10 off),All services (Su/Jin/Bit/Chung/Yun/On/
Seon),Integrate with POS/booking API; capture transactions,UserID,
transaction amount, date,Points issued, points redeemed,Medium /
High,Requires real-time POS data capture
Tier membership,Move to higher tier based on points,Accumulated points
threshold reached,Tier1 (Pearl) 0+, Tier2 (Jade) 1000+, Tier3 (Ruby)
5000+,Tier perks (e.g. 5%/10%/15% discounts, priority booking),All services &
products,Check points total after each transaction to update tier,UserID,
points balance, tier,Tier distribution, spend by tier,High / High,Status
stored in user profile
Sign-up bonus,Welcome bonus points on signup,Completing membership
registration,One-time bonus: 500 points,Points (applied to new account),N/
A,Upon account creation, credit points,UserID, registration date,Signup rate,
bonus redemption,Low / Medium,Consent needed for marketing
Birthday bonus,Extra points/voucher in birthday month,User's birthdate
occurs,Double points on services during birthday month,Points or voucher
(e.g. SGD 30 free add-on),Any service,Check user DOB to apply
multiplier,UserID, DOB, date,Redeemed birthday offers, retention,Medium /
Medium,Confirm DOB with consent
Referral reward,Points for referring friend who becomes customer,Referral
sign-up & first booking,Referrer +500 pts, Friend +200 pts,Points (credited
after friend's first purchase),N/A,Track referral code on signup/
booking,UserID, referral code, newUserID,Referrals made, new customer
spend,Medium / High,One referral per new customer
Repeat visit bonus,Bonuses for frequent visits,5 bookings within 30 days,
bonus points awarded after 5th visit,Points,Any service,Count bookings in
backend on schedule,UserID, booking dates,Visit frequency, bonus uptake,Low /
Medium,Exclude cancellations/no-shows
Product purchase bonus,Extra points on retail products,Purchasing a retail
product,Earn 2 pts per SGD on products,Points (credited per
transaction),Davines & Sothys products,Identify retail items in transaction
records,UserID, product SKUs, amount,Retail revenue, product points
earned,Low / Medium,No bonus on sale items
Review feedback bonus,Points for leaving service review,Submission of service
feedback,50 points per approved review,Points (credited after approval),N/
A,After review approval, credit points,UserID, review date,Reviews submitted,
engagement,Low / Low,Cap points per month
Social share,Points for sharing on social media,User shares promotional link,
10 pts per share (max 5/mo),Points (credited when link clicked),N/A,Track
share event via unique URL,UserID, share event, date,Shares per user,
referral clicks,Low / Low,Prevent spam shares
Flash sale (double pts),Double points on limited dates,During promotional
period,2× points on booked services,Points (multiplied in system),Selected
services,Apply multiplier in points engine during event,UserID, booking
date,Campaign spend, points issued,Medium / Medium,Time-limited logic
```
**[Download membership_matrix.csv]** (sandbox:/mnt/data/membership_matrix.csv)


This complete document, with its assumptions and attached matrix, provides engineering and
operations teams a detailed blueprint to implement Deep+’s gamified membership programme.

Services – DEEP+
https://deepplusspa.sg/services/

DEEP+
https://deepplusspa.sg/

Salon and Spa Loyalty Program Design: A Practical Playbook - Authic White Label Loyalty App
https://www.authic.io/blog/how-to-design-a-loyalty-program-for-a-salon-or-spa

```
1
```
```
2
```
```
3 4
```


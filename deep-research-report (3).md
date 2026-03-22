# Deep+ Spa Loyalty Gamification Matrix

**Executive Summary:** Deep+ Spa (Claymore Connect, Orchard) offers Korean-inspired facials and body treatments (Su, Jin, Bit, Chung, Yun, On, Seon) using premium Sothys products【3†L22-L27】【3†L66-L73】.  Currently, bookings are via WhatsApp/Kakao【5†L34-L38】, with no digital loyalty system.  Inspired by local competitors (e.g. Cosmo Spa’s multi-tier rewards with sign-up vouchers and referral bonuses【25†L242-L245】【16†L226-L230】) and loyalty platforms (Poket, Authic), we design a gamification programme.  Key mechanics include points-per-spend, tiered membership, referral bonuses, birthday bonuses, challenges/badges, etc., each mapped to specific user actions and Deep+ services.  The table below (CSV format) details each feature’s description, trigger, earn rules, rewards, applicable services/products, technical integration, required data, KPIs, development effort/priority, and notes (e.g. PDPA compliance).  For example, Deep+ could award points on every SGD spent (crediting after each booking), with higher-tier members getting bonus multipliers【21†L158-L166】【29†L147-L151】.  Referral actions grant extra points when a friend signs up (a proven tactic【21†L167-L168】【11†L150-L158】).  The CSV can be downloaded via the link below, and the first 10 rows are previewed for quick reference.  A rollout timeline (Mermaid Gantt) is provided to schedule implementation phases over the coming months.

```mermaid
gantt
    title Loyalty Programme Rollout (2026)
    dateFormat  YYYY-MM
    section Planning
      Programme Design    :done,    2026-03, 2026-04
    section Development
      App & Backend Dev   :active,  2026-05, 2026-07
    section Testing
      Pilot Testing       :         2026-08, 2026-08
    section Launch
      Full Launch         :         2026-09, 2026-09
```

**Preview of Gamification Matrix (first 10 rows):**

| Feature/Mechanic name  | Description                      | Trigger                                   | Earn rules                           | Reward types & redemption rules       | Eligible services/products               | Technical integration                          | Data required                           | KPIs to measure                 | Dev Effort & Priority | Notes/constraints    |
|------------------------|----------------------------------|-------------------------------------------|--------------------------------------|----------------------------------------|--------------------------------------------|------------------------------------------------|------------------------------------------|--------------------------------|------------------------|----------------------|
| Points per spend       | Earn points for every currency spent | Booking a service or buying product      | 1 point per $1; bonus for high-tier purchases | Discount vouchers (e.g. 100 points = $10 off) | All services (Su/Jin/Bit/Chung/Yun/On/Seon) and Sothys products | Link points engine to POS/booking API; capture transaction amount | UserID, transaction amount, date   | Total points earned, redemption rate | Medium / High         | Must comply with PDPA |
| Tier membership        | Move to higher tier based on points  | Accumulated points threshold reached      | Tier1(0), Tier2(1000), Tier3(5000)... | Tier perks (e.g. +5% discount, priority booking) | All services/products                    | Check points total after each transaction to update tier | UserID, points balance          | Tier distribution, spend by tier | High / High           | Unsure if paid tiers |
| Sign-up bonus          | Welcome bonus points on signup     | Completing membership registration       | One-time bonus, e.g. 500 points     | Immediate discount or gift             | N/A                                        | Upon account creation, credit points            | UserID, registration date        | Signup rate, bonus redemption | Low / Medium         | Must auto-expire   |
| Birthday bonus         | Extra points/voucher in birthday month | User's birthdate occurs                 | e.g. 2x points during birthday month | Double points earnings                 | All services                              | Check user DOB, apply bonus multiplier           | UserID, DOB, current date       | Redeemed birthday offers, retention | Medium / Medium       | PDPA: need DOB consent |
| Referral reward        | Points for referring friend who joins | Referral sign-up by friend joins        | Referrer +500 points, friend +200 points | Points or discount                      | N/A                                        | Track referral code on signup                   | UserID, referral code, new userID | Referrals completed, new customer spend | Medium / High       | Limit per month |
| Repeat visit challenge | Bonuses for frequent visits        | Multiple bookings within period         | e.g. 5 visits in 30 days = 1000 pts | Extra points or free add-on           | All services                              | Count user bookings over time window            | UserID, booking timestamps      | Visit frequency, challenge uptake | Low / Medium         | Datetime logic    |
| Review feedback bonus  | Points for leaving service review    | Submission of feedback on website/app   | 50 points per review               | Points credit                          | N/A                                        | After review submission, credit points          | UserID, review date            | Reviews submitted, points issued | Low / Low           | Avoid spam      |
| Social share           | Points for sharing on social media   | User shares promotion/link             | 10 points per share (max once per month) | Points                               | N/A                                        | Capture share event (via tracked link)          | UserID, share event            | Shares per user, traffic from social | Low / Low           | Track via unique link |
| Flash sale/Double points | Temporary double points event       | Defined campaign period                | 2x points on services booked       | Twice the usual points                 | Selected services during campaign         | Apply multiplier during campaign                | UserID, booking date           | Campaign-specific spend     | Medium / Medium       | Time-limited   |

**CSV Download:** [gamification_matrix.csv](sandbox:/mnt/data/gamification_matrix.csv)

**Next Steps (Implementation):**  
- Finalise requirements for each mechanic (points rates, tiers, rewards) and verify with compliance (PDPA/consent) and legal constraints.  
- Develop the loyalty module: implement points engine, tier logic, referral tracking, and integrate with Deep+’s booking system.  
- Build UI components (web/app) for loyalty dashboard, badge display, and redemption workflows; connect to backend.  
- Pilot test with a small user group (staff or loyal customers) to gather feedback and fix issues.  
- Full launch: train staff, market the programme (WhatsApp/Kakao, email), and monitor KPIs (signup rate, visits, spend, redemption) for ongoing optimisation.  


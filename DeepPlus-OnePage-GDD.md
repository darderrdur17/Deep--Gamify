# Deep+ Rituals — One-Page Game Design Document (GDD)

**Product:** Gamified loyalty for [Deep+ Spa](https://deepplusspa.sg) (Korean-led facials & body: Su, Jin, Bit, Chung, Yun · On, Seon). **Audience:** Members booking via app/web or staff-recorded visits (WhatsApp/Kakao flow). **Tone:** Calm luxury — progress and status without aggressive competition.

---

## 1. Core loop

`Sign up → Earn points on spend → Progress tier & missions → Redeem vouchers / use tier perks → Repeat`

---

## 2. Scoring — point ledger (single source of truth)

| Rule ID | Event | Base formula | Notes |
|--------|--------|--------------|--------|
| P-01 | Paid service or retail (eligible) | `floor(SGD_net × R)` | `R` = earn rate (default **1 pt / S$1**). Exclude GST if policy requires; **unspecified** — pick one rule and stick to it. |
| P-02 | Minimum ticket | No points if `SGD_net < **$20**` | Matches regional spa norms; **TBD** if waived for members. |
| P-03 | Birthday month | `P-01 × **2**` | Applies to eligible spend in calendar birth month (requires DOB + consent). |
| P-04 | Retail (Sothys / Davines) | `floor(SGD_net × **2**)` | Only when POS flags retail SKUs; exclude sale/clearance if policy says so. |
| P-05 | Tier multiplier | `P-01 × M_tier` | **Default `M_tier = 1.0` for all tiers** unless product approves e.g. Jade+ **1.1×** — **TBD**. |
| P-06 | Campaign | `P-01 × C_campaign` | e.g. `C=2` for “double points on Jin this month”. Stacking: **`max(C_campaign, birthday)` or multiply — TBD** (recommend: apply higher single multiplier, not compounding). |
| P-07 | Signup bonus | **+500 pts** once | On successful registration + PDPA consent. |
| P-08 | Referral — referrer | **+500 pts** | When referee registers with code **and** completes **first paid booking** ≥ **$50** (fraud floor; **$100** optional stricter tier). |
| P-09 | Referral — referee | **+200 pts** | Same trigger as P-08. |
| P-10 | Membership anniversary | **+500–1000 pts** once/year | Credited on join-date anniversary; **exact value TBD**. |
| P-11 | Tier-up bonus | **+500 pts** | On crossing Jade / Ruby / Diamond threshold; **TBD** if Pearl→Jade excluded. |
| P-12 | Jade milestone (optional) | **S$20 service voucher** | On first reaching Jade (Sentosa-style treat); **TBD**. |
| P-13 | Visit streak | **+1000 pts** | **5 completed visits in 30 rolling days**; exclude no-shows/cancels. |
| P-14 | Review (approved) | **+50 pts** | Max **5 reviews / calendar month**; anti-spam moderation. |
| P-15 | Social share (tracked link) | **+10 pts** | Max **5 / month**; unique link click or verified share event. |
| P-16 | Daily login (optional) | **+5 pts** | Max **1× / day**; cap total daily-login points if abuse — **TBD**. |
| P-17 | Mission / badge complete | **+300 pts** (typical) | Per mission table §5; amounts **TBD** per quest. |

**Deductions / reversals**

| Rule ID | Event | Formula |
|--------|--------|--------|
| D-01 | Redemption | `-points_cost` (must be ≥ balance). |
| D-02 | Booking cancelled / refunded | Reverse **P-01…P-06** for that booking’s award. |
| D-03 | Admin correction | Manual ± with reason code (audit). |

**Expiry**

| Rule ID | Rule | Value |
|--------|------|--------|
| E-01 | Points | Expire **24 months after accrual date** *or* **24 months account inactivity** — **choose one policy; TBD**. |
| E-02 | Issued vouchers | Expire **6 months** from issue unless campaign overrides — **TBD**. |

---

## 3. Tiers (status — not a second currency)

| Tier | 12-mo rolling points (or rolling S$ — **must pick one canonical metric**) | Per-visit benefits (examples) |
|------|-----------------------------------------------------------------------------|-------------------------------|
| **Pearl** | **0+** | ~**5%** off services; basic priority; welcome gift — **% TBD** |
| **Jade** | **≥ 1,000** | ~**10%** off; priority booking; free mini add-on (e.g. mask) |
| **Ruby** | **≥ 5,000** | ~**15%** off; stronger priority; eye/neck add-on; event invites — **TBD** |
| **Diamond** | **≥ 10,000** *or* **≥ 15,000** — **align to finance** | ~**20%** off; deluxe add-on; VIP perks — **TBD** |

- **Advancement:** After each qualifying transaction, recompute rolling **12-month** points (or spend). **Upgrade immediately** when threshold crossed.  
- **Downgrade:** **No mid-year downgrade** (Expansion doc); evaluate **at year-end** if below threshold — **TBD** vs Membership doc “tiers persist.”  
- **Stacking with vouchers:** **One** of: tier % **or** promo % **or** voucher discount per service line — **define in POS** (docs allow voucher + tier in some places; enforce single discount stack in product rules).

---

## 4. Redemption catalogue (points → value)

| Code | Cost (pts) | Reward | Constraints |
|------|------------|--------|-------------|
| R-01 | **500** | **S$50** off next eligible service | Partial redemptions **not** allowed below minimum block — **TBD** |
| R-02 | **1,000** | Free **add-on** (tiered list) | Subject to availability |
| R-03 | **5,000** | **Complimentary facial** (specified tier of service) | Blackout dates **TBD** |
| R-xx | Campaign | Special rewards | Time-limited in admin |

**Conversion reference used in specs:** e.g. **100 pts ≈ S$10** economic value for finance modeling — **final economics TBD**.

---

## 5. Missions & badges (game layer)

| ID | Mission | Progress rule | Reward |
|----|---------|---------------|--------|
| M-01 | Hydration path | Complete **5× Su** (or Su+Jin+Bit combo — **TBD**) | P-17 + badge **Hydration Hero** |
| M-02 | Calm path | **3× Jin** in one season | Badge + P-17 |
| M-03 | Glow path | **3× Bit** | Badge + P-17 |
| M-04 | Full facial map | At least **one each** of Su, Jin, Bit, Chung, Yun | Large point bonus + **Connoisseur** badge |
| M-05 | Body duo | **On** and **Seon** within **90 days** | Add-on or P-17 |
| M-06 | Monthly streak | Booked **3 distinct calendar months** in a row | P-17 + badge |
| M-07 | Seasonal (admin) | e.g. “Detox Autumn”: Jin + On in September | **2×** on tagged services via P-06 |

**Leaderboard (optional):** Opt-in; show **first name + avatar**; reset **monthly**; metric = points earned **or** missions completed — **not** raw lifetime spend (safer for brand).

---

## 6. Functional requirements (by module)

| Module | MVP | V2+ |
|--------|-----|-----|
| Auth + profile + PDPA | ✓ | — |
| Points ledger + history | ✓ | Expiry job |
| Booking / spend hook (API or staff entry) | ✓ | POS automation |
| Referral codes + qualification | ✓ | Fraud dashboards |
| Redeem → voucher codes | ✓ | Wallet pass |
| Dashboard (balance, tier bar, referrals) | ✓ | Full badge case |
| Tier engine (rolling 12 mo) | Partial manual | ✓ auto |
| Birthday / anniversary jobs | ✓ | — |
| Missions / badges | — | ✓ |
| Campaigns (double pts) | — | ✓ |
| Reviews / social | — | ✓ |
| Admin: adjust points, campaigns, missions | Staff adjust ✓ | Full CMS |

---

## 7. System events (for engineering)

`OnSignup` · `OnBookingCompleted` · `OnBookingCancelled` · `OnProductPurchase` · `OnRedeem` · `OnReferralQualified` · `OnBirthdayMonthStart` (flag) · `OnAnniversary` · `OnTierChanged` · `OnMissionProgress` (V2)

---

## 8. Compliance & abuse

- **PDPA:** Consent for loyalty + marketing; DOB only if birthday perks accepted.  
- **Referral:** Max **10 successful referrals / year / member** (example); device/IP logging **TBD**.  
- **Exclusions:** No points on no-shows, gift-card purchase as cash equivalent, or excluded promos — **list in T&Cs**.

---

## 9. Open parameters (must be decided before build)

Earn exclusions · Diamond threshold (10k vs 15k) · tier discount % · point expiry mode · stacking rules · min referral spend · all **TBD** monetary equivalents.

---

*Single-page GDD — Deep+ Rituals loyalty game. Revise numbers with finance/legal before implementation.*

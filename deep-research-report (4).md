# Deep+ Spa Loyalty MVP Design

**Executive Summary:** This brief defines the MVP (Minimum Viable Product) for Deep+ Spa’s gamified membership programme (web/app). It outlines core features (signup, points accrual on bookings, simple referral, redemption), user stories, data model, APIs, UI sketches, workflows, timeline, KPIs and a CSV feature matrix for developers. The focus is on rapid launch: build a rewards engine that tracks points, awards signup/referral bonuses and discounts, integrates with bookings (currently via WhatsApp/Kakao)【5†L34-L38】, and offers a basic web/mobile interface. Non-critical gamification (tiers beyond entry, advanced challenges) is slated for later. All unspecified values (e.g. discount amounts, points thresholds) are explicitly marked as **“unspecified”**.

## MVP Scope  
- **Build Now:** User registration/login; points accumulation on each paid booking; signup bonus (e.g. 500 pts); referral bonus; points redemption (vouchers); basic dashboard showing points and rewards; GDPR/PDPA consent capture; essential staff UI for crediting points.  
- **Later (Backlog):** Advanced tiers/levels with automated upgrades; sophisticated challenges/badges; social sharing, review rewards; mobile wallet passes; gift catalogue expansion; offline integrations.

## User Stories & Acceptance Criteria  
1. **Signup & Login:** *As a visitor, I want to register so I can earn points.*  
   - **AC:** Email and password fields; must agree to T&Cs/PDPA. On success, user receives a welcome bonus (e.g. +500 points). Error if fields missing or email exists.  
2. **Book Service (Points Accrual):** *As a member, I earn points when I book a service.*  
   - **AC:** When a booking (via app or staff) is confirmed, the system records the spend (points = floor(amount in S$)), ignoring GST. The user’s point balance increases. If booking ≥ birthday month, points double.   
3. **View Points & Dashboard:** *As a member, I can see my points balance and available rewards.*  
   - **AC:** Dashboard lists current points, earned/redeemed history, and a “redeem” button if points available. Display “You have X points” on homepage after login.  
4. **Redeem Points:** *As a member, I redeem points for discounts/vouchers.*  
   - **AC:** Member chooses to redeem (e.g. 1000 pts → SGD50 voucher). Points are deducted and voucher code generated. Voucher can be applied to next booking (client enters code).  
5. **Referral:** *As a member, I can invite friends to join using a unique code.*  
   - **AC:** User profile shows referral code/link. When a new user registers with this code and completes a booking, the referrer gets +500 points and the friend +200 points. Limit one use per friend.  
6. **Staff Point Credit:** *As staff, I can credit or adjust points if needed.*  
   - **AC:** Admin interface allows adding/removing points for a user (for errors or manual promotions), with a note for audit.  
7. **PDPA Consent:** *As a new user, I must consent to data usage.*  
   - **AC:** Signup cannot complete without checking a consent box stating data usage (placeholder text).  

## Data Model  

| Entity      | Key Fields                         | Description                              |
|-------------|------------------------------------|------------------------------------------|
| **User**    | user_id, name, email, password_hash, dob, points_balance, referral_code, created_at, consent_given | Member profile, points balance, referral code (unique). |
| **Booking** | booking_id, user_id, date, amount, points_awarded | Records each spa booking and points earned. |
| **Referral**| referrer_id, referee_id, code, status, created_at | Tracks referrals (code used, reward status). |
| **Voucher** | voucher_id, user_id, points_cost, discount_value, redeemed (yes/no), expiry_date | Stores redeemed vouchers by user. |

*Additional:* `PointsTransaction` table (user_id, change, reason, timestamp) for audit.

## API & Event Hooks  

- **POST /signup**  
  _Payload:_ {name, email, password, dob, consent=true}  
  _Action:_ Create user, assign referral_code, credit welcome points (e.g. 500).  
  _Returns:_ {user_id, points_balance}.  
- **POST /login**  
  _Payload:_ {email, password}  
  _Returns:_ {token, user_profile}.  
- **POST /booking/complete**  
  _Payload:_ {user_id, amount_spent, booking_id}  
  _Action:_ Calculate `earned = floor(amount)`. If birthday month, `earned *=2`. Update User.points_balance. Record Booking and PointsTransaction.  
  _Returns:_ {new_points_balance}.  
- **POST /redeem**  
  _Payload:_ {user_id, points_cost, voucher_value}  
  _Action:_ Deduct points, create voucher.  
  _Returns:_ {voucher_code, expiry}.  
- **POST /referral/use**  
  _Payload:_ {referee_id, referral_code}  
  _Action:_ Lookup referrer, if first booking, award referrer +500 pts, referee +200 pts, mark Referral.status.  
  _Returns:_ {referrer_points, referee_points}.  
- **GET /user/{id}/points**  
  _Returns:_ current points, tier (if any).  
- **GET /user/{id}/referral**  
  _Returns:_ {referral_code, successful_count}.  

**Event Hooks (for backend):**  
- *OnBookingConfirmed:* Trigger /booking/complete.  
- *OnUserSignup:* Trigger /signup (welcome bonus).  
- *OnReferralSignup:* If code present, trigger /referral/use after first transaction.  
- *OnRedemption:* Log voucher use.  

## UI Screens & Wireframe Notes  
- **Signup/Login Screen:** Fields for email, password, name, DOB; consent checkbox. Button “Join Deep+ Rewards”. Simple, spa-themed design.  
- **Dashboard:** Show member name, points balance, “Redeem” button (if points>0), referral code share button, list of rewards/vouchers. Also link to “Book Appointment”.  
- **Booking Page:** (Assuming integration) Select service (Su/Jin/etc), pick date/time. After confirmation, show points earned. (If WhatsApp booking, staff triggers this.)  
- **Referral Screen:** Display user’s referral code/link and “Copy” button. Show reward info (“You have X successful referrals”).  
- **Redeem Screen:** List available point-redemption options (e.g. “1000 pts = S$50 off”). User selects and confirms.  
- **Staff Admin Panel:** Simple form: enter user email/ID and points to add/deduct, and reason.  

(Actual wireframes are minimal: just layouts of above pages.)

## Sequence Diagrams (Mermaid)  

```mermaid
sequenceDiagram
    participant U as User
    participant A as App
    participant API as Backend
    U->>A: Sign up (POST /signup)
    A->>API: Create account, give welcome points
    API->>A: {user_id, points:500}
    A->>U: "Welcome! 500 points added."
```

```mermaid
sequenceDiagram
    participant U
    participant API
    U->>API: POST /booking/complete {user_id, amount:150}
    API->>API: floor(150)=150 pts (add to balance)
    API->>U: {new_points: current_balance}
```

```mermaid
sequenceDiagram
    participant U
    participant F as Friend
    participant API
    U->>F: "Join using my code X"
    F->>API: Signup with code X
    F->>API: (first booking)
    API->>U: +500 pts (referrer bonus)
    API->>F: +200 pts (new user bonus)
    API->>U: {new_points}
```

```mermaid
sequenceDiagram
    participant U
    participant API
    U->>API: POST /redeem {user_id, 1000 pts}
    API->>API: Deduct 1000, generate voucher
    API->>U: {voucher_code, expiry_date}
```

## Roadmap (3 Sprints)  

```mermaid
gantt
    title MVP Development Roadmap (2026)
    dateFormat  YYYY-MM-DD
    section Sprint 1
      User auth & profile      :done,    2026-03-22, 2026-04-04
      Points engine (backend)  :done,    2026-04-05, 2026-04-11
      Signup bonus workflow     :active,  2026-04-05, 2026-04-11
    section Sprint 2
      Booking integration API  :         2026-04-12, 2026-04-25
      Referral system           :         2026-04-12, 2026-04-25
      Redeem points API        :         2026-04-26, 2026-05-02
    section Sprint 3
      Frontend (UI) screens     :         2026-05-03, 2026-05-16
      Testing & QA             :         2026-05-17, 2026-05-23
      Launch & Monitor         :         2026-05-24, 2026-05-30
```

**Effort Estimates:**  
- User Auth & Backend (High)  
- Referral, Booking API (High)  
- Frontend screens (Medium)  
- Testing/QA (Medium)  

## KPIs (MVP metrics)  
- **Signup Conversion:** number of signups per month. Target *unspecified*.  
- **Points Earned:** total points issued (tracks engagement).  
- **Redemption Rate:** % of earned points redeemed (aim 20-30%).  
- **Booking Frequency:** average bookings/member vs non-member.  
- **Referral Count:** new users acquired via referrals per month.  
- **User Retention:** % of members with ≥1 booking in 30/90 days.  

## PDPA Consent (Placeholder)  
“I consent to Deep+ Spa using my personal data for the loyalty programme and related marketing as per the Privacy Policy.” (Checkbox required on signup.)  

## Staff Checklist (Launch)  
- **Train Staff:** Explain programme details, how to enroll clients.  
- **Data Entry:** For WhatsApp bookings, ensure staff enter sales into system to credit points.  
- **Promo Materials:** Display QR code/link for signup; provide referral cards.  
- **Monitor:** Check daily reports of points issuance and redemptions. Address member queries promptly.  

## Feature Matrix (CSV)  

```csv
Feature/Mechanic name,Description,Trigger,Earn rules,Reward types & redemption rules,Eligible services/products,Technical integration,Data required,KPIs to measure,Dev Effort & Priority,Notes/constraints
Points per booking,Earn points on each paid booking,Booking completion (POST /booking/complete),1 point per S$1 spent,Points added to account,All booked services (Su, Jin, ...),Backend booking API hook (after payment),UserID, booking amount,points awarded,Points issued per booking,High / High,Min S$20 receipt to qualify (like Sentosa)【37†L164-L172】
Signup bonus,Welcome points on registration,Successful signup (POST /signup),Fixed bonus (e.g. 500 points),Points credited,All services,N/A (handled in signup API),UserID, signup timestamp,Signup count,Low / High,Consent required【5†L34-L38】
Referral bonus,Points for referring a friend,New user registers with code and books,Referrer +500 pts,Friend +200 pts,Points,N/A,API referral hook,UserID, referral code,points awarded,Referrals count,Medium / High,Limit one use per friend
Points redemption,Convert points to voucher,User redeems via app or counter,Points cost e.g. 1000 pts,SGD50 voucher or free service,All services,Redemption API and voucher generation,UserID, points redeemed,vouchers issued,Medium / Medium,Set redemption rates (TBD)
View balance,Display current points,User opens dashboard,–,Shows points balance,–,Frontend UI (GET /user/{id}/points),UserID,points balance,Dashboard access count,Low / High,N/A
Booking cancel (refund),Revoke points on cancellation,Booking is cancelled,Subtract previously awarded points,Points deduction,All services,POST /booking/cancel,UserID, booking ID,points removed,Cancellation rate impact,Low / Low,Policy: no points if no-show
Daily login bonus,Encourage app engagement,User logs in daily,Grant 5 points per day,Points,–,Daily login event,UserID, login date,Login streak length,Low / Medium,Stackable daily (max 1/day)
Social share,Bonus for sharing on social,User shares referral or promo,10 points per share (max 5/mo),Points,–,Track shared link clicks,UserID, share event count,Shares per user,Low / Low,Prevent abuse via link tracking
Challenge goal,Milestone rewards (badge),Completing set actions,e.g. 5 visits=+300 pts,Points + badge,All services,Backend task tracker,UserID, actions completed,Challenges completed,Medium / Medium,Define specific challenges
Birthday reward,Double points in birthday month,Booking date in birthmonth,2× points on spending,Double points earned,All services,Check DOB field during points calculation,UserID, DOB, booking date,Usage of birthday bonus,Medium / Low,Confirm DOB on signup
```

Please see the attached **`DeepPlus_MVP_matrix.csv`** for the full feature matrix and download link.


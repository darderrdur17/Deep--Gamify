/**
 * Deep+ Rituals — interactive prototype (client-side demo state)
 * Not connected to a backend; illustrates GDD flows from DeepPlus-OnePage-GDD.md
 */

const TIER_ORDER = ["pearl", "jade", "ruby", "diamond"];
const TIER_THRESHOLDS = { pearl: 0, jade: 1000, ruby: 5000, diamond: 10000 };

const STORAGE_KEY = "deepplus-rituals-demo-v1";

const defaultState = () => ({
  pointsBalance: 3200,
  rolling12mo: 3200,
  birthdayMonthActive: false,
  campaignActive: true, // double on Jin
  missions: [
    {
      id: "m01",
      emoji: "💧",
      name: "Hydration Hero",
      desc: "Complete 5× Su (Hydration) facials",
      current: 2,
      target: 5,
      rewardPts: 300,
      badge: "Hydration Hero",
      key: "su",
    },
    {
      id: "m02",
      emoji: "🌿",
      name: "Calm Path",
      desc: "Complete 3× Jin facials this season",
      current: 1,
      target: 3,
      rewardPts: 300,
      badge: "Zen Seeker",
      key: "jin",
    },
    {
      id: "m04",
      emoji: "✨",
      name: "Deep+ Connoisseur",
      desc: "Try all five facials: Su, Jin, Bit, Chung, Yun",
      current: 2,
      target: 5,
      rewardPts: 800,
      badge: "Connoisseur",
      key: "all",
      _visited: "su,jin",
    },
    {
      id: "m05",
      emoji: "🌙",
      name: "Body Duo",
      desc: "Book On and Seon within 90 days",
      current: 0,
      target: 2,
      rewardPts: 300,
      badge: "Balance",
      key: "body",
    },
    {
      id: "m06",
      emoji: "📅",
      name: "Ritual Streak",
      desc: "Book in 3 distinct calendar months in a row",
      current: 1,
      target: 3,
      rewardPts: 300,
      badge: "Steady Glow",
      key: "streak",
    },
  ],
  ledger: [
    { t: Date.now() - 86400000 * 4, label: "Welcome bonus (signup)", delta: 500 },
    { t: Date.now() - 86400000 * 3, label: "Facial — Su · S$168", delta: 168 },
    { t: Date.now() - 86400000 * 2, label: "Retail — Sothys serum · S$86", delta: 172 },
    { t: Date.now() - 86400000, label: "Body — On · S$120", delta: 120 },
  ],
  referralCode: "DEEP-KAYA",
  successfulReferrals: 2,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed, missions: parsed.missions || defaultState().missions };
  } catch {
    return defaultState();
  }
}

function saveState(s) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

let state = loadState();

function tierFromRolling(pts) {
  if (pts >= TIER_THRESHOLDS.diamond) return "diamond";
  if (pts >= TIER_THRESHOLDS.ruby) return "ruby";
  if (pts >= TIER_THRESHOLDS.jade) return "jade";
  return "pearl";
}

function nextTierInfo(tier) {
  const idx = TIER_ORDER.indexOf(tier);
  if (idx < 0 || idx >= TIER_ORDER.length - 1) return { next: null, need: 0, at: TIER_THRESHOLDS.diamond };
  const next = TIER_ORDER[idx + 1];
  return { next, need: TIER_THRESHOLDS[next], at: TIER_THRESHOLDS[TIER_ORDER[idx]] };
}

function floorPoints(amount) {
  return Math.floor(amount);
}

function earnFromSpend(sgd, opts = {}) {
  const { isRetail = false, isJin = false } = opts;
  if (sgd < 20) return { pts: 0, note: "No points under S$20 (demo rule P-02)" };
  let base = sgd;
  if (isRetail) base *= 2; // P-04
  let pts = floorPoints(base);
  if (state.birthdayMonthActive) pts *= 2; // P-03
  else if (state.campaignActive && isJin) pts *= 2; // P-06
  let note = `${pts} pts`;
  if (state.birthdayMonthActive) note += " · birthday 2×";
  else if (state.campaignActive && isJin) note += " · campaign 2× on Jin";
  if (isRetail) note += " · retail 2×";
  return { pts, note };
}

function pushLedger(label, delta) {
  state.ledger.unshift({ t: Date.now(), label, delta });
  if (state.ledger.length > 40) state.ledger.pop();
}

function addPoints(n, label) {
  if (n <= 0) return;
  state.pointsBalance += n;
  state.rolling12mo += n;
  pushLedger(label, n);
}

function spendPoints(n, label) {
  if (n <= 0 || state.pointsBalance < n) return false;
  state.pointsBalance -= n;
  pushLedger(label, -n);
  return true;
}

function recomputeTierBonus(prevRolling, newRolling) {
  const prevTier = tierFromRolling(prevRolling);
  const newTier = tierFromRolling(newRolling);
  if (TIER_ORDER.indexOf(newTier) > TIER_ORDER.indexOf(prevTier)) {
    addPoints(500, `Tier upgrade bonus (${newTier}) · P-11`);
    toast(`You reached ${capitalize(newTier)}! +500 pts`);
  }
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function toast(msg) {
  const w = document.getElementById("toast-wrap");
  if (!w) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  w.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function render() {
  const tier = tierFromRolling(state.rolling12mo);
  const { next, need } = nextTierInfo(tier);
  const progressToNext = next
    ? Math.min(100, ((state.rolling12mo - TIER_THRESHOLDS[tier]) / (need - TIER_THRESHOLDS[tier])) * 100)
    : 100;

  document.getElementById("stat-balance").textContent = state.pointsBalance.toLocaleString();
  document.getElementById("stat-rolling").textContent = state.rolling12mo.toLocaleString();
  document.getElementById("stat-tier").textContent = capitalize(tier);

  const fill = document.getElementById("tier-progress-fill");
  if (fill) fill.style.width = `${Number.isFinite(progressToNext) ? progressToNext : 100}%`;

  const labelNext = document.getElementById("tier-next-label");
  if (labelNext) {
    if (next) {
      labelNext.textContent = `${state.rolling12mo.toLocaleString()} / ${need.toLocaleString()} pts toward ${capitalize(next)}`;
    } else {
      labelNext.textContent = "Maximum tier reached this period";
    }
  }

  TIER_ORDER.forEach((t) => {
    const step = document.querySelector(`.tier-step[data-tier="${t}"]`);
    if (!step) return;
    step.classList.remove("active", "done");
    const curIdx = TIER_ORDER.indexOf(tier);
    const tIdx = TIER_ORDER.indexOf(t);
    if (tIdx < curIdx) step.classList.add("done");
    else if (tIdx === curIdx) step.classList.add("active");
  });

  document.getElementById("refer-code-display").textContent = state.referralCode;
  document.getElementById("refer-count").textContent = String(state.successfulReferrals);

  const bday = document.getElementById("toggle-birthday");
  if (bday) bday.checked = state.birthdayMonthActive;
  const camp = document.getElementById("toggle-campaign");
  if (camp) camp.checked = state.campaignActive;

  renderMissions();
  renderLedger();
  redeemButtons();
  saveState(state);
}

function renderMissions() {
  const root = document.getElementById("mission-list");
  if (!root) return;
  root.innerHTML = state.missions
    .map((m) => {
      const pct = Math.min(100, (m.current / m.target) * 100);
      const done = m.current >= m.target;
      return `
      <div class="mission ${done ? "mission-complete" : ""}" data-id="${m.id}">
        <div class="mission-badge" aria-hidden="true">${m.emoji}</div>
        <div class="mission-body">
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="mission-progress"><span style="width:${pct}%"></span></div>
        </div>
        <div class="mission-meta">
          <div>${m.current} / ${m.target}</div>
          <div style="font-size:0.78rem;color:var(--ink-muted)">+${m.rewardPts} pts</div>
        </div>
      </div>`;
    })
    .join("");
}

function renderLedger() {
  const root = document.getElementById("ledger");
  if (!root) return;
  root.innerHTML = state.ledger
    .map((row) => {
      const date = new Date(row.t);
      const ds = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      const cls = row.delta >= 0 ? "pos" : "neg";
      const sign = row.delta >= 0 ? "+" : "";
      return `
      <div class="ledger-row">
        <div><strong>${ds}</strong> · ${row.label}</div>
        <div class="ledger-amount ${cls}">${sign}${row.delta}</div>
      </div>`;
    })
    .join("");
}

function redeemButtons() {
  [500, 1000, 5000].forEach((cost) => {
    const btn = document.querySelector(`button[data-redeem="${cost}"]`);
    if (btn) btn.disabled = state.pointsBalance < cost;
  });
}

function simulateVisit(service, sgd) {
  const prev = state.rolling12mo;
  const isJin = service === "jin";
  const isRetail = service === "retail";
  const { pts, note } = earnFromSpend(sgd, { isJin, isRetail });
  if (pts === 0) {
    toast(note);
    return;
  }
  addPoints(pts, `${labelService(service)} · S$${sgd} — ${note}`);
  bumpMissions(service);
  recomputeTierBonus(prev, state.rolling12mo);
  toast(`+${pts} pts · ${note}`);
  render();
}

function labelService(s) {
  const map = {
    su: "Facial Su",
    jin: "Facial Jin",
    bit: "Facial Bit",
    chung: "Facial Chung",
    yun: "Facial Yun",
    on: "Body On",
    seon: "Body Seon",
    retail: "Retail Sothys/Davines",
  };
  return map[s] || "Service";
}

function completeMissionIfNeeded(m) {
  if (m.current >= m.target && !m._paid) {
    m._paid = true;
    addPoints(m.rewardPts, `Mission complete: ${m.name} · P-17`);
    toast(`Badge: ${m.badge} · +${m.rewardPts} pts`);
  }
}

function bumpMissions(service) {
  state.missions.forEach((m) => {
    if (m.current >= m.target) return;
    if (m.key === "all") {
      const facials = ["su", "jin", "bit", "chung", "yun"];
      if (facials.includes(service)) {
        const set = new Set(
          (m._visited || "").split(",").filter(Boolean)
        );
        set.add(service);
        m._visited = Array.from(set).join(",");
        m.current = set.size;
      }
    } else if (m.key === "body") {
      if (service === "on" || service === "seon") {
        const set = new Set((m._visited || "").split(",").filter(Boolean));
        set.add(service);
        m._visited = Array.from(set).join(",");
        m.current = set.size;
      }
    } else if (m.key === service) {
      m.current += 1;
    }
    completeMissionIfNeeded(m);
  });
}

function bumpStreakMonth() {
  const m = state.missions.find((x) => x.key === "streak");
  if (!m || m.current >= m.target) return;
  m.current += 1;
  completeMissionIfNeeded(m);
}

function init() {
  document.getElementById("btn-book")?.addEventListener("click", () => {
    document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll("[data-simulate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-simulate");
      const sgd = Number(btn.getAttribute("data-sgd") || "150");
      simulateVisit(service, sgd);
    });
  });

  document.querySelectorAll("[data-redeem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cost = Number(btn.getAttribute("data-redeem"));
      const label = btn.getAttribute("data-label") || "Redemption";
      if (!spendPoints(cost, `${label} · D-01`)) {
        toast("Not enough points");
        return;
      }
      toast(`Voucher issued · −${cost} pts`);
      render();
    });
  });

  document.getElementById("copy-refer")?.addEventListener("click", async () => {
    const code = state.referralCode;
    try {
      await navigator.clipboard.writeText(code);
      toast("Referral code copied");
    } catch {
      toast(code);
    }
  });

  document.getElementById("toggle-birthday")?.addEventListener("change", (e) => {
    state.birthdayMonthActive = e.target.checked;
    render();
    toast(state.birthdayMonthActive ? "Birthday month: 2× points on spend" : "Birthday 2× off");
  });

  document.getElementById("toggle-campaign")?.addEventListener("change", (e) => {
    state.campaignActive = e.target.checked;
    render();
    toast(state.campaignActive ? "Campaign on: 2× on Jin" : "Campaign off");
  });

  document.getElementById("btn-streak-demo")?.addEventListener("click", () => {
    const prev = state.rolling12mo;
    bumpStreakMonth();
    toast("Recorded a booking in a new calendar month (demo)");
    recomputeTierBonus(prev, state.rolling12mo);
    render();
  });

  document.getElementById("btn-reset-demo")?.addEventListener("click", () => {
    if (confirm("Reset demo progress to defaults?")) {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      render();
      toast("Demo reset");
    }
  });

  render();
}

document.addEventListener("DOMContentLoaded", init);



/* ---------- State ---------- */
const state = {
  student: { name: "", cls: "", section: "", roll: "", house: "" },
  step: 1,
  viewYear: new Date().getFullYear(),
  viewMonth: new Date().getMonth(),
  selectedDate: null,
  searchTerm: "",
  events: {}, // "YYYY-MM-DD" -> [event]
};

const TYPE_META = {
  assignment:  { icon: "📘", label: "Assignment",  dot: "d-assignment" },
  test:        { icon: "📝", label: "Test",         dot: "d-test" },
  competition: { icon: "🏆", label: "Competition",  dot: "d-competition" },
  event:       { icon: "🎉", label: "Event",        dot: "d-event" },
  notice:      { icon: "📢", label: "Notice",       dot: "d-notice" },
  library:     { icon: "📚", label: "Library",      dot: "d-library" },
};

/* ---------- Placeholder data (relative to today so demo always looks alive) ---------- */
function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function dayOffset(n) { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); }

function seedEvents() {
  const add = (dateKey, ev) => { (state.events[dateKey] = state.events[dateKey] || []).push(ev); };
  add(dayOffset(0), { type: "assignment", title: "Math Worksheet — Quadratic Equations", detail: "Chapter 4, Q1–Q15. Submit to Mrs. Rao.", priority: "high", time: "Due 4:00 PM" });
  add(dayOffset(0), { type: "notice", title: "Uniform inspection tomorrow", detail: "Full uniform with ID card mandatory.", priority: "medium", time: "All day" });
  add(dayOffset(0), { type: "library", title: "Return: 'Wings of Fire'", detail: "Issued 14 days ago — due today.", priority: "medium", time: "Before 3:30 PM" });
  add(dayOffset(1), { type: "test", title: "Science Unit Test — Light & Reflection", detail: "Chapters 10–11. 25 marks.", priority: "high", time: "9:00 AM" });
  add(dayOffset(1), { type: "assignment", title: "English Essay — 'My Role Model'", detail: "500 words, handwritten.", priority: "medium", time: "Due 2:00 PM" });
  add(dayOffset(2), { type: "competition", title: "Inter-House Science Quiz", detail: "Auditorium. 2 members per house.", priority: "high", time: "11:30 AM" });
  add(dayOffset(3), { type: "event", title: "Annual Sports Day Practice", detail: "March-past drill on main ground.", priority: "low", time: "3:30 PM" });
  add(dayOffset(4), { type: "assignment", title: "History Map Work — Mughal Empire", detail: "Outline map of India, mark key cities.", priority: "medium", time: "Due 10:00 AM" });
  add(dayOffset(5), { type: "notice", title: "PTM scheduled", detail: "Parent-Teacher Meeting, slots 9 AM – 12 PM.", priority: "high", time: "All day" });
  add(dayOffset(6), { type: "event", title: "Art Club Exhibition", detail: "Room 204 — open to all classes.", priority: "low", time: "1:00 PM" });
  add(dayOffset(8), { type: "test", title: "Maths Weekly Quiz", detail: "Mental math + algebra basics.", priority: "medium", time: "8:45 AM" });
  add(dayOffset(9), { type: "library", title: "Pick up reserved book: 'The Alchemist'", detail: "Reserved copy held for 2 days.", priority: "low", time: "Lunch break" });
  add(dayOffset(11), { type: "competition", title: "District Debate Championship", detail: "Topic: 'AI in Classrooms'. Venue: Town Hall.", priority: "high", time: "10:00 AM" });
  add(dayOffset(13), { type: "event", title: "Founders' Day Celebration", detail: "Cultural performances, half day.", priority: "medium", time: "9:00 AM" });
  add(dayOffset(-2), { type: "assignment", title: "Geography Worksheet — Rivers of India", detail: "Completed & submitted.", priority: "low", time: "Done" });
  add(dayOffset(-1), { type: "notice", title: "Bus route 7 timing change", detail: "Pickup 10 minutes earlier from Monday.", priority: "medium", time: "All day" });
}

const NOTICES = [
  { title: "Uniform inspection", cat: "Discipline", priority: "medium", date: dayOffset(0), preview: "Full uniform with ID card mandatory for all classes during morning assembly." },
  { title: "PTM scheduled", cat: "Academics", priority: "high", date: dayOffset(5), preview: "Parent-Teacher Meeting this week. Slot bookings open via class teachers." },
  { title: "Bus route 7 timing change", cat: "Transport", priority: "medium", date: dayOffset(-1), preview: "Pickup will be 10 minutes earlier starting Monday. Please plan accordingly." },
  { title: "Science lab safety drill", cat: "Safety", priority: "low", date: dayOffset(3), preview: "Mandatory safety walkthrough for classes 8–10 before practical exams." },
  { title: "Fee payment reminder", cat: "Accounts", priority: "high", date: dayOffset(4), preview: "Term 2 fee window closes this Friday. Online payment preferred." },
  { title: "Winter timings begin", cat: "General", priority: "low", date: dayOffset(7), preview: "School will start 30 minutes later from next week onwards." },
];

const COMPETITIONS = [
  { title: "Inter-House Science Quiz", date: dayOffset(2), venue: "Auditorium", eligibility: "Classes 6–10", reg: "Open till tomorrow", tip: "Revise NCERT diagrams — 40% of questions are visual rounds." },
  { title: "District Debate Championship", date: dayOffset(11), venue: "Town Hall", eligibility: "Classes 8–12", reg: "Closes in 5 days", tip: "Prepare both FOR and AGAINST — sides are assigned on the spot." },
  { title: "Math Olympiad (School Round)", date: dayOffset(16), venue: "Room 101–104", eligibility: "All classes", reg: "Open", tip: "Practice previous-year papers; focus on number theory." },
  { title: "Annual Art Contest", date: dayOffset(20), venue: "Art Block", eligibility: "All classes", reg: "Open", tip: "Theme is 'Future Cities' — sketch 2–3 drafts before the final." },
];

const LIBRARY_ISSUED = [
  { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", due: dayOffset(0), progress: 82 },
  { title: "The Alchemist", author: "Paulo Coelho", due: dayOffset(9), progress: 35 },
  { title: "A Brief History of Time", author: "Stephen Hawking", due: dayOffset(12), progress: 10 },
];
const LIBRARY_RECO = [
  { title: "Sapiens (Young Readers)", author: "Yuval Noah Harari", why: "Because you enjoyed history titles" },
  { title: "The Martian", author: "Andy Weir", why: "Matches your science reading streak" },
  { title: "Malgudi Days", author: "R.K. Narayan", why: "Popular with your class this month" },
];

/* ---------- Screen navigation ---------- */
function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}
function showWelcome() { switchScreen("screen-welcome"); }
function showOnboarding() { switchScreen("screen-onboarding"); renderStep(); }
function showLoading() {
  switchScreen("screen-loading");
  const msgs = ["Building your school workspace...", "Loading calendar...", "Preparing AI assistant...", "Organizing assignments...", "Analyzing notices...", "Almost ready..."];
  const msgEl = document.getElementById("loading-msg");
  const barEl = document.getElementById("loading-progress");
  let i = 0;
  barEl.style.width = "8%";
  const t = setInterval(() => {
    i++;
    if (i < msgs.length) {
      msgEl.textContent = msgs[i];
      barEl.style.width = `${8 + (i / (msgs.length - 1)) * 92}%`;
    } else {
      clearInterval(t);
      showDashboard();
    }
  }, 700);
}
function showDashboard() {
  switchScreen("screen-app");
  updateDashboard();
  renderCalendar();
  renderInsights();
  renderNotices();
  renderCompetitions();
  renderLibrary();
}
function showView(name) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${name}`).classList.add("active");
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  window.scrollTo(0, 0);
}

/* ---------- Onboarding ---------- */
const STEPS = 5;
function renderStep() {
  document.querySelectorAll(".onboard-step").forEach(s => s.classList.toggle("active", +s.dataset.step === state.step));
  document.getElementById("onboard-progress").style.width = `${(state.step / STEPS) * 100}%`;
  document.getElementById("step-label").textContent = `Step ${state.step} of ${STEPS}`;
  document.getElementById("btn-back").style.visibility = state.step === 1 ? "hidden" : "visible";
  document.getElementById("btn-next").textContent = state.step === STEPS ? "Finish ✓" : "Continue →";
}
function nextStep() {
  const s = state.student;
  if (state.step === 1) { s.name = document.getElementById("in-name").value.trim(); if (!s.name) return shake("in-name"); }
  if (state.step === 2 && !s.cls) return;
  if (state.step === 3 && !s.section) return;
  if (state.step === 4) { s.roll = document.getElementById("in-roll").value.trim(); if (!s.roll) return shake("in-roll"); }
  if (state.step === 5) { if (!s.house) return; return showLoading(); }
  state.step++;
  renderStep();
}
function previousStep() { if (state.step > 1) { state.step--; renderStep(); } }
function shake(id) {
  const el = document.getElementById(id);
  el.style.borderColor = "var(--danger)";
  setTimeout(() => (el.style.borderColor = ""), 900);
  el.focus();
}
function buildChips(containerId, options, key) {
  const el = document.getElementById(containerId);
  el.innerHTML = options.map(o => `<button class="chip" data-v="${o}">${o}</button>`).join("");
  el.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
    el.querySelectorAll(".chip").forEach(x => x.classList.remove("selected"));
    c.classList.add("selected");
    state.student[key] = c.dataset.v;
  }));
}

/* ---------- Dashboard ---------- */
function updateDashboard() {
  const s = state.student;
  const initial = (s.name || "S").charAt(0).toUpperCase();
  document.getElementById("nav-avatar").textContent = initial;
  document.getElementById("profile-avatar").textContent = initial;
  document.getElementById("profile-name").textContent = s.name || "Student";
  document.getElementById("profile-meta").textContent = `Class ${s.cls || "—"}-${s.section || "—"} · Roll ${s.roll || "—"}`;
  document.getElementById("profile-house").textContent = `${s.house || "—"} House`;
  document.getElementById("today-chip").textContent = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

  // Today's snapshot
  const todays = state.events[iso(new Date())] || [];
  document.getElementById("today-snapshot").innerHTML = todays.length
    ? todays.map(e => `<li><span>${TYPE_META[e.type].icon}</span><span><b>${e.title}</b><br><span class="muted small">${e.time}</span></span></li>`).join("")
    : `<li class="muted">Nothing scheduled today. Breathe easy 🌿</li>`;

  // Announcements
  document.getElementById("announcements-list").innerHTML = NOTICES.slice(0, 3)
    .map(n => `<li><span>📢</span><span>${n.title}<span class="when">${fmtShort(n.date)}</span></span></li>`).join("");

  // Deadlines
  const upcoming = [];
  Object.keys(state.events).sort().forEach(k => {
    if (k >= iso(new Date())) state.events[k].forEach(e => { if (e.type === "assignment" || e.type === "test" || e.type === "library") upcoming.push({ ...e, date: k }); });
  });
  document.getElementById("deadlines-list").innerHTML = upcoming.slice(0, 5)
    .map(e => `<li><span>${TYPE_META[e.type].icon}</span><span>${e.title}<span class="when">${fmtShort(e.date)} · ${e.time}</span></span></li>`).join("");

  // Settings profile
  document.getElementById("settings-profile").innerHTML =
    `<p class="kv"><b>Name:</b> ${s.name}</p><p class="kv"><b>Class:</b> ${s.cls}-${s.section}</p><p class="kv"><b>Roll No:</b> ${s.roll}</p><p class="kv"><b>House:</b> ${s.house}</p>`;
}

function fmtShort(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

/* ---------- Calendar ---------- */
function renderCalendar() {
  const y = state.viewYear, m = state.viewMonth;
  document.getElementById("cal-month-label").textContent =
    new Date(y, m, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const grid = document.getElementById("cal-grid");
  const firstDow = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const todayKey = iso(new Date());
  let html = "";
  for (let i = 0; i < firstDow; i++) html += `<div class="cal-cell empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const evs = state.events[key] || [];
    const matches = !state.searchTerm || evs.some(e => e.title.toLowerCase().includes(state.searchTerm));
    const cls = [
      "cal-cell",
      key === todayKey ? "today" : "",
      key === state.selectedDate ? "selected" : "",
      state.searchTerm && !matches ? "dimmed-search" : "",
    ].join(" ");
    const dots = evs.slice(0, 4).map(e => `<span class="dot ${TYPE_META[e.type].dot}" title="${TYPE_META[e.type].label}"></span>`).join("");
    html += `<button class="${cls}" onclick="selectDate('${key}')"><span class="cal-num">${d}</span><span class="cal-dots">${dots}</span></button>`;
  }
  grid.innerHTML = html;
}
function nextMonth() { state.viewMonth++; if (state.viewMonth > 11) { state.viewMonth = 0; state.viewYear++; } renderCalendar(); }
function previousMonth() { state.viewMonth--; if (state.viewMonth < 0) { state.viewMonth = 11; state.viewYear--; } renderCalendar(); }
function goToday() {
  const n = new Date();
  state.viewYear = n.getFullYear(); state.viewMonth = n.getMonth();
  renderCalendar();
}
function searchCalendar(term) { state.searchTerm = term.trim().toLowerCase(); renderCalendar(); }

/* ---------- Day drawer ---------- */
function selectDate(key) { state.selectedDate = key; renderCalendar(); openDayDrawer(key); }
function openDayDrawer(key) {
  const [y, m, d] = key.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  document.getElementById("drawer-date").textContent = dateObj.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const evs = state.events[key] || [];
  document.getElementById("drawer-sub").textContent = evs.length ? `${evs.length} item${evs.length > 1 ? "s" : ""} scheduled` : "Free day";
  document.getElementById("drawer-body").innerHTML = evs.length
    ? evs.map((e, i) => `
      <div class="event-card" id="ev-${key}-${i}">
        <span class="event-icon">${TYPE_META[e.type].icon}</span>
        <div>
          <h5>${e.title}</h5>
          <p>${e.detail}</p>
          <p class="small" style="margin-top:4px">🕐 ${e.time}</p>
          <span class="badge ${e.priority}">${e.priority.toUpperCase()} PRIORITY</span>
        </div>
      </div>`).join("")
    : `<div class="empty-day"><span class="em">🌿</span>Nothing scheduled.<br>A perfect day to get ahead or rest!</div>`;
  document.getElementById("btn-ask-day").onclick = () => { closeDayDrawer(); openAI(`What do I have on ${dateObj.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}?`, key); };
  document.getElementById("day-drawer").classList.add("open");
  document.getElementById("drawer-overlay").classList.add("open");
}
function closeDayDrawer() {
  document.getElementById("day-drawer").classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("open");
  state.selectedDate = null;
  renderCalendar();
}
function markTasksComplete() {
  document.querySelectorAll("#drawer-body .event-card").forEach(c => c.classList.add("done"));
}

/* ---------- Quick Insights ---------- */
function renderInsights() {
  const week = [];
  for (let i = 0; i <= 6; i++) week.push(...(state.events[dayOffset(i)] || []));
  const count = t => week.filter(e => e.type === t).length;
  const insights = [
    { em: "🔥", text: `${count("assignment")} assignments due this week` },
    { em: "🏆", text: `Competition in 2 days` },
    { em: "📚", text: `Library book due ${LIBRARY_ISSUED[0].due === iso(new Date()) ? "today" : "soon"}` },
    { em: "📢", text: `${count("notice")} new notices` },
    { em: "✅", text: `Attendance 94%` },
  ];
  document.getElementById("insights-list").innerHTML =
    insights.map(i => `<div class="insight"><span class="em">${i.em}</span>${i.text}</div>`).join("");
}

/* ---------- AI Assistant (simulated) ---------- */
function openAI(question, dateKey) {
  showView("dashboard");
  document.getElementById("ai-suggested").classList.add("hidden");
  document.getElementById("ai-chat").classList.remove("hidden");
  document.getElementById("ai-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (question) { addBubble(question, "user"); aiRespond(question, dateKey); }
  else document.getElementById("chat-input").focus();
}
function closeAI() {
  document.getElementById("ai-chat").classList.add("hidden");
  document.getElementById("ai-suggested").classList.remove("hidden");
  document.getElementById("chat-scroll").innerHTML = "";
}
function sendAI() {
  const input = document.getElementById("chat-input");
  const q = input.value.trim();
  if (!q) return;
  input.value = "";
  addBubble(q, "user");
  aiRespond(q);
}
function addBubble(text, who) {
  const el = document.createElement("div");
  el.className = `bubble ${who}`;
  el.innerHTML = text;
  const scroll = document.getElementById("chat-scroll");
  scroll.appendChild(el);
  scroll.scrollTop = scroll.scrollHeight;
  return el;
}
async function aiRespond(q) {

    const typing = addBubble(
        `<span class="typing"><i></i><i></i><i></i></span>`,
        "ai"
    );

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: q
            })
        });

        const data = await response.json();

        typing.innerHTML = data.answer;

    } catch (error) {

        typing.innerHTML = "⚠️ Unable to connect to Campus Companion AI.";

        console.error(error);

    }

    const scroll = document.getElementById("chat-scroll");
    scroll.scrollTop = scroll.scrollHeight;
}
function listDay(key) {
  const evs = state.events[key] || [];
  if (!evs.length) return "You have a <b>free day</b> — a great chance to revise or read ahead! 🌿";
  return evs.map(e => `${TYPE_META[e.type].icon} <b>${e.title}</b> — ${e.time}`).join("<br>");
}


/* ---------- Pages ---------- */
function renderNotices() {
  document.getElementById("notices-grid").innerHTML = NOTICES.map((n, i) => `
    <div class="card">
      <span class="notice-cat">${n.cat}</span>
      <h4>${n.title}</h4>
      <p>${n.preview}</p>
      <div class="meta-row">
        <span>🗓 ${fmtShort(n.date)}</span>
        <span class="badge ${n.priority}">${n.priority.toUpperCase()}</span>
      </div>
      <div id="notice-sum-${i}"></div>
      <button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="summarizeNotice(${i})">✨ AI Summary</button>
    </div>`).join("");
}
function summarizeNotice(i) {
  const box = document.getElementById(`notice-sum-${i}`);
  box.innerHTML = `<div class="shimmer"></div><div class="shimmer" style="width:70%"></div>`;
  setTimeout(() => {
    box.innerHTML = `<p class="small" style="margin-top:10px;background:#EFF6FF;border-radius:12px;padding:10px 12px;color:var(--primary);font-weight:500">✨ TL;DR: ${NOTICES[i].preview.split(".")[0]}. Action: note the date & inform parents if needed.</p>`;
  }, 1100);
}
function renderCompetitions() {
  document.getElementById("competitions-grid").innerHTML = COMPETITIONS.map(c => `
    <div class="card">
      <span class="notice-cat">Competition</span>
      <h4>🏆 ${c.title}</h4>
      <p class="kv"><b>Date:</b> ${fmtShort(c.date)}</p>
      <p class="kv"><b>Venue:</b> ${c.venue}</p>
      <p class="kv"><b>Eligibility:</b> ${c.eligibility}</p>
      <p class="kv"><b>Registration:</b> ${c.reg}</p>
      <p class="small" style="margin-top:12px;background:#F5F3FF;border-radius:12px;padding:10px 12px;color:var(--purple);font-weight:500">✨ AI Tip: ${c.tip}</p>
    </div>`).join("");
}
function renderLibrary() {
  document.getElementById("library-issued").innerHTML = LIBRARY_ISSUED.map(b => `
    <div class="card">
      <h4>📖 ${b.title}</h4>
      <p>${b.author}</p>
      <p class="kv"><b>Due:</b> ${fmtShort(b.due)}</p>
      <div class="bar" style="margin-top:12px"><div class="bar-fill" style="width:${b.progress}%;background:linear-gradient(90deg,var(--primary),var(--primary-soft))"></div></div>
      <p class="small muted" style="margin-top:6px">${b.progress}% read</p>
    </div>`).join("");
  document.getElementById("library-reco").innerHTML = LIBRARY_RECO.map(b => `
    <div class="card">
      <h4>✨ ${b.title}</h4>
      <p>${b.author}</p>
      <p class="small" style="margin-top:10px;background:#F0FDFA;border-radius:12px;padding:10px 12px;color:var(--teal);font-weight:500">${b.why}</p>
    </div>`).join("");
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  seedEvents();
  buildChips("chips-class", ["6", "7", "8", "9", "10", "11", "12"], "cls");
  buildChips("chips-section", ["A", "B", "C", "D"], "section");
  buildChips("chips-house", ["Ruby", "Sapphire", "Emerald", "Topaz"], "house");
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeDayDrawer(); });
});

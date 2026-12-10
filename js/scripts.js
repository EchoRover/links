// ============================================================
// SEM 5 (Year 3 Sem 1) — Aug 2026 onward · ACTIVE
// URLs added as courses come online.
// ============================================================
const linksData = {
  general: {
    ERP: "https://iitdadierp.iitd.ac.in/student/login",
    Teams: "https://teams.microsoft.com/",
    Outlook: "https://outlook.office.com/",
    Blackboard: "https://iida.blackboard.com/ultra/course",
    Website: "https://iitdabudhabi.ac.ae/",
    Faculty: "https://iitdabudhabi.ac.ae/faculty",
    Bus: "/pages/bus.html",
    "Acd Cal": "https://iitdabudhabi.ac.ae/uploaded_files/AcademicCalendar-2026-27Sem1.pdf",
    // The 7 Sep 2026 revision, served from this repo (every sheet lives
    // in data/timetables/, named by the date in its own footer). The
    // institute page (iitdabudhabi.ac.ae/timetable) still serves an older
    // version, so linking upstream would contradict the class card.
    // Swap back to the official URL once they publish the current one.
    TimeTable: "/data/timetables/2026-09-08-year3-sem5-btech-cse.pdf",
  },

  // Built from data/linkcs/courses.json via js/gen/data.js. The pill label
  // is COMPUTED as "CODE (short)", so renaming a course is a one-word edit in
  // the JSON and the timetable, the class cards and these pills all follow.
  // A course with nothing published yet shows just its Blackboard link rather
  // than a row of dead ones, which is a property of the data, not of this file.
  courses: Object.fromEntries(
    Object.entries(window.DATA.courses).map(([code, c]) => [
      window.courseLabel(code),
      c.links,
    ])
  ),
};

// ============================================================
// SEM 4 (Year 2 Sem 2) — Jan-May 2026 · PRESERVED
// ============================================================
const linksDataSem4 = {
  general: {
    ERP: "https://iitdadierp.iitd.ac.in/student/login",
    Teams: "https://teams.microsoft.com/",
    Outlook: "https://outlook.office.com/",
    Blackboard: "https://iida.blackboard.com/ultra/course",
    Website: "https://iitdabudhabi.ac.ae/",
    "Acd Cal":
      "https://iitdabudhabi.ac.ae/uploaded_files/AcademicCalendar-AY2025-2026Sem2.pdf",
    TimeTable:
      "https://iitdabudhabi.ac.ae/uploaded_files/semseter-schedule/B.Tech%20CSE%20-%20Semester%204%20-%20V4-2025-20.pdf",
  },

  courses: {
    "ACOL216 (Comp Arch)": {
      Lectures: "https://lcs2-iitd.github.io/ACOL216-2502/lectures/",
      Tutorials: "https://lcs2-iitd.github.io/ACOL216-2502/tutorials/",
      "Daily Quiz": "https://lcs2-iitd.github.io/ACOL216-2502/quiz/",
      Assignments: "https://lcs2-iitd.github.io/ACOL216-2502/assignments/",
      Materials: "https://lcs2-iitd.github.io/ACOL216-2502/materials/",
      "Course Page": "http://lcs2.in/acol216",
      Blackboard: "https://iida.blackboard.com/ultra/courses/_102_1/outline",
    },

    "ACOL226 (Prog Lang)": {
      "Part 1 lectures":
        "https://piazza.com/iitdabudhabi.ac.ae/spring2026/acol226/resources",
      "Part 2 lectures":
        "https://github.com/kumarmadhukar/kumarmadhukar.github.io/tree/master/courses/pl-holi26",
      Blackboard: "https://iida.blackboard.com/ultra/courses/_103_1/outline",
      Piazza: "https://piazza.com/class/mkl7p555i3l4c6#",
    },
    "AAIL100 (Data Sci)": {
      Lectures:
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2026/AAIL100/slides.html",
      Labs: "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2026/AAIL100/lab.html",
      "Quiz/Homework":
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2026/AAIL100/quiz.html",

      "Course Page":
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2026/AAIL100/",
      Gradescope: "https://www.gradescope.com/courses/1227694",
      Piazza: "https://piazza.com/class/mkeyrkxjpbxnh",
      Blackboard: "https://iida.blackboard.com/ultra/courses/_105_1/outline",
    },
    "ACOP290 (Design Prac)": {
      Blackboard: "https://iida.blackboard.com/ultra/courses/_104_1/outline",
    },
    "AHUL213 (Macro Econ)": {
      Notes:
        "https://drive.google.com/drive/folders/1VYl6McAKfkJDZSQdlb_vN-aDjYnfkAPy",
      "Topics for Minor": "/extras/topics-ahul.html",
      Blackboard: "https://iida.blackboard.com/ultra/courses/_110_1/outline",
      "Course Page":
        "https://jayanjthomas.wordpress.com/teaching/macroeconomics-for-undergraduates/",
    },
    // "AHUL231 (Intro Lit)": {
    //   "Course Page": "",
    //   "Piazza": ""
    // },
  },
};

// Per-course metadata. Each course gets editorial treatment:
// title (short display), subtitle (descriptive tagline), dept, credits, LTP.
// COURSE_META comes from data/linkcs/courses.json via js/gen/data.js.
// It used to live here as a third, independent list of course names, which
// is how ACOL333 ended up called "Principles of AI" in one file and
// "Artificial Intelligence" in another, and how ACOL331 ended up missing
// from it entirely and rendering a card with no credits.

function renderLinks1(thing, data) {
  const container = document.querySelector(thing);
  if (!container) return;

  for (const [course, resources] of Object.entries(data)) {
    const match = course.match(/^(\S+)(?:\s*\((.+)\))?$/);
    const code = match ? match[1] : course;
    const prefix = code.slice(0, 4).toUpperCase();
    const meta = COURSE_META[code] || {};
    const title = meta.title || (match && match[2]) || course;
    const subtitle = meta.subtitle || "";
    const dept = meta.dept || "";

    const box = document.createElement("article");
    box.className = "box";
    box.dataset.prefix = prefix;

    const h1 = document.createElement("h1");
    h1.className = "course-h1-sr";
    h1.textContent = `${code} — ${title}`;
    box.appendChild(h1);

    // Editorial course header — code chip, dept label, drop-cap title, subtitle
    const firstLetter = title.charAt(0);
    const restOfTitle = title.slice(1);
    const header = document.createElement("div");
    header.className = "course-header";
    header.innerHTML = `
      <div class="course-top">
        <span class="course-chip">${code}</span>
        <span class="course-meta-inline">
          ${meta.ltp ? `<span class="course-ltp">${meta.ltp}</span>` : ""}
          ${meta.credits ? `<span class="course-credits">${meta.credits}</span>` : ""}
        </span>
      </div>
      <h2 class="course-name"><span class="course-firstletter">${firstLetter}</span>${restOfTitle}</h2>
    `;
    box.appendChild(header);

    const linksGrid = document.createElement("div");
    linksGrid.className = "course-links";
    for (const [n, val] of Object.entries(resources)) {
      // A link is either a plain URL, or {url, hidden} for one that should
      // work but not be advertised. A hidden link keeps its slot in the row,
      // so the tap target stays exactly where it is.
      const url = typeof val === "string" ? val : val.url;
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      if (typeof val === "object" && val.hidden) link.className = "link-hidden";
      link.innerHTML = `<span class="link-bullet"></span><span class="link-label">${n}</span><svg class="link-arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      linksGrid.appendChild(link);
    }
    box.appendChild(linksGrid);

    container.appendChild(box);
  }
}

// ====== Render Updates ======

// ====== Updates Data ======
const updatesData = [];

// ====== Helper to Add Update ======
function addUpdate(category, text, expiry) {
  updatesData.push([category, text, expiry]);
}

// Rich update rendering: each item gets a date box (day-of-week · DD MMM)
// + course code + event text. Falls back to the old two-column format
// when the text doesn't follow "CODE: event, DD/MM/YYYY".
function renderUpdates() {
  const now = new Date();
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const grouped = {};
  updatesData.forEach(([category, text, expiry]) => {
    if (!grouped[category]) grouped[category] = [];
    grouped[category].push([text, expiry]);
  });

  for (const [category, items] of Object.entries(grouped)) {
    items.sort((a, b) => new Date(a[1]) - new Date(b[1]));
    const container = document.getElementById(category + "-box");
    if (!container) continue;

    items.forEach(([text, expiry]) => {
      const parts = String(expiry).split("-").map(Number);
      if (parts.length !== 3) return;
      const [y, m, d] = parts;
      const expiryExclusive = new Date(y, m - 1, d + 1, 0, 0, 0, 0);
      if (now >= expiryExclusive) return;

      const dateObj = new Date(y, m - 1, d);
      const dow = DOW[dateObj.getDay()];
      const mon = MON[dateObj.getMonth()];

      // Parse "CODE: event, DD/MM/YYYY" → { code, event }
      const lastComma = text.lastIndexOf(",");
      const head = lastComma >= 0 ? text.slice(0, lastComma) : text;
      const colon = head.indexOf(":");
      const code = colon >= 0 ? head.slice(0, colon).trim() : "";
      const event = colon >= 0 ? head.slice(colon + 1).trim() : head.trim();

      // A div, not an anchor: these rows have nowhere to go, and an
      // <a href="#"> invites a tap that does nothing.
      const row = document.createElement("div");
      row.className = "upd-row";

      const dateBox = document.createElement("div");
      dateBox.className = "upd-date";
      dateBox.innerHTML = `
        <span class="upd-dow">${dow}</span>
        <span class="upd-day">${String(d).padStart(2, "0")}</span>
        <span class="upd-mon">${mon}</span>
      `;
      row.appendChild(dateBox);

      const body = document.createElement("div");
      body.className = "upd-body";
      if (code) {
        const codeEl = document.createElement("span");
        codeEl.className = "upd-code";
        codeEl.textContent = code;
        body.appendChild(codeEl);
      }
      const eventEl = document.createElement("span");
      eventEl.className = "upd-event";
      eventEl.textContent = event;
      body.appendChild(eventEl);
      row.appendChild(body);

      // The Question Prediction Machine for the tut quiz.
      if (code === "ACOL351" && /tutorial quiz/i.test(event)) {
        const bet = document.createElement("a");
        bet.className = "upd-bet";
        bet.href = "/predict";
        bet.setAttribute("aria-label", "Predict the quiz questions");
        bet.textContent = "⚄";
        row.appendChild(bet);
      }

      container.appendChild(row);
    });
  }
}

const toggleBtn = document.getElementById("theme-toggle");

// The starting theme is set by theme-init.js in <head> (and held dark by
// halloween-init.js during Halloween week), so it is not re-applied here.

toggleBtn.addEventListener("click", () => {
  const theme = document.documentElement.getAttribute("data-theme");
  const newTheme = theme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// Set initial icon

addUpdate("quizzes", "There are exams next week!", "2025-10-16");
addUpdate(
  "assignments",
  "ACOL106: Programming assignment 4, 12/10/2025",
  "2025-10-12",
);
addUpdate(
  "assignments",
  "ACOL106: Programming assignment 5, 2/11/2025",
  "2025-11-2",
);
addUpdate(
  "assignments",
  "AGRL112: Assignment 6 (RMQ), 11/10/2025",
  "2025-10-11",
);
addUpdate(
  "assignments",
  "AGRL112: Assignment 7 (Systems), 25/10/2025",
  "2025-10-25",
);
addUpdate(
  "assignments",
  "ACOL106: Comprehension Quiz 07, 14/10/2025",
  "2025-10-14",
);
addUpdate(
  "assignments",
  "ACOL215: 8bit display submission before diwali, 17/10/2025",
  "2025-10-21",
);
addUpdate("assignments", "ACOL215: Assignment 1, 27/10/2025", "2025-10-27");

addUpdate("assignments", "ACOL215: Lab Assignment, 20/11/2025", "2025-11-20");

addUpdate("quizzes", "ACOL215: Theory Quiz, 24/11/2025", "2025-11-24");

addUpdate("quizzes", "ACOL215: Theory Quiz, 8/12/2025", "2025-12-8");

addUpdate("quizzes", "ACOL106: Theory Quiz Regular, 20/11/2025", "2025-11-20");

addUpdate("quizzes", "AMTL106: Theory Quiz Topic 14, 19/11/2025", "2025-11-19");

addUpdate("quizzes", "AENL100: Quiz, 21/11/2025", "2025-11-21");

addUpdate("assignments", "AENL100: Group AI Project, 12/12/2025", "2025-12-12");
addUpdate(
  "assignments",
  "AMTL106: Group Project (est. date), 27/11/2025",
  "2025-11-30",
);

addUpdate("assignments", "AGRL112: Robotics, 23/11/2025", "2025-11-23");
addUpdate("assignments", "AGRL112: Error codes, 30/11/2025", "2025-11-30");
addUpdate(
  "assignments",
  "ACOL106: Programming Assignment 6, 23/11/2025",
  "2025-11-23",
);
addUpdate(
  "assignments",
  "ACOL106: Comprehension Quiz, 19/11/2025",
  "2025-11-19",
);

addUpdate("quizzes", "ACOL226: Quiz 1, 11/02/2026", "2026-2-11");
addUpdate("quizzes", "ACOL216: Quiz 1, 13/02/2026", "2026-2-13");

addUpdate("quizzes", "ACOL226: Quiz 2, 11/03/2026", "2026-3-11");
// addUpdate("quizzes", "ACOL226: Quiz 3, 06/05/2026", "2026-5-6");

addUpdate("assignments", "AHUL213: Term Paper, 15/05/2026", "2026-5-15");
addUpdate("assignments", "ACOP290: Part 1 viva, 16/05/2026", "2026-5-16");
addUpdate("assignments", "ACOP290: Part 2 dev complete, 25/05/2026", "2026-5-25");
addUpdate("assignments", "ACOP290: Part 2 demo, 26/05/2026", "2026-5-26");

addUpdate("quizzes", "AAIL100: Quiz (MLR Theory + Lab-9), 12/05/2026", "2026-5-12");
addUpdate("quizzes", "ACOL216: Quiz 3 (Pipelining), 15/05/2026", "2026-5-15");

// ============================================================
// SEM 5 (Year 3 Sem 1) — real entries go here as they drop
// ============================================================

// The two C lab exams. No time or room here on purpose: the notice said
// "regular lab timings and venue", and both dates land on an ACOL331 lab
// block anyway (Thu 10 Sep 15:30-17:20, Wed 16 Sep 08:00-09:50, M3-0-004),
// so the class card and the week grid already answer that.
addUpdate("quizzes", "ACOL331: OS C lab exam 1, 10/09/2026", "2026-09-10");
addUpdate("quizzes", "ACOL331: OS C lab exam 2, 16/09/2026", "2026-09-16");

addUpdate("quizzes", "AHUL261: Psychology quiz, 08/09/2026", "2026-09-08");

// In the Thu 15:30-17:20 ACOL331 lab block, M3-0-004.
addUpdate("quizzes", "ACOL331: OS lab 1 exam, 08/10/2026", "2026-10-08");

addUpdate("assignments", "ACOL333: AI assignment 1, 12/10/2026", "2026-10-12");
addUpdate("assignments", "AGRL130: Value proposition (FAB table + personas), 12/10/2026", "2026-10-12");
addUpdate("assignments", "ACOL333: AI assignment 2 (adversarial search), 09/11/2026", "2026-11-09");

// AHUL261 "Psychology in Everyday Life" portfolio: one entry every Monday,
// 23:59, uploaded on Blackboard (dates from the course's portfolio brief,
// 4 Nov). The final revised compilation is due Tue 15 Dec.
addUpdate("assignments", "AHUL261: Portfolio entry 3 (23:59 on Blackboard), 23/11/2026", "2026-11-23");
addUpdate("assignments", "AHUL261: Portfolio entry 4 (23:59 on Blackboard), 30/11/2026", "2026-11-30");
addUpdate("assignments", "AHUL261: Portfolio entry 5 (23:59 on Blackboard), 07/12/2026", "2026-12-07");
addUpdate("assignments", "AHUL261: Final revised portfolio, 15/12/2026", "2026-12-15");

// ACOL333 Assignment 3 (Piazza @49, 12 Nov: on the class resources page
// under Homework), due Wed 9 Dec.
addUpdate("assignments", "ACOL333: AI assignment 3, 09/12/2026", "2026-12-09");

// ACOL331 Lab 4 (page replacement), out on Moodle 19 Nov. Dates from the
// course page schedule (abhilash-jindal.com/teaching/2026-1-acol-331/):
// submission Wed 9 Dec, lab exam Thu 10 Dec (Thu lab block 15:30-17:30).
addUpdate("assignments", "ACOL331: OS lab 4 (page replacement) on Moodle, 09/12/2026", "2026-12-09");

// Lab exam 3 (the scheduler lab) moved from Thu 19 Nov to "next
// Wednesday's lab" because of convocation (Blackboard, Abhilash): the Wed
// ACOL331 lab block, 8-10am (course page schedule agrees: 25 Nov).
addUpdate("quizzes", "ACOL331: OS lab exam 3 (scheduler), Wed lab 8am, 25/11/2026", "2026-11-25");
addUpdate("quizzes", "ACOL331: OS lab exam 4 (page replacement), Thu lab 3:30pm, 10/12/2026", "2026-12-10");

// The intelligence quiz set for Tue 17 Nov was postponed. In the 17 Nov
// lecture the prof said a 10-minute quiz next Tuesday on learning, memory and
// intelligence. Not announced on Blackboard, so it says "expected".
addUpdate("quizzes", "AHUL261: 10-min quiz on learning, memory, intelligence, expected in class 14:00, 24/11/2026", "2026-11-24");

// Reflection worksheet for the seven-task intelligence battery done in the
// 16/18 Nov tutorials (slide 18: "complete and submit in the next tutorial").
// Graded on your own analysis of why you scored what you did, not the scores.
// Dated at the earliest next tutorial; the deck isn't on Blackboard.
addUpdate("assignments", "AHUL261: Intelligence reflection worksheet (7 task scores + your analysis), submit at your next tutorial, 23/11/2026", "2026-11-23");

// End-semester papers from the official B.Tech Year 3 end-term schedule (V1,
// Academics mail 1 Dec). Time = exam start; reporting is 30 min earlier.
addUpdate("quizzes", "AHUL261: Psychology end-sem 14:00, Lecture Hall, 17/12/2026", "2026-12-17");
addUpdate("quizzes", "ACOL333: AI end-sem 09:00, Lecture Hall, 18/12/2026", "2026-12-18");
addUpdate("quizzes", "ACOL106 & ACOL1101: DSA end-sem 09:00, Classroom 2 / Lecture Hall, 19/12/2026", "2026-12-19");
addUpdate("quizzes", "ASBL100: Biology end-sem 18:00, Classroom 7 / 8, 19/12/2026", "2026-12-19");
addUpdate("quizzes", "AENL228: Measurement & Instrumentation end-sem 09:00, Lecture Hall, 21/12/2026", "2026-12-21");
addUpdate("quizzes", "ACOL331: OS end-sem 14:00, Classroom 3 / 2, 21/12/2026", "2026-12-21");
addUpdate("quizzes", "ACOL351: Algorithms end-sem 09:00, Classroom 8 / 7, 22/12/2026", "2026-12-22");
addUpdate("quizzes", "AENL226: Power Electronics end-sem 14:00, Classroom 5 / 6, 22/12/2026", "2026-12-22");
addUpdate("quizzes", "AHUL256: Critical Thinking end-sem 09:00, Classroom 3 / 4, 23/12/2026", "2026-12-23");

// Mid-sem papers from the Year 3 mid-term schedule (24-29 Oct), listed
// as quizzes so they sit in the same dated list. The time is the start;
// reporting is 30 min earlier.
addUpdate("quizzes", "AHUL256: Critical Thinking mid-sem 10:30, 24/10/2026", "2026-10-24");
addUpdate("quizzes", "ASBL100: Biology mid-sem 11:30, 26/10/2026", "2026-10-26");
addUpdate("quizzes", "ACOL331: OS mid-sem 08:30, 27/10/2026", "2026-10-27");
addUpdate("quizzes", "AHUL261: Psychology mid-sem 14:30, 27/10/2026", "2026-10-27");
addUpdate("quizzes", "ACOL333: AI mid-sem 14:30, 28/10/2026", "2026-10-28");
addUpdate("quizzes", "ACOL351: Algorithms mid-sem 14:30, 29/10/2026", "2026-10-29");

// ACOL351 runs a quiz in EVERY tutorial (Wed 15:30-16:20, M4-0-019 --
// moved there in the 7 Sep revision; it was Wed 10:00-10:50 before).
// No list of dates was ever published, only the pattern, so posting a
// whole semester of guesses would be inventing dates. Post exactly one:
// the next tutorial. It stays up through that Wednesday and the day
// after, the following one takes its place.
//
// If the prof calls the series off ("no tut quiz for a few weeks"),
// delete this call - nothing else needs touching.
function addNextAlgoTutQuiz() {
  // timetable.js owns the term bounds and the no-class days, but it
  // loads after this file, so read them defensively and fall back to
  // the printed dates rather than crashing the whole updates panel.
  let noClass = {};
  let termEnd = "2026-12-16";
  try {
    noClass = NO_CLASS;
    termEnd = TERM.end;
  } catch (e) {
    /* timetable.js not loaded on this page */
  }

  const [ey, em, ed] = termEnd.split("-").map(Number);
  const last = new Date(ey, em - 1, ed);

  // No tutorial quiz is posted while the mid-sems are on; the papers
  // themselves fill the quizzes list until they are over.
  const midsemOver = new Date(2026, 9, 30);
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  if (d < midsemOver) return;
  d.setDate(d.getDate() + ((3 - d.getDay() + 7) % 7)); // next Wednesday (today if it is one)

  // Walk forward over holidays and the mid-sem block; give up rather
  // than loop forever if the whole rest of term is cancelled.
  for (let i = 0; i < 10 && d <= last; i++) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!noClass[key]) {
      const dmy = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
      // Weeks where the prof changed the usual one-problem quiz. 25 Nov: the
      // 20 Nov tutorial was cancelled and folded in (Blackboard), so 2 problems.
      const NOTE = { "2026-11-25": " (2 problems)" };
      addUpdate(
        "quizzes",
        `ACOL351: Algorithm tutorial quiz${NOTE[key] || ""}, ${dmy}`,
        key,
      );
      return;
    }
    d.setDate(d.getDate() + 7);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderLinks1("#course-grid", linksData.courses);
  addNextAlgoTutQuiz();
  renderUpdates();
});

// ============================================================
// SEM 3 (Year 2 Sem 1) — Aug-Nov 2025 · PRESERVED
// ============================================================
const linksDataSem3 = {
  general: {
    ERP: "https://iitdadierp.iitd.ac.in/student/login",
    Teams: "https://teams.microsoft.com/",
    Outlook: "https://outlook.office.com/",
    Blackboard: "https://iida.blackboard.com/ultra/course",
    TimeTable:
      "https://iitdabudhabi.ac.ae/uploaded_files/B.Tech.%202nd%20year%20CSE%20Sem%201_2025-26.pdf",
    Website: "https://iitdabudhabi.ac.ae/",
  },

  courses: {
    "ACOL215 (DIGI)": {
      "Course Page":
        "https://kumarmadhukar.github.io/courses/digilog-ad-diwali25/index.html",
    },

    "ACOL106 (DSA)": {
      Lectures:
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/ACOL106/slides.html",
      Homework:
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/ACOL106/homework.html",
      Quiz: " https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/ACOL106/quiz.html",
      Gradescope: "https://www.gradescope.com/courses/1086727",
      Piazza: "https://piazza.com/class/megt7ecep5i4wy",
      "Course Page":
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/ACOL106/",
    },

    "AGRL112 (Intro CS)": {
      Lectures:
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/AGRL112/slides.html",
      Homework:
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/AGRL112/homework.html",
      Gradescope: "https://www.gradescope.com/courses/1098487",
      Piazza: "https://piazza.com/class/megt7ecep5i4wy",
      "Course Page":
        "https://www.cse.iitd.ac.in/%7Erjaiswal/Teaching/2025/AGRL112/",
    },

    "AMTL106 (Stoc & Prob)": {
      Lectures:
        "https://iitdabudhabi-my.sharepoint.com/:f:/r/personal/sirahul_iitdabudhabi_ac_ae/Documents/AMTL106/Lecture%20Notes?csf=1&web=1&e=Ks8lhi",
      "Problem Sets":
        "https://iitdabudhabi-my.sharepoint.com/:f:/r/personal/sirahul_iitdabudhabi_ac_ae/Documents/AMTL106/Problem%20Sets?csf=1&web=1&e=lKawnC",
      "Problem Solutions":
        "https://iitdabudhabi-my.sharepoint.com/:f:/r/personal/sirahul_iitdabudhabi_ac_ae/Documents/AMTL106/Solution%20to%20Problem%20Sets?csf=1&web=1&e=TIGDUz",
      "Quiz Solutions":
        "https://iitdabudhabi-my.sharepoint.com/:f:/r/personal/sirahul_iitdabudhabi_ac_ae/Documents/AMTL106/Exams/Quiz?csf=1&web=1&e=MximhB",

      "Course Files":
        "https://iitdabudhabi-my.sharepoint.com/:f:/g/personal/sirahul_iitdabudhabi_ac_ae/EmCRWabo5RFMsKyJWGalJNEBEQ8tN5PLBAnV1RqlxuVCbA?e=OkG0g9",
      Blackboard: "https://iida.blackboard.com/ultra/courses/_44_1/outline",
    },

    "AENL100 (AI)": {
      Blackboard: "https://iida.blackboard.com/ultra/courses/_6_1/outline",
    },
  },
};

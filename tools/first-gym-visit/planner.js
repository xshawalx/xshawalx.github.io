/*
  First Gym Visit Planner. Plain JavaScript, no server.
  Answers, ticks and log entries are kept only in this browser (localStorage).
*/
(() => {
  "use strict";
  const KEY = "xshawalx-first-visit";
  const $ = id => document.getElementById(id);
  const form = $("planner"), plan = $("plan"), steps = $("steps"), status = $("status");

  let saved = { answers: null, fields: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.fields) saved = s; } catch { /* storage blocked */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage blocked */ } };

  const MOVES = {
    machines: [
      ["Push", "Chest press machine", "chest press machine for beginners"],
      ["Pull", "Lat pulldown or seated row", "lat pulldown for beginners"],
      ["Legs", "Leg press machine", "leg press machine for beginners"]
    ],
    dumbbells: [
      ["Push", "Seated dumbbell shoulder press", "seated dumbbell shoulder press for beginners"],
      ["Pull", "One-arm dumbbell row", "one arm dumbbell row for beginners"],
      ["Legs", "Goblet squat to a bench", "goblet squat to bench for beginners"]
    ]
  };
  // Minutes for: arrive, easy warm-up, 3 exercises, write and leave. Each row adds up to the time chosen.
  const TIMES = {
    30: { arrive: 5, warm: 5, train: 16, end: 4, rounds: 2 },
    45: { arrive: 6, warm: 5, train: 28, end: 6, rounds: 3 },
    60: { arrive: 12, warm: 8, train: 30, end: 10, rounds: 3 }
  };
  const WORRY = {
    watched: ["If you feel watched", "Give your ears a job: a podcast or a playlist. Give your eyes a job: this plan. If someone looks over, they may just want to know if the machine is free."],
    machines: ["If you're scared of using it wrong", "Watch the video twice: once for the movement, once for the seat and weight settings. Then do your first round with a very light weight."],
    alone: ["If going alone feels strange", "Lots of people train alone. Put something on your earphones and follow this plan one step at a time. You always know what comes next."],
    fit: ["If you don't feel fit enough", "You don't need to be fit to start. Pick a weight that feels almost too easy today. Showing up is the win."],
    busy: ["If the gym is busy", "Don't wait for one exact machine. Do the 3 exercises in any order, or use dumbbells for the one that's taken."]
  };

  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  function step(title, minutes) {
    const box = el("div", "", "step"), h = el("h3");
    h.append(el("span", title));
    if (minutes) h.append(el("small", minutes + " min"));
    box.append(h); steps.append(box);
    return box;
  }
  function keep(input, id) {
    input.id = id;
    if (input.type === "checkbox") input.checked = !!saved.fields[id]; else input.value = saved.fields[id] || "";
    input.addEventListener("input", () => { saved.fields[id] = input.type === "checkbox" ? input.checked : input.value; save(); });
    return input;
  }
  function tick(box, id, text) {
    const label = el("label", "", "check"), input = document.createElement("input");
    input.type = "checkbox"; label.append(keep(input, id), el("span", text)); box.append(label);
  }
  function field(parent, id, name, hint) {
    const label = el("label", name), input = document.createElement("input");
    input.type = "text"; input.maxLength = 30; input.placeholder = hint; input.autocomplete = "off";
    label.append(keep(input, id)); parent.append(label);
  }

  function render(a) {
    steps.replaceChildren(); status.textContent = "";
    const t = TIMES[a.time], moves = MOVES[a.gear === "dumbbells" ? "dumbbells" : "machines"];
    $("goal").textContent = "Your goal today: walk in, try 3 things, write them down, go home. That's a win.";

    let s = step("Before you go");
    tick(s, "p1", "Comfortable clothes and proper shoes");
    tick(s, "p2", "Phone, charged, with earphones");
    tick(s, "p3", "Water and a small towel");
    if (a.intro === "unsure") tick(s, "p4", "Message the gym: \u201CDoes my membership include a free intro or trainer session?\u201D");
    if (a.intro === "yes") tick(s, "p5", "Book the free session for day 1 if you can");

    s = step("Check in and look around", t.arrive);
    s.append(el("p", "At the desk, say:"), el("q", "\u201CHi, it's my first time here. Is there anything I need to do before I start?\u201D"));
    if (a.gear === "unsure") s.append(el("q", "\u201CWhere are the beginner machines?\u201D"));
    s.append(el("p", "Find the lockers, the toilet, the water and the exits. Then one slow walk around the floor."));

    s = step("Warm up", t.warm);
    s.append(el("p", "Walk on a treadmill or pedal a bike at an easy pace. You should still be able to talk."));

    s = step("Try 3 exercises", t.train);
    s.append(el("p", a.intro === "yes" ? "If you're with a trainer, let them choose the exercises. Keep asking questions. If not, do these:" : "One push, one pull, one for legs. Any order is fine."));
    s.append(el("p", "For each one: " + t.rounds + " rounds of 10 to 15 slow reps. Rest about a minute between rounds. Pick a weight you can control without twisting or jerking."));
    moves.forEach(([type, name, query], i) => {
      const m = el("div", "", "move"); m.append(el("strong", name), el("small", type));
      const link = el("a", "Watch how on YouTube \u2197");
      link.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
      link.target = "_blank"; link.rel = "noopener noreferrer"; m.append(link);
      const log = el("div", "", "log");
      field(log, "w" + i, "Weight", "10 kg"); field(log, "r" + i, "Reps", "12, 12"); field(log, "s" + i, "Seat setting", "4");
      m.append(log); s.append(m);
    });
    s.append(el("p", "Sharp pain? Stop, and ask the staff."));

    s = step("When you're stuck");
    if (a.help === "ask") {
      s.append(el("p", "Ask staff, a trainer or the person next to you:"), el("q", "\u201CHow do I use this one?\u201D"), el("q", "\u201CWhat do beginners usually do wrong on this?\u201D"));
    } else {
      s.append(el("p", "Read the name on the machine. Stand to the side, search that name, watch one video, then try it right away. Still unsure? Skip it today."));
    }
    s.append(el("p", "Someone on the machine you want?"), el("q", "\u201CHey, how many sets have you got left?\u201D"));

    s = step(WORRY[a.worry][0]); s.append(el("p", WORRY[a.worry][1]));

    s = step("Before you leave", t.end);
    tick(s, "e1", "Wipe the machine and put weights back");
    const label = el("label", "One thing that confused me today"), area = document.createElement("textarea");
    area.maxLength = 300; area.placeholder = "e.g. How high should the seat be?"; label.append(keep(area, "q1")); s.append(label);
    s.append(el("p", "That's your first question for visit 2. Do the same 3 exercises again, then add one new thing."));
    plan.hidden = false;
  }

  function asText() {
    const out = ["MY FIRST GYM VISIT", $("goal").textContent];
    steps.querySelectorAll(".step").forEach(box => {
      out.push("", [...box.querySelector("h3").children].map(x => x.textContent).join(" - ").toUpperCase());
      box.querySelectorAll(":scope > p, :scope > q, :scope > .check, :scope > .move, :scope > label:not(.check)").forEach(n => {
        if (n.matches(".check")) out.push((n.querySelector("input").checked ? "[x] " : "[ ] ") + n.textContent);
        else if (n.matches(".move")) {
          out.push("- " + n.querySelector("strong").textContent);
          const log = [...n.querySelectorAll(".log label")].filter(l => l.querySelector("input").value).map(l => l.textContent + ": " + l.querySelector("input").value);
          if (log.length) out.push("  " + log.join(", "));
        } else if (n.matches("label")) { const v = n.querySelector("textarea").value; if (v) out.push("My question: " + v); }
        else out.push(n.textContent);
      });
    });
    out.push("", "Made with https://xshawalx.github.io/tools/first-gym-visit/");
    return out.join("\n");
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    saved.answers = Object.fromEntries(new FormData(form)); save(); render(saved.answers);
    plan.focus({ preventScroll: true }); plan.scrollIntoView();
    window.dispatchEvent(new CustomEvent("xshawalx:analytics", { detail: { event: "plan_made", slug: "first-gym-visit" } }));
  });
  $("copy").addEventListener("click", async () => {
    const text = asText();
    try { await navigator.clipboard.writeText(text); status.textContent = "Copied. Paste it into your notes app."; }
    catch {
      const area = document.createElement("textarea"); area.value = text; area.style.position = "fixed"; area.style.opacity = "0";
      document.body.append(area); area.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch { /* not supported */ }
      area.remove(); status.textContent = ok ? "Copied. Paste it into your notes app." : "Copy didn't work here. Take a screenshot instead.";
    }
  });
  $("clear").addEventListener("click", () => {
    saved = { answers: null, fields: {} }; save(); form.reset(); plan.hidden = true; form.scrollIntoView();
  });

  if (saved.answers && TIMES[saved.answers.time] && WORRY[saved.answers.worry]) {
    for (const [name, value] of Object.entries(saved.answers)) { const r = form.querySelector(`input[name="${name}"][value="${value}"]`); if (r) r.checked = true; }
    render(saved.answers);
  }
})();

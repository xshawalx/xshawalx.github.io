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

  // Each day: name, what it trains, then 4 exercises for each kind of gym. 30 to 45 minutes uses the first 3.
  // An exercise is [name, boxes to log]. Without boxes, a machine gets SEAT and a dumbbell exercise gets LOAD.
  const W = ["Weight", "10 kg", "-w"], N = ["Reps", "12, 12", "-r"], S = ["Seat setting", "4", "-s"];
  const SEAT = [W, N, S], LOAD = [W, N], BODY = [N], HOLD = [["Seconds", "15, 15", "-r"]];
  const DAYS = {
    1: { name: "Push", about: "Chest, shoulders and the back of your arms.",
      machines: [["Chest press machine"], ["Shoulder press machine"], ["Cable triceps pushdown", LOAD], ["Chest fly machine"]],
      dumbbells: [["Dumbbell floor press"], ["Seated dumbbell shoulder press"], ["Dumbbell overhead triceps extension"], ["Wall push-up", BODY]] },
    2: { name: "Pull", about: "Your back and the front of your arms.",
      machines: [["Lat pulldown"], ["Seated row machine"], ["Biceps curl machine"], ["Rear delt fly machine"]],
      dumbbells: [["One-arm dumbbell row"], ["Dumbbell biceps curl"], ["Dumbbell rear delt fly"], ["Dumbbell hammer curl"]] },
    3: { name: "Legs", about: "The front and back of your legs, and your calves.",
      machines: [["Leg press machine"], ["Seated leg curl machine"], ["Leg extension machine"], ["Calf raise machine"]],
      dumbbells: [["Goblet squat to a bench"], ["Low step-up", BODY], ["Standing calf raise", BODY], ["Light dumbbell Romanian deadlift"]] },
    4: { name: "Glutes and core", about: "Your glutes and your middle. An easier day for tired arms.",
      machines: [["Hip abduction machine"], ["Ab crunch machine"], ["Glute kickback machine"], ["Plank", HOLD]],
      dumbbells: [["Glute bridge", BODY], ["Dead bug", BODY], ["Plank", HOLD], ["Side-lying leg raise", BODY]] }
  };
  // Ranges, so nobody feels late or too fast.
  const TIMES = {
    short: { count: 3, warm: "5 min", train: "20 to 25 min", rounds: "2 rounds" },
    long: { count: 4, warm: "5 to 10 min", train: "30 to 40 min", rounds: "2 to 3 rounds" }
  };
  const WORRY = {
    watched: ["If you feel watched", "Give your ears a job, like a podcast. Give your eyes a job: this plan. If someone looks over, they may just want to know if the machine is free."],
    machines: ["If you're scared of using it wrong", "Watch the video twice: once for the movement, once for the seat and weight settings. Start your first round very light."],
    alone: ["If going alone feels strange", "Lots of people train alone. Put your earphones on and follow this plan one line at a time."],
    fit: ["If you don't feel fit enough", "You don't need to be fit to start. Pick a weight that feels almost too easy today."],
    busy: ["If the gym is busy", "Do the exercises in any order. If one is taken, do the next one and come back."]
  };
  const slug = t => t.toLowerCase().replace(/[^a-z]+/g, "-");

  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  function step(title, minutes) {
    const box = el("div", "", "step"), h = el("h3");
    h.append(el("span", title));
    if (minutes) h.append(el("small", minutes));
    box.append(h); steps.append(box);
    return box;
  }
  function keep(input, id) {
    input.id = id;
    if (input.type === "checkbox") input.checked = !!saved.fields[id]; else input.value = saved.fields[id] || "";
    input.addEventListener("input", () => { saved.fields[id] = input.type === "checkbox" ? input.checked : input.value; save(); });
    return input;
  }
  function tick(box, id, text, cls) {
    const label = el("label", "", "check" + (cls ? " " + cls : "")), input = document.createElement("input");
    input.type = "checkbox"; label.append(keep(input, id), el("span", text)); box.append(label);
  }
  function field(parent, id, name, hint) {
    const label = el("label", name), input = document.createElement("input");
    input.type = "text"; input.maxLength = 30; input.placeholder = hint; input.autocomplete = "off";
    label.append(keep(input, id)); parent.append(label);
  }

  function render(a) {
    steps.replaceChildren(); status.textContent = "";
    const t = TIMES[a.time], day = DAYS[a.day], id = "d" + a.day + "-";
    const gear = a.gear === "dumbbells" ? "dumbbells" : "machines", moves = day[gear].slice(0, t.count);
    $("plan-title").textContent = "Day " + a.day + ": " + day.name;
    $("goal").textContent = day.about + " Try " + t.count + " exercises, write down what you did, go home. That's a win.";

    let s = step("Warm up", t.warm);
    tick(s, id + "warm", "Walk on a treadmill or pedal a bike at an easy pace");

    s = step("Try " + t.count + " exercises", t.train);
    s.append(el("p", "Any order is fine. For each one, do " + t.rounds + " of 10 to 15 slow reps and rest about a minute between rounds. Pick a weight you can control without twisting or jerking."));
    if (moves.some(m => m[0] === "Plank")) s.append(el("p", "For the plank, hold for 10 to 20 seconds instead."));
    if (a.gear === "unsure") s.append(el("p", "Can't find a machine? Ask the staff, or skip it today."));
    moves.forEach(([name, boxes = gear === "machines" ? SEAT : LOAD]) => {
      const m = el("div", "", "move"), key = id + slug(name);
      tick(m, key, name, "name");
      const link = el("a", "Watch how on YouTube \u2197");
      link.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(name + " for beginners");
      link.target = "_blank"; link.rel = "noopener noreferrer"; link.setAttribute("aria-label", "Watch how to do " + name + " on YouTube"); m.append(link);
      const log = el("div", "", "log");
      boxes.forEach(([label, hint, end]) => field(log, key + end, label, hint));
      m.append(log); s.append(m);
    });
    s.append(el("p", "Sharp pain? Stop, and ask the staff."));

    s = step("When you're stuck");
    s.append(el("p", "Read the name on the machine. Stand to the side, watch one video, then try it right away. Still unsure? Skip it today, or ask the staff:"), el("q", "\u201CHow do I use this one?\u201D"));
    s.append(el("p", "Someone on the machine you want?"), el("q", "\u201CHey, how many sets have you got left?\u201D"));

    // One worry gets its own card. Several share one card, so the plan stays short.
    const worries = a.worry.filter(w => WORRY[w]);
    if (worries.length === 1) { s = step(WORRY[worries[0]][0]); s.append(el("p", WORRY[worries[0]][1])); }
    if (worries.length > 1) {
      s = step("For your worries");
      worries.forEach(w => { const box = el("div", "", "worry"); box.append(el("strong", WORRY[w][0]), el("p", WORRY[w][1])); s.append(box); });
    }

    s = step("Before you leave");
    tick(s, id + "wipe", "Wipe the machine and put weights back");
    const label = el("label", "One thing that confused me today"), area = document.createElement("textarea");
    area.maxLength = 300; area.placeholder = "e.g. How high should the seat be?"; label.append(keep(area, id + "question")); s.append(label);
    plan.hidden = false;
  }

  // The copy is only a tick list: today's date, warm-up, exercises with what was logged, and the note if there is one.
  function asText() {
    const line = c => (c.querySelector("input").checked ? "[x] " : "[ ] ") + c.textContent;
    const warm = line(steps.querySelector(".check"));
    // Under each exercise, one line with only the boxes that were filled in.
    const moves = [...steps.querySelectorAll(".move")].flatMap(m => {
      const log = [...m.querySelectorAll(".log label")].map(l => [l.textContent, l.querySelector("input").value.trim()]).filter(x => x[1]).map(x => x.join(": ")).join(" | ");
      return [line(m.querySelector(".check")), ...(log ? ["    " + log] : [])];
    });
    const note = steps.querySelector("textarea").value.split("\n").map(l => l.trim()).filter(Boolean).map(l => "- " + l);
    const confused = note.length ? ["", "One thing that confused me today:", ...note] : [];
    const d = new Date(), month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[d.getMonth()];
    return [`Training Log (${d.getDate()} ${month} ${d.getFullYear()})`, "", "Warm Up:", warm, "", "Exercises:", ...moves, ...confused, "", "Made with https://xshawalx.com/fitness/first-gym-visit/"].join("\n");
  }
  const read = () => { const d = new FormData(form); return { day: d.get("day"), time: d.get("time"), gear: d.get("gear"), worry: d.getAll("worry") }; };

  form.addEventListener("submit", event => {
    event.preventDefault();
    saved.answers = read();
    // A new plan starts with empty tick boxes. Weights and notes stay, so nothing typed is lost.
    for (const k of Object.keys(saved.fields)) if (k.startsWith("d" + saved.answers.day + "-") && saved.fields[k] === true) delete saved.fields[k];
    save(); render(saved.answers);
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
  // Clears ticks and notes for the day on screen. The other days stay.
  $("clear").addEventListener("click", () => {
    const id = "d" + saved.answers.day + "-";
    for (const k of Object.keys(saved.fields)) if (k.startsWith(id)) delete saved.fields[k];
    saved.answers = null; save(); plan.hidden = true; form.scrollIntoView();
  });

  const old = saved.answers;
  if (old && DAYS[old.day] && TIMES[old.time] && Array.isArray(old.worry)) {
    for (const [name, value] of Object.entries(old)) form.querySelectorAll(`input[name="${name}"]`).forEach(i => { i.checked = [].concat(value).includes(i.value); });
    render(old);
  }
})();

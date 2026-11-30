const panel = document.getElementById("panel");
const input = document.getElementById("pw");
const toggle = document.getElementById("toggle");
const word = document.getElementById("word");
const hint = document.getElementById("hint");

const MESSAGES = {
  0: "Easy to guess. Use at least 8 characters and mix letters with numbers.",
  1: "Decent. Add upper case letters and symbols to make it stronger.",
  2: "Good. It is long and varied.",
};

let timer = null;
let controller = null;

function updateChecks(pw) {
  const rules = {
    len: pw.length >= 8,
    case: /[a-z]/.test(pw) && /[A-Z]/.test(pw),
    digit: /\d/.test(pw),
    symbol: /[^A-Za-z0-9]/.test(pw),
  };
  document.querySelectorAll("#checks li").forEach((li) => {
    li.classList.toggle("ok", rules[li.dataset.check]);
  });
}

function setState(level, title, message) {
  panel.dataset.level = level;
  word.textContent = title;
  hint.textContent = message;
}

async function check(pw) {
  if (controller) controller.abort();
  controller = new AbortController();
  try {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
      signal: controller.signal,
    });
    const data = await res.json();
    if (!res.ok) return setState("error", "Can’t check", data.error || "The server rejected this password.");
    const message = data.source === "rule"
      ? "Under 8 characters is always Weak. Make it longer."
      : MESSAGES[data.level];
    setState(data.level, data.label, message);
  } catch (err) {
    if (err.name === "AbortError") return;
    setState("error", "Can’t check", "The server didn’t respond. Make sure app.py is running.");
  }
}

input.addEventListener("input", () => {
  clearTimeout(timer);
  const pw = input.value;
  updateChecks(pw);
  if (!pw) return setState("none", "No password yet", "Start typing to see the strength.");
  timer = setTimeout(() => check(pw), 250);
});

toggle.addEventListener("click", () => {
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  toggle.textContent = show ? "Hide" : "Show";
  toggle.setAttribute("aria-pressed", String(show));
});

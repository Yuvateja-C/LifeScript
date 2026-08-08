// LifeScript — Main JS

const arcLevels = {
  "Rising": 55,
  "Falling": 20,
  "Turbulent": 45,
  "Transforming": 75,
  "Stagnant": 30,
  "Ascending": 90,
};

// Char counter
const storyInput = document.getElementById("storyInput");
const charCount = document.getElementById("charCount");
storyInput.addEventListener("input", () => {
  charCount.textContent = storyInput.value.length;
});

function setLoading(active) {
  const btn = document.getElementById("generateBtn");
  const btnText = btn.querySelector(".btn-text");
  const btnLoader = btn.querySelector(".btn-loader");
  btn.disabled = active;
  btnText.style.display = active ? "none" : "inline";
  btnLoader.style.display = active ? "inline" : "none";
}

async function generateScript() {
  const story = storyInput.value.trim();
  if (!story || story.length < 20) {
    shake(document.querySelector(".textarea-wrapper"));
    return;
  }

  setLoading(true);

  try {
    const res = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ story }),
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      alert(data.error || "Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    renderScript(data.script);
  } catch (e) {
    alert("Network error. Please check your connection.");
    setLoading(false);
  }
}

function renderScript(s) {
  // Hide input, show output
  document.getElementById("inputSection").style.display = "none";
  const scriptSection = document.getElementById("scriptSection");
  scriptSection.style.display = "block";

  // Clapperboard
  document.getElementById("clapGenre").textContent = s.genre || "Drama";

  // Movie header
  document.getElementById("movieRating").textContent = s.rating || "";
  document.getElementById("movieGenre").textContent = (s.genre || "").toUpperCase();
  document.getElementById("soundtrackMood").textContent = s.soundtrack_mood || "";

  // Typewrite the tagline
  typeWrite("movieTagline", `"${s.tagline}"`, 40);

  // Script content with fade
  setTimeout(() => setText("protagonistText", s.protagonist), 400);
  setTimeout(() => setText("act1Text", s.act1), 600);
  setTimeout(() => setText("act2Text", s.act2), 800);
  setTimeout(() => setText("climaxText", s.climax), 1000);
  setTimeout(() => setText("resolutionText", s.resolution), 1200);
  setTimeout(() => setText("directorNoteText", s.director_note), 1400);

  // Arc bar
  setTimeout(() => {
    const arcName = s.emotional_arc || "Ascending";
    document.getElementById("arcName").textContent = arcName;
    const pct = arcLevels[arcName] || 60;
    document.getElementById("arcBar").style.width = pct + "%";
  }, 1600);

  // Color palette
  setTimeout(() => {
    const swatch = document.getElementById("paletteSwatch");
    swatch.innerHTML = "";
    const colors = Array.isArray(s.color_palette) ? s.color_palette : ["#c9a84c", "#1a1a2e", "#4a0e0e"];
    colors.slice(0, 3).forEach(color => {
      const div = document.createElement("div");
      div.className = "swatch";
      div.style.background = color;
      const label = document.createElement("span");
      label.className = "swatch-label";
      label.textContent = color;
      div.appendChild(label);
      swatch.appendChild(div);
    });
  }, 1600);

  // Scroll
  setTimeout(() => {
    scriptSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 200);
}

function typeWrite(elementId, text, speed = 40) {
  const el = document.getElementById(elementId);
  el.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
    } else {
      clearInterval(interval);
    }
  }, speed);
}

function setText(elementId, text) {
  const el = document.getElementById(elementId);
  if (el && text) {
    el.style.opacity = "0";
    el.textContent = text;
    setTimeout(() => {
      el.style.transition = "opacity 0.6s";
      el.style.opacity = "1";
    }, 50);
  }
}

function shake(el) {
  el.style.animation = "shake 0.4s ease";
  el.addEventListener("animationend", () => el.style.animation = "", { once: true });
}

// Inject shake keyframe
const style = document.createElement("style");
style.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
}`;
document.head.appendChild(style);

function resetPage() {
  document.getElementById("scriptSection").style.display = "none";
  document.getElementById("inputSection").style.display = "block";
  storyInput.value = "";
  charCount.textContent = "0";
  setLoading(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Allow Enter + Ctrl/Cmd to submit
storyInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") generateScript();
});

const NUMBER_WORDS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight"];

const RATIOS = {
  golden: { label: "4 • 4 • 8 (1:1:2)", inhale: 4, hold: 4, exhale: 8, rest: 0 },
  beginner: { label: "3 • 3 • 6 (1:1:2)", inhale: 3, hold: 3, exhale: 6, rest: 0 },
  box: { label: "4 • 4 • 4 • 4 (Box)", inhale: 4, hold: 4, exhale: 4, rest: 4 },
  coherent: { label: "5 • 5 (Coherent)", inhale: 5, hold: 0, exhale: 5, rest: 0 },
  energizing: { label: "4 • 2 (Energizing)", inhale: 4, hold: 0, exhale: 2, rest: 0 }
};

const THOUGHT_EXAMPLES = {
  "": {
    thought: "e.g., Jaw tight, racing mind before interview...",
    intent: "e.g., Ground into my body and speak at a calm, steady pace.",
    reframe: "e.g., A fast heartbeat is just energy—I can take one breath and answer clearly."
  },
  "Catastrophizing": {
    thought: "If I stumble on one question, I'll blow the whole thing.",
    intent: "Stay anchored in the present question rather than jumping to the end.",
    reframe: "One imperfect moment doesn't erase my preparation; people recover from small stumbles all the time."
  },
  "All-or-Nothing": {
    thought: "Either I do this perfectly or it's a total failure.",
    intent: "Aim for steady, honest progress instead of perfection.",
    reframe: "There is a lot of middle ground between perfect and failure—good enough right now still moves me forward."
  },
  "Mind Reading": {
    thought: "They didn't smile, so they must be annoyed with me.",
    intent: "Let go of guessing and bring my focus back to my own breath.",
    reframe: "A neutral expression could mean they're tired or distracted—I don't actually know what they're thinking."
  },
  "Should Statements": {
    thought: "I should be way further ahead by now.",
    intent: "Drop the harsh timeline and meet myself where I actually am tonight.",
    reframe: "I'm working with the energy and circumstances I have today, and steady steps still count."
  },
  "Emotional Reasoning": {
    thought: "I feel anxious, so something bad must be about to happen.",
    intent: "Treat anxiety as a passing body sensation, not a prediction.",
    reframe: "A strong feeling is uncomfortable, not proof of danger—my body can settle without the worst happening."
  },
  "Urge / Craving Wave": {
    thought: "Restless chest, strong urge to check my phone or snack right now.",
    intent: "Surf the urge for a few breaths without acting on it immediately.",
    reframe: "Urges peak and fade like waves; I can sit with this discomfort for two minutes and choose calmly."
  },
  "Overwhelmed": {
    thought: "Too many tabs open in my head, tight shoulders, shallow breath.",
    intent: "Slow the tempo down and focus on just the very next step.",
    reframe: "I don't have to solve everything tonight—clearing one small thing after a breath is enough."
  }
};

const THEMES = {
  western: {
    earth: {
      color: "#2e8b57", textColor: "#ffffff",
      svg: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="14,22 86,22 50,86" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><line x1="20" y1="58" x2="80" y2="58" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    water: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="14,22 86,22 50,86" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/></svg>`
    },
    air: {
      color: "#e6c229", textColor: "#111111",
      svg: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><line x1="20" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    spirit: {
      color: "#6c5ce7", textColor: "#ffffff",
      svg: `<svg width="66" height="66" viewBox="0 0 100 100"><path d="M46 50 A4 4 0 0 1 54 50 A8 8 0 0 1 38 50 A12 12 0 0 1 62 50 A16 16 0 0 1 30 50 A20 20 0 0 1 70 50 A24 24 0 0 1 22 50 A28 28 0 0 1 78 50" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/></svg>`
    }
  },
  tattva: {
    earth: {
      color: "#e6c229", textColor: "#111111",
      svg: `<svg width="60" height="60" viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    },
    water: {
      color: "#b9c6d4", textColor: "#111111",
      svg: `<svg width="60" height="60" viewBox="0 0 100 100"><path d="M64 18 A34 34 0 1 0 64 82 A25 25 0 1 1 64 18 Z" fill="currentColor"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg width="62" height="62" viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/></svg>`
    },
    air: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg width="60" height="60" viewBox="0 0 100 100"><circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    },
    spirit: {
      color: "#311f66", textColor: "#ffffff",
      svg: `<svg width="62" height="62" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="26" ry="37" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    }
  }
};

const ELEMENTS = {
  earth: {
    name: "Earth (Prithvi)", noteBase: "C", freqs: { 2: 65.41, 3: 130.81, 4: 261.63 },
    mudra: "Prithvi Mudra", mantra: "LAM", phoneticDisplay: "Luhm", spokenMantra: "Lum",
    focus: "Focus: Grounding, slowing racing thoughts, and anchoring attention into the lower body.",
    cueDisplay: "Prithvi Mudra, ring finger to thumb on both hands. Draw breath down into your belly, hips, and feet.",
    cueSpoken: "Prith-vee Moo-drah, ring finger to thumb on both hands. Draw breath down into your belly, hips, and feet.",
    mindfulDisplay: "Visualize standing at the base of a timeless granite mountain, feet rooted deep into rich soil. Let your shoulders drop and your belly soften. When a thought pulls you away, notice it without judgment and return to the steady bedrock beneath you.",
    mindfulSpoken: "Visualize standing at the base of a timeless granite mountain, feet rooted deep into rich soil. Let your shoulders drop and your belly soften. When a thought pulls you away, notice it without judgment and return to the steady bedrock beneath you."
  },
  water: {
    name: "Water (Varuna)", noteBase: "D", freqs: { 2: 73.42, 3: 146.83, 4: 293.66 },
    mudra: "Varun Mudra (Left)", mantra: "VAM", phoneticDisplay: "Vuhm", spokenMantra: "Vum",
    focus: "Focus: Cooling irritability, emotional flow, and softening tension in the left ribcage and jaw.",
    cueDisplay: "Varun Mudra, pinky to thumb on your left hand. Soften and expand into your left ribcage and flank.",
    cueSpoken: "Vah-roon Moo-drah, pinky to thumb on your left hand. Soften and expand into your left ribcage and flank.",
    mindfulDisplay: "Unclench your jaw and let your tongue rest softly. Sense floating weightlessly in a calm, moonlit ocean pool. Let a cool tide rinse away internal rigidity, leaving your left side fluid, receptive, and calm.",
    mindfulSpoken: "Unclench your jaw and let your tongue rest softly. Sense floating weightlessly in a calm, moonlit ocean pool. Let a cool tide rinse away internal rigidity, leaving your left side fluid, receptive, and calm."
  },
  fire: {
    name: "Fire (Agni)", noteBase: "E", freqs: { 2: 82.41, 3: 164.81, 4: 329.63 },
    mudra: "Agni Mudra (Right)", mantra: "RAM", phoneticDisplay: "Rahm", spokenMantra: "Rahm",
    focus: "Focus: Building warmth, quiet authority, willpower, and forward momentum.",
    cueDisplay: "Agni Mudra, ring finger folded under thumb on your right hand. Draw warm breath into your solar plexus and right flank.",
    cueSpoken: "Uhg-nee Moo-drah, ring finger folded under thumb on your right hand. Draw warm breath into your solar plexus and right flank.",
    mindfulDisplay: "Sit tall with an open chest. Envision standing beside a golden campfire at twilight, feeling clean warmth radiating against your core. Let a bright spark of courage and calm vitality awaken in your solar plexus.",
    mindfulSpoken: "Sit tall with an open chest. Envision standing beside a golden campfire at twilight, feeling clean warmth radiating against your core. Let a bright spark of courage and calm vitality awaken in your solar plexus."
  },
  air: {
    name: "Air (Vayu)", noteBase: "G", freqs: { 2: 98.00, 3: 196.00, 4: 392.00 },
    mudra: "Vayu Mudra", mantra: "YAM", phoneticDisplay: "Yahm", spokenMantra: "Yahm",
    focus: "Focus: Clearing brain fog, lifting heaviness, and sharpening wide mental perspective.",
    cueDisplay: "Vayu Mudra, index finger folded under thumb on both hands. Lift breath smoothly upward through your throat and crown.",
    cueSpoken: "Vah-yoo Moo-drah, index finger folded under thumb on both hands. Lift breath smoothly upward through your throat and crown.",
    mindfulDisplay: "Imagine standing on a high windswept cliff beneath an endless sky. Feel mental clutter drift outward like passing clouds. Whenever a distraction arises, acknowledge it lightly and return to open, luminous air.",
    mindfulSpoken: "Imagine standing on a high windswept cliff beneath an endless sky. Feel mental clutter drift outward like passing clouds. Whenever a distraction arises, acknowledge it lightly and return to open, luminous air."
  },
  spirit: {
    name: "Spirit Wheel (Akasha)", noteBase: "A", freqs: { 2: 110.00, 3: 220.00, 4: 440.00 },
    mudra: "Akasha Mudra", mantra: "HAM", phoneticDisplay: "Hahm", spokenMantra: "Hahm",
    focus: "Focus: Zero-point stillness, balanced composure, and gathering all four directions into the heart hub.",
    cueDisplay: "Akasha Mudra, middle finger to thumb on both hands. Gather breath evenly from all directions into the center of your chest.",
    cueSpoken: "Ah-kah-shah Moo-drah, middle finger to thumb on both hands. Gather breath evenly from all directions into the center of your chest.",
    mindfulDisplay: "Imagine resting at the center of a luminous, vast cosmic void where all directional winds sink into quiet. Drop beneath surface mental chatter into the calm, still depths of your chest center.",
    mindfulSpoken: "Imagine resting at the center of a luminous, vast cosmic void where all directional winds sink into quiet. Drop beneath surface mental chatter into the calm, still depths of your chest center."
  }
};

const PRESETS = {
  earth: { label: "Anxiety & Racing Thoughts", ratio: "golden", stages: [{ el: "earth" }] },
  depression: { label: "Depression & Low Drive", ratio: "energizing", stages: [{ el: "fire" }, { el: "air" }] },
  anger: { label: "Anger & Heat", ratio: "golden", stages: [{ el: "water" }, { el: "spirit" }] },
  pain: { label: "Physical Pain & Tension", ratio: "golden", stages: [{ el: "water" }, { el: "earth" }] },
  spirit: { label: "Stress & Overwhelm", ratio: "box", stages: [{ el: "spirit" }] },
  morning: { label: "Full 5-Element Sweep", ratio: "golden", stages: [{ el: "earth" }, { el: "water" }, { el: "fire" }, { el: "air" }, { el: "spirit" }] },
  sleep: { label: "Sleep & Nighttime Rest", ratio: "beginner", stages: [{ el: "earth" }, { el: "water" }] },
  interview: { label: "5-Min Pre-Interview Protocol", ratio: "golden", stages: [{ el: "earth", cycles: 3 }, { el: "fire", cycles: 4 }, { el: "spirit", cycles: 4 }] },
  air: { label: "Brain Fog / Air Reset", ratio: "energizing", stages: [{ el: "air" }] },
  water: { label: "Water Reset (Left Flank)", ratio: "golden", stages: [{ el: "water" }] },
  fire: { label: "Fire Reset (Right Flank)", ratio: "energizing", stages: [{ el: "fire" }] }
};

let currentPresetKey = "earth";
let currentElKey = "earth";
let practiceMode = "quick";
let timer = null;
let running = false;
let audioCtx = null;
let droneVoiceNodes = [];
let droneGain = null;
let availableVoices = [];
let previewTimer = null;
let wakeLockSentinel = null;
let sessionTotalSec = 0;
let sessionElapsedSec = 0;
let pendingStageIdx = 0;
let activeStageIdx = 0;

const orb = document.getElementById("orb");
const orbText = document.getElementById("orbText");
const orbSymbol = document.getElementById("orbSymbol");
const startBtn = document.getElementById("startBtn");
const restartScriptBtn = document.getElementById("restartScriptBtn");
const phaseLabel = document.getElementById("phaseLabel");
const stageBadge = document.getElementById("stageBadge");
const etaBadge = document.getElementById("etaBadge");
const lastDeltaPill = document.getElementById("lastDeltaPill");
const cueText = document.getElementById("cueText");
const stateSelect = document.getElementById("stateSelect");
const ratioSelect = document.getElementById("ratioSelect");
const methodSelect = document.getElementById("methodSelect");
const cyclesSelect = document.getElementById("cyclesSelect");
const octaveSelect = document.getElementById("octaveSelect");
const orbStyleSelect = document.getElementById("orbStyleSelect");
const voiceSelect = document.getElementById("voiceSelect");
const rateSlider = document.getElementById("rateSlider");
const rateVal = document.getElementById("rateVal");
const pauseSlider = document.getElementById("pauseSlider");
const pauseVal = document.getElementById("pauseVal");
const droneVolSlider = document.getElementById("droneVolSlider");
const droneVolVal = document.getElementById("droneVolVal");
const beforeSlider = document.getElementById("beforeSlider");
const afterSlider = document.getElementById("afterSlider");
const beforeVal = document.getElementById("beforeVal");
const afterVal = document.getElementById("afterVal");
const afterPanel = document.getElementById("afterPanel");
const chargeAlert = document.getElementById("chargeAlert");
const logList = document.getElementById("logList");
const modeQuickBtn = document.getElementById("modeQuickBtn");
const modeMindfulBtn = document.getElementById("modeMindfulBtn");
const distortionSelect = document.getElementById("distortionSelect");
const thoughtInput = document.getElementById("thoughtInput");

const intentInput = document.getElementById("intentInput");
const reframeInput = document.getElementById("reframeInput");
const fillExampleBtn = document.getElementById("fillExampleBtn");

function updateThoughtPlaceholders() {
  const ex = THOUGHT_EXAMPLES[distortionSelect.value] || THOUGHT_EXAMPLES[""];
  thoughtInput.placeholder = ex.thought;
  intentInput.placeholder = ex.intent;
  reframeInput.placeholder = ex.reframe;
}

distortionSelect.addEventListener("change", updateThoughtPlaceholders);

if (fillExampleBtn) {
  fillExampleBtn.addEventListener("click", () => {
    const ex = THOUGHT_EXAMPLES[distortionSelect.value] || THOUGHT_EXAMPLES[""];
    thoughtInput.value = ex.thought;
    intentInput.value = ex.intent;
    reframeInput.value = ex.reframe;
  });
}

function formatClock(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

function getBeatSec() {
  const rate = Number(rateSlider.value);
  return 1 / Math.min(rate, 0.95);
}

function computeEstimatedTotalSec() {
  const preset = PRESETS[currentPresetKey] || { stages: [{ el: currentElKey }] };
  const ratio = RATIOS[ratioSelect.value];
  const defaultCycles = Number(cyclesSelect.value);
  const cycleSec = (ratio.inhale + ratio.hold + ratio.exhale + ratio.rest) * getBeatSec();
  const totalCycles = preset.stages.reduce((sum, st) => sum + (st.cycles || defaultCycles), 0);
  const introSec = practiceMode === "mindful" ? 18 : 6;
  return Math.round(introSec + totalCycles * cycleSec);
}

function updateEtaBadge(remainingSec = null) {
  if (running && remainingSec !== null) {
    etaBadge.textContent = `${formatClock(remainingSec)} left`;
  } else {
    etaBadge.textContent = `Est. ${formatClock(computeEstimatedTotalSec())}`;
  }
}

async function requestWakeLock() {
  try {
    if (!("wakeLock" in navigator) || document.hidden) return;
    wakeLockSentinel = await navigator.wakeLock.request("screen");
  } catch (e) {}
}

async function releaseWakeLock() {
  try {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch (e) {}
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && running && !wakeLockSentinel) {
    requestWakeLock();
  }
});

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  availableVoices = window.speechSynthesis.getVoices();
  const englishVoices = availableVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith("en"));
  const list = englishVoices.length ? englishVoices : availableVoices;
  if (!list.length) return;

  const prevSelected = voiceSelect.value;
  voiceSelect.innerHTML = list.map(v => `<option value="${v.name}">${v.name} (${v.lang})</option>`).join("");

  if (prevSelected && list.some(v => v.name === prevSelected)) {
    voiceSelect.value = prevSelected;
  } else {
    const tessa =
      list.find(v => v.name.toLowerCase().includes("tessa") && /enhanced|premium/i.test(v.name)) ||
      list.find(v => v.name.toLowerCase().includes("tessa"));
    if (tessa) voiceSelect.value = tessa.name;
  }
}
loadVoices();
if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function getElementFreq(elKey) {
  const oct = Number(octaveSelect.value);
  return ELEMENTS[elKey].freqs[oct] || ELEMENTS[elKey].freqs[3];
}

function getTargetGain() {
  return Math.max(0.0001, (Number(droneVolSlider.value) / 100) * 0.4);
}

function getActivePalette() {
  return orbStyleSelect.value === "tattva" ? THEMES.tattva : THEMES.western;
}

function applyOrbVisuals() {
  const style = orbStyleSelect.value;
  const palette = getActivePalette();
  document.body.classList.toggle("style-solid", style === "solid");

  document.querySelectorAll(".el-btn").forEach(btn => {
    const k = btn.getAttribute("data-el");
    const themeEl = palette[k];
    btn.style.backgroundColor = themeEl.color;
    btn.style.color = themeEl.textColor;
    const mark = btn.querySelector(".symbol-mark");
    if (mark) mark.innerHTML = themeEl.svg;
  });

  const activeTheme = palette[currentElKey];
  document.documentElement.style.setProperty("--active-color", activeTheme.color);
  document.documentElement.style.setProperty("--active-text", activeTheme.textColor);
  orb.style.backgroundColor = activeTheme.color;
  orb.style.color = activeTheme.textColor;
  orb.style.boxShadow = `0 0 28px ${activeTheme.color}`;
  orbSymbol.innerHTML = activeTheme.svg;
}

function updateFieldGuide(elKey) {
  const el = ELEMENTS[elKey];
  const ratio = RATIOS[ratioSelect.value];
  const elPill = document.getElementById("guideElement");
  if (elPill) elPill.textContent = el.name;
  document.getElementById("guideMudra").textContent = el.mudra;
  document.getElementById("guideMantra").textContent = `${el.mantra} ("${el.phoneticDisplay}")`;
  document.getElementById("guideRatio").textContent = ratio.label;
  document.getElementById("guideFocus").textContent = el.focus;
}

function renderActiveElement(elKey, stageInfo = "") {
  currentElKey = elKey;
  const el = ELEMENTS[elKey];
  document.querySelectorAll(".el-btn").forEach(b => {
    b.classList.toggle("selected", b.getAttribute("data-el") === elKey);
  });
  if (stageInfo) {
    stageBadge.textContent = stageInfo;
    stageBadge.style.display = "inline-block";
  } else {
    const preset = PRESETS[currentPresetKey];
    if (preset && preset.stages.length > 1) {
      stageBadge.textContent = "Sequence: " + preset.stages.map(s => ELEMENTS[s.el].name.split(" ")[0]).join(" → ");
      stageBadge.style.display = "inline-block";
    } else {
      stageBadge.style.display = "none";
    }
  }
  cueText.textContent = practiceMode === "mindful" ? `${el.cueDisplay} ${el.mindfulDisplay}` : el.cueDisplay;
  applyOrbVisuals();
  updateFieldGuide(elKey);
}

function selectPreset(presetKey) {
  if (!PRESETS[presetKey]) return;
  if (running) stopSession(false);
  clearTimeout(previewTimer);
  try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  currentPresetKey = presetKey;
  const preset = PRESETS[presetKey];
  ratioSelect.value = preset.ratio;
  if (presetKey === "interview") methodSelect.value = "C";
  pendingStageIdx = 0;
  activeStageIdx = 0;
  startBtn.textContent = "Start Session";
  if (restartScriptBtn) restartScriptBtn.style.display = "none";
  if (phaseLabel) phaseLabel.textContent = "";
  renderActiveElement(preset.stages[0].el);
  orbText.textContent = "Ready";
  checkHighCharge();
  updateEtaBadge();
}

stateSelect.addEventListener("change", () => selectPreset(stateSelect.value));
ratioSelect.addEventListener("change", () => {
  updateFieldGuide(currentElKey);
  if (!running) updateEtaBadge();
});
cyclesSelect.addEventListener("change", () => {
  if (!running) updateEtaBadge();
});
orbStyleSelect.addEventListener("change", applyOrbVisuals);
octaveSelect.addEventListener("change", () => {
  updateFieldGuide(currentElKey);
  if (running && audioCtx) retuneDrone(getElementFreq(currentElKey));
});

modeQuickBtn.addEventListener("click", () => {
  practiceMode = "quick";
  modeQuickBtn.classList.add("active");
  modeMindfulBtn.classList.remove("active");
  cueText.textContent = ELEMENTS[currentElKey].cueDisplay;
  if (!running) updateEtaBadge();
});

modeMindfulBtn.addEventListener("click", () => {
  practiceMode = "mindful";
  modeMindfulBtn.classList.add("active");
  modeQuickBtn.classList.remove("active");
  const el = ELEMENTS[currentElKey];
  cueText.textContent = `${el.cueDisplay} ${el.mindfulDisplay}`;
  if (!running) updateEtaBadge();
});

rateSlider.addEventListener("input", () => {
  rateVal.textContent = `${Number(rateSlider.value).toFixed(2)}×`;
  if (!running) updateEtaBadge();
});
pauseSlider.addEventListener("input", () => pauseVal.textContent = `${Number(pauseSlider.value).toFixed(1)}s`);
droneVolSlider.addEventListener("input", () => {
  droneVolVal.textContent = `${droneVolSlider.value}%`;
  if (droneGain && audioCtx) {
    droneGain.gain.setTargetAtTime(getTargetGain(), audioCtx.currentTime, 0.08);
  }
});

function checkHighCharge() {
  const val = Number(beforeSlider.value);
  beforeVal.textContent = val;
  chargeAlert.style.display = val >= 7 && currentElKey !== "earth" ? "flex" : "none";
}
beforeSlider.addEventListener("input", checkHighCharge);
afterSlider.addEventListener("input", () => afterVal.textContent = afterSlider.value);

document.getElementById("switchEarthBtn").addEventListener("click", () => {
  stateSelect.value = "earth";
  selectPreset("earth");
  chargeAlert.style.display = "none";
});

document.getElementById("testVoiceBtn").addEventListener("click", () => {
  try {
    if (!("speechSynthesis" in window)) return;
    clearTimeout(previewTimer);
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const el = ELEMENTS[currentElKey];
    const text = practiceMode === "mindful" ? `${el.cueSpoken} ${el.mindfulSpoken}` : el.cueSpoken;
    const pauseMs = Number(pauseSlider.value) * 1000;
    const sentences = text.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) || [text];
    let idx = 0;

    function nextPreview() {
      if (idx >= sentences.length) return;
      const u = new SpeechSynthesisUtterance(sentences[idx++]);
      const chosen = availableVoices.find(v => v.name === voiceSelect.value);
      if (chosen) u.voice = chosen;
      u.rate = Number(rateSlider.value);
      u.pitch = 0.92;
      u.onend = () => {
        if (idx < sentences.length) {
          previewTimer = setTimeout(nextPreview, pauseMs);
        }
      };
      window.speechSynthesis.speak(u);
    }
    nextPreview();
  } catch (e) {}
});

function speak(text, onDone = null, interrupt = false) {
  try {
    if (!document.getElementById("voiceToggle").checked || !("speechSynthesis" in window)) {
      if (onDone) onDone();
      return;
    }
    if (interrupt) window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    const u = new SpeechSynthesisUtterance(text);
    const chosen = availableVoices.find(v => v.name === voiceSelect.value);
    if (chosen) u.voice = chosen;
    u.rate = Number(rateSlider.value);
    u.pitch = 0.92;
    if (onDone) u.onend = onDone;
    window.speechSynthesis.speak(u);
  } catch (e) {
    if (onDone) onDone();
  }
}

function speakSentences(text, onAllDone = null) {
  const pauseMs = Number(pauseSlider.value) * 1000;
  const sentences = text.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) || [text];
  let idx = 0;

  function nextSentence() {
    if (!running && idx > 0) return;
    if (idx >= sentences.length) {
      if (onAllDone) onAllDone();
      return;
    }
    const current = sentences[idx++];
    speak(current, () => {
      if (!running && idx < sentences.length) return;
      if (pauseMs > 0 && (idx < sentences.length || onAllDone)) {
        timer = setTimeout(nextSentence, pauseMs);
      } else {
        nextSentence();
      }
    });
  }
  nextSentence();
}

function playPhaseChime() {
  try {
    if (!document.getElementById("chimeToggle").checked || !audioCtx) return;
    const freq = getElementFreq(currentElKey) * 4;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = Math.min(freq, 2000);
    const now = audioCtx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  } catch (e) {}
}

function playMantraChime() {
  try {
    if (!document.getElementById("chimeToggle").checked || !audioCtx) return;
    const freq = getElementFreq(currentElKey) * 2;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = Math.min(freq, 1400);
    const now = audioCtx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.14, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  } catch (e) {}
}

function playDrumPulse() {
  try {
    if (!document.getElementById("drumToggle").checked || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();

    osc.type = "sine";
    const elRootOct3 = ELEMENTS[currentElKey].freqs[3] || 130.81;
    osc.frequency.setValueAtTime(elRootOct3, now);
    osc.frequency.exponentialRampToValueAtTime(elRootOct3 / 4, now + 0.18);

    filter.type = "lowpass";
    filter.frequency.value = 180;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.28, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(filter).connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  } catch (e) {}
}

function startDrone(freq) {
  try {
    if (!document.getElementById("droneToggle").checked && !document.getElementById("chimeToggle").checked && !document.getElementById("drumToggle").checked) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    if (!document.getElementById("droneToggle").checked) return;

    droneGain = audioCtx.createGain();
    droneVoiceNodes = [];

    const layers = [
      { type: "sine", mult: 1.0, detune: 0, vol: 0.50 },
      { type: "triangle", mult: 1.0, detune: 6, vol: 0.22 },
      { type: "sine", mult: 1.5, detune: -3, vol: 0.18 },
      { type: "sine", mult: 0.5, detune: 0, vol: 0.26 }
    ];

    layers.forEach(layer => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = layer.type;
      osc.frequency.value = freq * layer.mult;
      osc.detune.value = layer.detune;
      g.gain.value = layer.vol;
      osc.connect(g).connect(droneGain);
      osc.start();
      droneVoiceNodes.push({ osc, mult: layer.mult });
    });

    droneGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    droneGain.gain.exponentialRampToValueAtTime(getTargetGain(), audioCtx.currentTime + 2.0);
    droneGain.connect(audioCtx.destination);
  } catch (e) {}
}

function retuneDrone(newFreq) {
  try {
    if (!audioCtx || !droneVoiceNodes.length) return;
    const now = audioCtx.currentTime;
    droneVoiceNodes.forEach(node => {
      if (node.mult !== null) {
        node.osc.frequency.setTargetAtTime(newFreq * node.mult, now, 0.6);
      }
    });
  } catch (e) {}
}

function stopDrone() {
  try {
    if (audioCtx) {
      if (droneGain) {
        droneGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
      }
      const nodes = droneVoiceNodes;
      const ctx = audioCtx;
      droneVoiceNodes = [];
      droneGain = null;
      audioCtx = null;
      setTimeout(() => {
        nodes.forEach(n => { try { n.osc.stop(); } catch (e) {} });
        try { ctx?.close(); } catch (e) {}
      }, 650);
    }
  } catch (e) {}
}

function stopSession(completed = false) {
  const wasRunning = running;
  running = false;
  clearTimeout(timer);
  clearTimeout(previewTimer);
  stopDrone();
  releaseWakeLock();
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (e) {}
  orb.style.transform = "scale(1)";
  orbText.textContent = completed ? "Done" : "Ready";
  orbText.classList.remove("is-mantra");
  orb.classList.remove("mantra-pulse");

  if (!completed) {
    const preset = PRESETS[currentPresetKey] || { stages: [{ el: currentElKey }] };
    if (wasRunning || activeStageIdx > 0) {
      pendingStageIdx = activeStageIdx;
      const elName = ELEMENTS[preset.stages[activeStageIdx].el].name.split(" ")[0];
      startBtn.textContent = `Restart ${elName}`;
      if (restartScriptBtn) restartScriptBtn.style.display = preset.stages.length > 1 ? "inline-block" : "none";
    } else {
      pendingStageIdx = 0;
      startBtn.textContent = "Start Session";
      if (restartScriptBtn) restartScriptBtn.style.display = "none";
    }
    if (phaseLabel) phaseLabel.textContent = "";
  } else {
    activeStageIdx = 0;
    pendingStageIdx = 0;
    startBtn.textContent = "Start Session";
    if (restartScriptBtn) restartScriptBtn.style.display = "none";
    if (phaseLabel) phaseLabel.textContent = "Session Complete";
  }

  updateEtaBadge();
  if (completed) {
    const closing = practiceMode === "mindful"
      ? "Session complete. Release your moo-drah, let your breathing return to its natural unforced flow, and notice the stillness that remains."
      : "Session complete. Let your breathing return to its natural rhythm, and notice how your body feels right now.";
    speakSentences(closing);
    afterSlider.value = Math.max(0, Number(beforeSlider.value) - 2);
    afterVal.textContent = afterSlider.value;
    afterPanel.style.display = "block";
  }
}

function startSession() {
  const isResumingNextStage = pendingStageIdx > 0;
  const resumeIdx = pendingStageIdx;
  stopSession(false);
  afterPanel.style.display = "none";

  const preset = PRESETS[currentPresetKey] || { label: ELEMENTS[currentElKey].name, stages: [{ el: currentElKey }] };
  const stages = preset.stages;
  const ratio = RATIOS[ratioSelect.value];
  const method = methodSelect.value;
  const defaultCycles = Number(cyclesSelect.value);

  let stageIdx = isResumingNextStage && resumeIdx < stages.length ? resumeIdx : 0;
  activeStageIdx = stageIdx;
  pendingStageIdx = 0;
  startBtn.textContent = "Start Session";
  if (restartScriptBtn) restartScriptBtn.style.display = stages.length > 1 ? "inline-block" : "none";

  running = true;
  sessionTotalSec = computeEstimatedTotalSec();
  sessionElapsedSec = 0;
  updateEtaBadge(sessionTotalSec);
  requestWakeLock();
  startDrone(getElementFreq(stages[stageIdx].el));

  function getBeatMs() {
    return Math.round(getBeatSec() * 1000);
  }

  function runStage() {
    if (!running) return;
    activeStageIdx = stageIdx;
    const stage = stages[stageIdx];
    const el = ELEMENTS[stage.el];
    const totalCycles = stage.cycles || defaultCycles;
    const stageLabel = stages.length > 1
      ? `Stage ${stageIdx + 1}/${stages.length} — ${el.name}`
      : "";

    renderActiveElement(stage.el, stageLabel);
    if (stageIdx > 0) retuneDrone(getElementFreq(stage.el));

    const phases = [];
    if (ratio.inhale) phases.push({ type: "inhale", label: method === "C" ? `Inhale • ${el.mantra}` : "Inhale", sec: ratio.inhale });
    if (ratio.hold) phases.push({ type: "hold", label: (method === "B" || method === "C") ? `Hold • ${el.mantra}` : "Hold (Still Vessel)", sec: ratio.hold });
    if (ratio.exhale) phases.push({ type: "exhale", label: method === "A" ? `Exhale • Chant ${el.mantra}` : "Exhale", sec: ratio.exhale });
    if (ratio.rest) phases.push({ type: "rest", label: "Rest", sec: ratio.rest });

    let cycle = 1;
    let pIdx = 0;

    function runPhase() {
      if (!running) return;
      const p = phases[pIdx];
      let count = 1;
      const beatMs = getBeatMs();
      orb.style.transition = `transform ${beatMs}ms ease-in-out, background-color 0.4s ease, box-shadow 0.4s ease, color 0.3s ease`;
      if (phaseLabel) phaseLabel.textContent = `${p.label} — Cycle ${cycle}/${totalCycles}`;
      playPhaseChime(p.type);
      playDrumPulse();

      function tick() {
        if (!running) return;
        const isMantraBeat =
          (p.type === "inhale" && method === "C") ||
          (p.type === "hold" && (method === "B" || method === "C")) ||
          (p.type === "exhale" && method === "A");

        if (isMantraBeat) {
          orbText.textContent = el.phoneticDisplay.toUpperCase();
          orbText.classList.add("is-mantra");
          orb.classList.add("mantra-pulse");
          setTimeout(() => orb.classList.remove("mantra-pulse"), Math.min(360, beatMs * 0.45));
          playMantraChime();
        } else {
          orbText.textContent = count;
          orbText.classList.remove("is-mantra");
          orb.classList.remove("mantra-pulse");
        }

        sessionElapsedSec += beatMs / 1000;
        updateEtaBadge(sessionTotalSec - sessionElapsedSec);

        const minScale = 0.85;
        const maxScale = 1.32;
        const progress = count / p.sec;
        if (p.type === "inhale") {
          const s = minScale + (maxScale - minScale) * progress;
          orb.style.transform = `scale(${s.toFixed(3)})`;
        } else if (p.type === "hold") {
          orb.style.transform = `scale(${maxScale})`;
        } else if (p.type === "exhale") {
          const s = maxScale - (maxScale - minScale) * progress;
          orb.style.transform = `scale(${s.toFixed(3)})`;
        } else if (p.type === "rest") {
          orb.style.transform = `scale(${minScale})`;
        }

        if (p.type === "inhale") {
          if (method === "C") {
            speak(count === 1 ? `Inhale, ${el.spokenMantra}` : el.spokenMantra, null, true);
          } else {
            speak(count === 1 ? "Inhale" : (NUMBER_WORDS[count] || String(count)), null, true);
          }
        } else if (p.type === "hold") {
          if (method === "A") {
            speak(count === 1 ? "Hold" : (NUMBER_WORDS[count] || String(count)), null, true);
          } else {
            speak(count === 1 ? "Hold" : el.spokenMantra, null, true);
          }
        } else if (p.type === "exhale") {
          if (method === "A") {
            speak(count === 1 ? `Exhale, ${el.spokenMantra}` : el.spokenMantra, null, true);
          } else {
            speak(count === 1 ? "Exhale" : (NUMBER_WORDS[count] || String(count)), null, true);
          }
        } else if (p.type === "rest") {
          speak(count === 1 ? "Rest" : (NUMBER_WORDS[count] || String(count)), null, true);
        }

        if (count >= p.sec) {
          pIdx++;
          if (pIdx >= phases.length) {
            pIdx = 0;
            cycle++;
            if (cycle > totalCycles) {
              stageIdx++;
              if (stageIdx >= stages.length) {
                timer = setTimeout(() => stopSession(true), beatMs);
              } else {
                timer = setTimeout(() => {
                  const nextStage = stages[stageIdx];
                  const nextEl = ELEMENTS[nextStage.el];
                  pendingStageIdx = stageIdx;
                  activeStageIdx = stageIdx;
                  running = false;
                  clearTimeout(timer);
                  stopDrone();
                  releaseWakeLock();
                  orb.style.transform = "scale(1)";
                  orbText.textContent = "Ready";
                  orbText.classList.remove("is-mantra");
                  orb.classList.remove("mantra-pulse");
                  if (phaseLabel) phaseLabel.textContent = "";
                  if (restartScriptBtn) restartScriptBtn.style.display = "inline-block";
                  renderActiveElement(
                    nextStage.el,
                    `Stage ${stageIdx + 1}/${stages.length} Ready — ${nextEl.name}`
                  );
                  startBtn.textContent = `Start ${nextEl.name.split(" ")[0]}`;
                  updateEtaBadge();
                }, beatMs);
              }
              return;
            }
          }
          timer = setTimeout(runPhase, beatMs);
          return;
        }
        count++;
        timer = setTimeout(tick, beatMs);
      }
      tick();
    }

    const introSpoken = practiceMode === "mindful" ? `${el.cueSpoken} ${el.mindfulSpoken}` : el.cueSpoken;
    speakSentences(introSpoken, () => {
      if (!running) return;
      runPhase();
    });
  }

  runStage();
}

startBtn.addEventListener("click", startSession);
document.getElementById("stopBtn").addEventListener("click", () => stopSession(false));

if (restartScriptBtn) {
  restartScriptBtn.addEventListener("click", () => {
    stopSession(false);
    pendingStageIdx = 0;
    activeStageIdx = 0;
    const preset = PRESETS[currentPresetKey] || { stages: [{ el: currentElKey }] };
    renderActiveElement(preset.stages[0].el);
    startBtn.textContent = "Start Session";
    restartScriptBtn.style.display = "none";
    if (phaseLabel) phaseLabel.textContent = "";
    orbText.textContent = "Ready";
  });
}

function updateLastDeltaPill(logs) {
  if (!logs.length) {
    lastDeltaPill.style.display = "none";
    return;
  }
  const latest = logs[0];
  const diff = Number(latest.before) - Number(latest.after);
  const sign = diff > 0 ? `-${diff}` : diff < 0 ? `+${Math.abs(diff)}` : "0";
  lastDeltaPill.textContent = `Last shift: ${latest.before} → ${latest.after} (${sign})`;
  lastDeltaPill.style.display = "inline-block";
}

function renderLogs() {
  const logs = JSON.parse(localStorage.getItem("bm_lab_logs") || "[]");
  updateLastDeltaPill(logs);
  if (!logs.length) {
    logList.innerHTML = `<li class="muted">No sessions logged yet. Run a practice to record your first N=1 check-in.</li>`;
    return;
  }
  logList.innerHTML = logs.slice(0, 15).map(item => {
    const meta = [item.mode, item.method ? `Method ${item.method}` : "", item.ratio, item.distortion].filter(Boolean).join(" • ");
    const noteLine = item.thought || meta
      ? `<div class="log-note">${meta ? `<strong>${meta}</strong>` : ""}${meta && item.thought ? " — " : ""}${item.thought ? `"${item.thought}"` : ""}</div>`
      : "";
    const intentLine = item.intent
      ? `<div class="log-note"><strong>Intent:</strong> "${item.intent}"</div>`
      : "";
    const reframeLine = item.reframe
      ? `<div class="log-reframe">Reframe: "${item.reframe}"</div>`
      : "";
    return `
      <li class="log-item">
        <div class="log-top">
          <span><strong>${item.element}</strong> • ${item.date}</span>
          <span>${item.before} → <strong>${item.after}</strong> / 10</span>
        </div>
        ${noteLine}
        ${intentLine}
        ${reframeLine}
      </li>
    `;
  }).join("");
}

document.getElementById("saveLogBtn").addEventListener("click", () => {
  const logs = JSON.parse(localStorage.getItem("bm_lab_logs") || "[]");
  const preset = PRESETS[currentPresetKey];
  logs.unshift({
    date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    element: preset ? preset.label : ELEMENTS[currentElKey].name,
    mode: practiceMode === "mindful" ? "Mindfulness" : "Quick Breathwork",
    method: methodSelect.value,
    ratio: RATIOS[ratioSelect.value].label,
    distortion: distortionSelect.value,
    thought: thoughtInput.value.trim(),
    intent: document.getElementById("intentInput").value.trim(),
    reframe: document.getElementById("reframeInput").value.trim(),
    before: beforeSlider.value,
    after: afterSlider.value
  });
  localStorage.setItem("bm_lab_logs", JSON.stringify(logs));
  afterPanel.style.display = "none";
  distortionSelect.value = "";
  thoughtInput.value = "";
  updateThoughtPlaceholders();
  intentInput.value = "";
  reframeInput.value = "";
  renderLogs();
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const logs = JSON.parse(localStorage.getItem("bm_lab_logs") || "[]");
  if (!logs.length) return;
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["Date", "Practice / Element", "Style", "Method", "Ratio", "Before (0-10)", "After (0-10)", "Distortion", "Thought", "Intent", "Reframe"];
  const rows = logs.map(l => [l.date, l.element, l.mode || "", l.method || "", l.ratio || "", l.before, l.after, l.distortion || "", l.thought || "", l.intent || "", l.reframe || ""].map(esc).join(","));
  const csv = [header.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "breathwork-lab-log.csv";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("clearLogBtn").addEventListener("click", () => {
  localStorage.removeItem("bm_lab_logs");
  renderLogs();
});

selectPreset("earth");
checkHighCharge();
renderLogs();
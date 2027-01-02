const RATIOS = {
  golden: { label: "4 • 4 • 8 (1:1:2)", inhale: 4, hold: 4, exhale: 8, rest: 0 },
  beginner: { label: "3 • 3 • 6 (1:1:2)", inhale: 3, hold: 3, exhale: 6, rest: 0 },
  box: { label: "4 • 4 • 4 • 4 (Box)", inhale: 4, hold: 4, exhale: 4, rest: 4 },
  coherent: { label: "5 • 5 (Coherent)", inhale: 5, hold: 0, exhale: 5, rest: 0 },
  energizing: { label: "4 • 2 (Energizing)", inhale: 4, hold: 0, exhale: 2, rest: 0 }
};

const PRACTICE_LABELS = {
  quick: "Simple Breathwork",
  mindful: "Mindfulness",
  tattva: "Tattva",
  witchcraft: "Witchcraft",
  tarot: "Tarot"
};

const DISTORTION_EXAMPLES = {
  "": [
    {
      thought: "Jaw tight, racing mind before an interview.",
      intent: "Ground into my body and speak at a calm, steady pace.",
      reframe: "A fast heartbeat is just energy—I can take one breath and answer clearly."
    },
    {
      thought: "Shoulders hunched, chest feels shallow after checking my inbox.",
      intent: "Drop my shoulders and lengthen my exhale before replying.",
      reframe: "An urgent tone in an email doesn't mean I have to rush my nervous system."
    },
    {
      thought: "Restless legs and scattered focus while trying to wind down.",
      intent: "Anchor my attention in the weight of my hips and feet.",
      reframe: "The day is done; I can let unfinished items sit until tomorrow."
    },
    {
      thought: "Feeling flat, heavy, and disconnected from what I'm working on.",
      intent: "Bring crisp, steady breath into my ribs and wake up one small spark.",
      reframe: "Low energy is a passing state—five quiet minutes of focus is enough to shift momentum."
    },
    {
      thought: "Stomach in knots waiting for a response I can't control.",
      intent: "Stay centered in the present moment instead of bracing for impact.",
      reframe: "Waiting is uncomfortable, not dangerous—I can handle whatever answer comes."
    }
  ],
  "Catastrophizing": [
    {
      thought: "If I stumble on one question, I'll blow the whole interview.",
      intent: "Stay anchored in the present question instead of jumping to the end.",
      reframe: "One imperfect moment doesn't erase my preparation; people recover from small stumbles all the time."
    },
    {
      thought: "I didn't hear back today, so I'm definitely not getting the role.",
      intent: "Release the worst-case spiral and stay grounded in what I actually know.",
      reframe: "A quiet inbox usually just means someone is busy—silence isn't a verdict."
    },
    {
      thought: "This one tense conversation means the whole relationship is ruined.",
      intent: "Cool my breath and stay open before jumping to extremes.",
      reframe: "A rough moment is uncomfortable, not the end of the story—tension can be repaired once things settle."
    },
    {
      thought: "If I miss my routine today, I'll fall off completely and lose all my progress.",
      intent: "Meet today with steady, flexible focus.",
      reframe: "One off day is normal variance, not a collapse—I can pick right back up on the next breath."
    },
    {
      thought: "Everything feels chaotic and like the whole plan is falling apart.",
      intent: "Rest as the quiet witness in the center of the noise.",
      reframe: "Circumstances shift, but my presence stays steady; I only need to handle the very next step."
    }
  ],
  "All-or-Nothing": [
    {
      thought: "Either I do this perfectly or it's a total failure.",
      intent: "Aim for steady, honest progress instead of perfection.",
      reframe: "There is a lot of middle ground between perfect and failure—good enough right now still moves me forward."
    },
    {
      thought: "I have no energy today, so there's no point in even starting.",
      intent: "Kindle one small spark of momentum and give it five minutes.",
      reframe: "Starting small still counts—momentum usually shows up after the first step, not before."
    },
    {
      thought: "If I can't fix all of this right now, I'm failing.",
      intent: "Choose one small, tangible action and let the rest wait.",
      reframe: "Solving one piece today still builds real stability."
    },
    {
      thought: "My thinking feels fuzzy, so I'm completely useless right now.",
      intent: "Bring crisp, light airflow through my throat and crown.",
      reframe: "Mental fog is a cue to pause and oxygenate, not proof that I've lost my sharpness."
    },
    {
      thought: "I lost focus during my practice, so the whole session is ruined.",
      intent: "Return softly to my breath without judgment.",
      reframe: "Noticing I drifted *is* the practice—every return strengthens my balance."
    }
  ],
  "Mind Reading": [
    {
      thought: "They didn't smile, so they must be annoyed with me.",
      intent: "Let go of guessing and bring my focus back to my own breath.",
      reframe: "A neutral expression could mean they're tired or distracted—I don't actually know what they're thinking."
    },
    {
      thought: "Their reply was short, so they must think I'm incompetent.",
      intent: "Stay grounded in facts rather than inventing a tone.",
      reframe: "People write brief messages when they're busy—short doesn't mean upset."
    },
    {
      thought: "I'm overanalyzing every word of that message trying to decode hidden meaning.",
      intent: "Step back to a wide sky view and drop the mental loop.",
      reframe: "Sticking to the plain facts saves energy—I can ask a direct question instead of guessing."
    },
    {
      thought: "Everyone in the room probably noticed how nervous I looked.",
      intent: "Drop the spotlight effect and breathe into my chest center.",
      reframe: "Most people are focused on their own thoughts, not scanning mine for flaws."
    },
    {
      thought: "They haven't texted back yet because I must have said something awkward.",
      intent: "Release the story and give myself room to exhale.",
      reframe: "A delayed reply usually reflects their schedule, not my worth."
    }
  ],
  "Should Statements": [
    {
      thought: "I should be way further ahead by now.",
      intent: "Drop the harsh timeline and meet myself where I actually am tonight.",
      reframe: "I'm working with the energy and circumstances I have today, and steady steps still count."
    },
    {
      thought: "I have to feel motivated before I can take action.",
      intent: "Draw clean warmth into my solar plexus and act with quiet courage.",
      reframe: "Action creates energy; I don't need peak motivation to move one inch forward."
    },
    {
      thought: "I shouldn't feel this hurt or frustrated—I should be over it already.",
      intent: "Allow this feeling to move through me without fighting it.",
      reframe: "Emotions are weather, not permanent traits; letting it pass takes less energy than resisting it."
    },
    {
      thought: "I should have all the answers figured out before I speak.",
      intent: "Stay curious, clear-headed, and open to thinking out loud.",
      reframe: "Clarity often comes through conversation; I don't need a perfect script to be understood."
    },
    {
      thought: "I'm supposed to hold everything together for everyone.",
      intent: "Release what isn't mine to carry and breathe into balanced equilibrium.",
      reframe: "Being steady starts with taking care of my own center first."
    }
  ],
  "Emotional Reasoning": [
    {
      thought: "I feel anxious, so something bad must be about to happen.",
      intent: "Treat anxiety as a passing body sensation, not a prediction.",
      reframe: "A strong feeling is uncomfortable, not proof of danger—my body can settle without the worst happening."
    },
    {
      thought: "I feel irritated and hot right now, so they clearly disrespected me on purpose.",
      intent: "Cool the heat in my left ribcage before I respond.",
      reframe: "Anger is a signal to pause, not a verdict on someone else's intent."
    },
    {
      thought: "I feel stuck and flat, so nothing I try is going to work.",
      intent: "Stand tall and awaken steady willpower in my core.",
      reframe: "Low drive today is a temporary state, not a permanent forecast for what I can build."
    },
    {
      thought: "I feel embarrassed, so I must have made a complete fool of myself.",
      intent: "Let the flush of embarrassment cool without turning it into a label.",
      reframe: "Feeling awkward is a normal human blip, not evidence that I failed."
    },
    {
      thought: "My jaw is tight and my chest feels heavy, so today is going to go badly.",
      intent: "Soften my face and let my exhale drop the tension.",
      reframe: "Physical stress is data from my nervous system—not a crystal ball for the rest of the day."
    }
  ],
  "Urge / Craving Wave": [
    {
      thought: "Restless chest, strong urge to check my phone or snack right now.",
      intent: "Surf the urge for two minutes without acting on it immediately.",
      reframe: "Urges peak and fade like waves; I can sit with this discomfort and choose calmly."
    },
    {
      thought: "Strong impulse to snap back and get the last word right now.",
      intent: "Pause, soften my left flank, and let the heat crest before speaking.",
      reframe: "A calm response five minutes later protects my peace more than a sharp one right now."
    },
    {
      thought: "Craving a quick distraction because I don't want to sit with the quiet.",
      intent: "Hold still presence in my heart center for three slow cycles.",
      reframe: "Silence feels unfamiliar at first, not dangerous—my nervous system settles when I stop rushing."
    },
    {
      thought: "Sudden urge to abandon this task and avoid the discomfort of getting started.",
      intent: "Breathe through the initial resistance and stay for just five minutes.",
      reframe: "The discomfort is usually loudest in the first two minutes; it eases once I'm in motion."
    },
    {
      thought: "Mind buzzing with the urge to refresh my inbox or feed one more time.",
      intent: "Anchor both feet to the floor and let the itch pass without scratching it.",
      reframe: "Checking again won't actually bring peace—steady breath will."
    }
  ],
  "Overwhelmed": [
    {
      thought: "Too many tabs open in my head, tight shoulders, shallow breath.",
      intent: "Slow the tempo down and focus on just the very next step.",
      reframe: "I don't have to solve everything tonight—clearing one small thing after a breath is enough."
    },
    {
      thought: "Everything feels unmoored and I can't get my mind to stop spinning.",
      intent: "Drop my attention down into my hips, heels, and the floor beneath me.",
      reframe: "I can park every non-urgent thought for ten minutes and just breathe right here."
    },
    {
      thought: "My chest feels heavy and I'm dragging my feet on everything.",
      intent: "Burn off inertia with crisp breath and pick one clear target.",
      reframe: "I only need enough focus for the very next task—nothing beyond that right now."
    },
    {
      thought: "I feel pulled in ten directions at once and completely out of center.",
      intent: "Gather all four directions back into zero-point stillness at my chest.",
      reframe: "Everything I need right now is already here—I can return to my center before deciding what's next."
    },
    {
      thought: "The to-do list looks endless and I don't even know where to begin.",
      intent: "Choose one tiny two-minute step and ignore the rest of the list for now.",
      reframe: "Momentum starts with one small win, not finishing everything at once."
    }
  ]
};

const DISTORTION_CUES = {
  "Catastrophizing": "Anchor in the single breath right in front of you—one imperfect moment is rarely the final outcome.",
  "All-or-Nothing": "Look for the steady middle ground between perfection and failure; small progress still counts.",
  "Mind Reading": "Release the story about what others think and bring attention back to plain facts and your own body.",
  "Should Statements": "Soften the word 'should' into 'could'—meet your current energy without harsh pressure.",
  "Emotional Reasoning": "Treat this feeling as temporary weather in your nervous system, not proof of a permanent truth.",
  "Urge / Craving Wave": "Let the impulse crest like a wave for two minutes—you don't have to act on it to let it pass.",
  "Overwhelmed": "Drop everything non-urgent for this session and focus only on the very next exhale."
};

// Full-color symbols with no orbs and white text
const THEMES = {
  nature: {
    earth: {
      color: "#2e8b57", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M20 78 C20 35, 55 18, 82 20 C80 48, 64 80, 20 78 Z" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><path d="M20 78 C38 60, 56 42, 76 26" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`
    },
    water: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M12 36 Q31 20 50 36 T88 36" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><path d="M12 54 Q31 38 50 54 T88 54" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><path d="M12 72 Q31 56 50 72 T88 72" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M52 14 C68 34, 80 46, 80 62 A30 30 0 0 1 20 62 C20 48, 30 38, 36 28 C38 40, 46 42, 46 42 C46 30, 50 22, 52 14 Z" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><path d="M50 82 C60 82, 65 73, 65 65 C65 56, 56 49, 50 42 C44 49, 35 56, 35 65 C35 73, 40 82, 50 82 Z" fill="currentColor" opacity="0.5"/></svg>`
    },
    air: {
      color: "#d4a815", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M14 40 H62 A10 10 0 1 0 54 24" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><path d="M14 56 H76 A11 11 0 1 1 66 74" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><path d="M22 72 H46" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    spirit: {
      color: "#6c5ce7", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M46 50 A4 4 0 0 1 54 50 A8 8 0 0 1 38 50 A12 12 0 0 1 62 50 A16 16 0 0 1 30 50 A20 20 0 0 1 70 50 A24 24 0 0 1 22 50 A28 28 0 0 1 78 50" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`
    }
  },
  witchcraft: {
    earth: {
      color: "#2e8b57", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="14,22 86,22 50,86" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><line x1="20" y1="58" x2="80" y2="58" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    water: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="14,22 86,22 50,86" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/></svg>`
    },
    air: {
      color: "#d4a815", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><line x1="20" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/></svg>`
    },
    spirit: {
      color: "#6c5ce7", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,14 82,70 18,70" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><polygon points="50,86 18,30 82,30" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/></svg>`
    }
  },
  tarot: {
    earth: {
      color: "#2e8b57", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="5.5"/><polygon points="50,15 71,80 16,40 84,40 29,80" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`
    },
    water: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M24 22 H76 L72 48 A22 22 0 0 1 28 48 Z" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linejoin="round"/><line x1="50" y1="70" x2="50" y2="85" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><line x1="34" y1="85" x2="66" y2="85" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><line x1="30" y1="82" x2="70" y2="18" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><circle cx="72" cy="16" r="5" fill="currentColor"/><line x1="42" y1="62" x2="36" y2="54" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><line x1="56" y1="42" x2="64" y2="44" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`
    },
    air: {
      color: "#d4a815", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,12 57,26 55,64 45,64 43,26" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><line x1="30" y1="64" x2="70" y2="64" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="64" x2="50" y2="84" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="86" r="4" fill="currentColor"/></svg>`
    },
    spirit: {
      color: "#6c5ce7", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,10 58,34 80,20 66,42 90,50 66,58 80,80 58,66 50,90 42,66 20,80 34,58 10,50 34,42 20,20 42,34" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`
    }
  },
  tattva: {
    earth: {
      color: "#d4a815", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    },
    water: {
      color: "#8fa2b8", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><path d="M64 18 A34 34 0 1 0 64 82 A25 25 0 1 1 64 18 Z" fill="currentColor"/></svg>`
    },
    fire: {
      color: "#d94e3b", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><polygon points="50,14 86,78 14,78" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/></svg>`
    },
    air: {
      color: "#2b82c9", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    },
    spirit: {
      color: "#6c5ce7", textColor: "#ffffff",
      svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="26" ry="37" fill="none" stroke="currentColor" stroke-width="7"/></svg>`
    }
  }
};

const MUDRA_FILES = {
  earth: "images/prithvi.png",
  water: "images/varun.png?v=2",
  fire: "images/agni.png",
  air: "images/vayu.png",
  spirit: "images/akasha.png",
  neutral: "images/prithvi.png"
};

const ELEMENTS = {
  earth: {
    name: "Earth (Prithvi)", noteBase: "C", freqs: { 2: 65.41, 3: 130.81, 4: 261.63 },
    mudra: "Prithvi Mudra", hands: "Both Hands", mantra: "LAM", phoneticDisplay: "Luhm",
    combinedCue: "Prithvi Mudra: Ring finger to thumb on both hands. Draw breath down into your belly, hips, and feet. Focus on grounding, slowing racing thoughts, and anchoring attention into the lower body.",
    mindfulDisplay: "Mindfulness: Visualize standing at the base of a timeless granite mountain, feet rooted deep into rich soil. Let your shoulders drop and your belly soften. When a thought pulls you away, notice it without judgment and return to the steady bedrock beneath you.",
    tattvaDisplay: "Tattva: Hold the yellow square of Prithvi in mind. Notice heaviness, steadiness, solidity, and grounding support settling through your lower body.",
    witchcraftDisplay: "Witchcraft: Hold the barred downward triangle of Earth. Sense the altar beneath you, salt and stone, rooted protection, and quiet stability.",
    tarotDisplay: "Tarot: Suit of Pentacles. Visualize a grounded pentacle—tangible stability, body awareness, steady craft, and practical abundance."
  },
  water: {
    name: "Water (Varuna)", noteBase: "D", freqs: { 2: 73.42, 3: 146.83, 4: 293.66 },
    mudra: "Varun Mudra", hands: "Left Hand", mantra: "VAM", phoneticDisplay: "Vuhm",
    combinedCue: "Varun Mudra: Pinky to thumb on your left hand. Soften and expand into your left ribcage and flank. Focus on cooling irritability, emotional flow, and softening tension in the left ribcage and jaw.",
    mindfulDisplay: "Mindfulness: Unclench your jaw and let your tongue rest softly. Sense floating weightlessly in a calm, moonlit ocean pool. Let a cool tide rinse away internal rigidity, leaving your left side fluid, receptive, and calm.",
    tattvaDisplay: "Tattva: Hold the silver crescent of Apas/Varuna in mind. Notice coolness, fluidity, contraction giving way to ease, and smooth emotional tides.",
    witchcraftDisplay: "Witchcraft: Hold the downward triangle of Water. Sense a charged chalice or cool tide washing away tension, restoring intuition and flow.",
    tarotDisplay: "Tarot: Suit of Cups. Visualize a calm, brimming cup—emotional clarity, receptivity, compassion, and quiet intuition."
  },
  fire: {
    name: "Fire (Agni)", noteBase: "E", freqs: { 2: 82.41, 3: 164.81, 4: 329.63 },
    mudra: "Agni Mudra", hands: "Right Hand", mantra: "RAM", phoneticDisplay: "Rahm",
    combinedCue: "Agni Mudra: Ring finger folded under thumb on your right hand. Draw warm breath into your solar plexus and right flank. Focus on building warmth, quiet authority, willpower, and forward momentum.",
    mindfulDisplay: "Mindfulness: Sit tall with an open chest. Envision standing beside a golden campfire at twilight, feeling clean warmth radiating against your core. Let a bright spark of courage and calm vitality awaken in your solar plexus.",
    tattvaDisplay: "Tattva: Hold the red upward triangle of Tejas/Agni in mind. Notice crisp warmth, radiant expansion, clarity of will, and quiet vitality in your core.",
    witchcraftDisplay: "Witchcraft: Hold the upward triangle of Fire. Sense a steady candle flame in your solar plexus—focused will, warmth, and protective courage.",
    tarotDisplay: "Tarot: Suit of Wands. Visualize a glowing wand—creative spark, quiet authority, courage, and purposeful momentum."
  },
  air: {
    name: "Air (Vayu)", noteBase: "G", freqs: { 2: 98.00, 3: 196.00, 4: 392.00 },
    mudra: "Vayu Mudra", hands: "Both Hands", mantra: "YAM", phoneticDisplay: "Yahm",
    combinedCue: "Vayu Mudra: Index finger folded under thumb on both hands. Lift breath smoothly upward through your throat and crown. Focus on clearing brain fog, lifting heaviness, and sharpening wide mental perspective.",
    mindfulDisplay: "Mindfulness: Imagine standing on a high windswept cliff beneath an endless sky. Feel mental clutter drift outward like passing clouds. Whenever a distraction arises, acknowledge it lightly and return to open, luminous air.",
    tattvaDisplay: "Tattva: Hold the blue circle of Vayu in mind. Notice lightness, spacious movement, open perspective, and clean airflow around your chest and mind.",
    witchcraftDisplay: "Witchcraft: Hold the barred upward triangle of Air. Sense rising incense smoke clearing stale energy, bringing sharp focus and open space.",
    tarotDisplay: "Tarot: Suit of Swords. Visualize a crisp, balanced sword—clear intellect, honest discernment, and cutting through mental fog."
  },
  spirit: {
    name: "Spirit Wheel (Akasha)", noteBase: "A", freqs: { 2: 110.00, 3: 220.00, 4: 440.00 },
    mudra: "Akasha Mudra", hands: "Both Hands", mantra: "HAM", phoneticDisplay: "Hahm",
    combinedCue: "Akasha Mudra: Middle finger to thumb on both hands. Gather breath evenly from all directions into the center of your chest. Focus on zero-point stillness, balanced composure, and gathering all four directions into the heart hub.",
    mindfulDisplay: "Mindfulness: Imagine resting at the center of a luminous, vast cosmic void where all directional winds sink into quiet. Drop beneath surface mental chatter into the calm, still depths of your chest center.",
    tattvaDisplay: "Tattva: Hold the indigo egg/vesica of Akasha in mind. Notice vast stillness, neutral witness awareness, and quiet equilibrium at your center.",
    witchcraftDisplay: "Witchcraft: Hold the double triangle (hexagram) of Spirit at your center. Sense the upward triangle of Fire and downward triangle of Water interlocking—as above, so below—gathering all four elemental quarters into balanced, sovereign presence.",
    tarotDisplay: "Tarot: Major Arcana / The Star. Visualize the eight-pointed star radiating quietly at your center—hope, renewal, clear perspective, and the still witness awareness linking all four suits."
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
let wakeLockSentinel = null;
let pendingStageIdx = 0;
let activeStageIdx = 0;
let exampleIndex = 0;

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const restartScriptBtn = document.getElementById("restartScriptBtn");
const phaseLabel = document.getElementById("phaseLabel");
const lastDeltaPill = document.getElementById("lastDeltaPill");
const mudraLeft = document.getElementById("mudraLeft");
const mudraRight = document.getElementById("mudraRight");
const combinedCueText = document.getElementById("combinedCueText");
const moodText = document.getElementById("moodText");
const stateSelect = document.getElementById("stateSelect");
const practiceStyleSelect = document.getElementById("practiceStyleSelect");
const ratioSelect = document.getElementById("ratioSelect");
const methodSelect = document.getElementById("methodSelect");
const cyclesSelect = document.getElementById("cyclesSelect");
const octaveSelect = document.getElementById("octaveSelect");
const droneVolSlider = document.getElementById("droneVolSlider");
const droneVolVal = document.getElementById("droneVolVal");
const beforeSlider = document.getElementById("beforeSlider");
const afterSlider = document.getElementById("afterSlider");
const beforeVal = document.getElementById("beforeVal");
const afterVal = document.getElementById("afterVal");
const afterPanel = document.getElementById("afterPanel");
const afterStatusHint = document.getElementById("afterStatusHint");
const saveLogBtn = document.getElementById("saveLogBtn");
const chargeAlert = document.getElementById("chargeAlert");
const logList = document.getElementById("logList");
const distortionSelect = document.getElementById("distortionSelect");
const thoughtInput = document.getElementById("thoughtInput");
const intentInput = document.getElementById("intentInput");
const reframeInput = document.getElementById("reframeInput");
const fillExampleBtn = document.getElementById("fillExampleBtn");

function setAfterPanelEnabled(enabled) {
  if (!afterPanel) return;
  afterPanel.classList.toggle("is-disabled", !enabled);
  afterSlider.disabled = !enabled;
  reframeInput.disabled = !enabled;
  saveLogBtn.disabled = !enabled;
  if (afterStatusHint) {
    afterStatusHint.textContent = enabled ? "Tap to collapse / expand" : "Complete a session to unlock";
  }
}

function autoResizeTextarea(el) {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

[thoughtInput, intentInput, reframeInput].forEach(el => {
  if (!el) return;
  el.addEventListener("input", () => autoResizeTextarea(el));
});

function getShortElName(elKey) {
  return ELEMENTS[elKey].name.split(" ")[0];
}

function getStageText(elKey) {
  const preset = PRESETS[currentPresetKey] || { stages: [{ el: elKey }] };
  const totalStages = preset.stages.length;
  const stageNum = Math.min(activeStageIdx + 1, totalStages);
  return `Stage ${stageNum}/${totalStages} — ${ELEMENTS[elKey].name}`;
}

function getActiveOrbEl() {
  return document.querySelector(`.el-btn[data-el="${currentElKey}"]`);
}

function clearAllPacerStates() {
  document.querySelectorAll(".el-btn").forEach(btn => {
    btn.classList.remove("is-pacer-active", "mantra-pulse");
    btn.style.transform = "";
    const live = btn.querySelector(".orb-live-text");
    if (live) {
      live.textContent = "";
      live.classList.remove("is-mantra");
    }
  });
}

function updateCueDisplay(elKey) {
  const el = ELEMENTS[elKey];
  const activeUrl = `url('${MUDRA_FILES[elKey]}')`;

  if (mudraLeft && mudraRight) {
    mudraLeft.innerHTML = "";
    mudraRight.innerHTML = "";
    mudraLeft.classList.remove("is-inactive");
    mudraRight.classList.remove("is-inactive");

    const setMask = (node, url) => {
      node.style.webkitMaskImage = url;
      node.style.maskImage = url;
    };

    mudraLeft.style.visibility = "visible";
    mudraRight.style.visibility = "visible";
    mudraLeft.style.transform = "";
    mudraRight.style.transform = "";

    if (el.hands === "Both Hands") {
      setMask(mudraLeft, activeUrl);
      setMask(mudraRight, activeUrl);
    } else if (el.hands === "Left Hand") {
      setMask(mudraLeft, activeUrl);
      mudraLeft.style.transform = "scaleX(-1)";
      mudraRight.style.visibility = "hidden";
    } else {
      mudraLeft.style.visibility = "hidden";
      setMask(mudraRight, activeUrl);
      mudraRight.style.transform = "";
    }
  }

  if (combinedCueText) combinedCueText.textContent = el.combinedCue;

  const baseCue =
    practiceMode === "mindful" ? el.mindfulDisplay :
    practiceMode === "tattva" ? el.tattvaDisplay :
    practiceMode === "witchcraft" ? el.witchcraftDisplay :
    practiceMode === "tarot" ? el.tarotDisplay : "";

  const distCue = distortionSelect && distortionSelect.value
    ? DISTORTION_CUES[distortionSelect.value] || ""
    : "";

  const fullCue = [baseCue, distCue ? `Focus (${distortionSelect.value}): ${distCue}` : ""]
    .filter(Boolean)
    .join(" ");

  if (fullCue) {
    moodText.textContent = fullCue;
    moodText.style.display = "block";
  } else {
    moodText.textContent = "";
    moodText.style.display = "none";
  }
}

function updateExampleBtnLabel(shownCount = null) {
  if (!fillExampleBtn) return;
  const list = DISTORTION_EXAMPLES[distortionSelect.value] || DISTORTION_EXAMPLES[""];
  if (shownCount === null) {
    fillExampleBtn.textContent = `Cycle through ${list.length} examples`;
  } else {
    fillExampleBtn.textContent = `Cycle through ${list.length} examples (${shownCount}/${list.length})`;
  }
}

function updateThoughtPlaceholders() {
  const list = DISTORTION_EXAMPLES[distortionSelect.value] || DISTORTION_EXAMPLES[""];
  const ex = list[0];
  thoughtInput.placeholder = `e.g., ${ex.thought}`;
  intentInput.placeholder = `e.g., ${ex.intent}`;
  reframeInput.placeholder = `e.g., ${ex.reframe}`;
}

distortionSelect.addEventListener("change", () => {
  exampleIndex = 0;
  updateThoughtPlaceholders();
  updateExampleBtnLabel(null);
  updateCueDisplay(currentElKey);
});

if (fillExampleBtn) {
  fillExampleBtn.addEventListener("click", () => {
    const list = DISTORTION_EXAMPLES[distortionSelect.value] || DISTORTION_EXAMPLES[""];
    const currentIdx = exampleIndex % list.length;
    const ex = list[currentIdx];
    exampleIndex++;

    thoughtInput.value = ex.thought;
    intentInput.value = ex.intent;
    reframeInput.value = ex.reframe;
    [thoughtInput, intentInput, reframeInput].forEach(autoResizeTextarea);
    updateExampleBtnLabel(currentIdx + 1);
  });
}

function getBeatSec() { return 1; }
function isContinuousMode() { return cyclesSelect.value === "continuous"; }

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
  if (!document.hidden && running) {
    if (!wakeLockSentinel) requestWakeLock();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }
});

function getElementFreq(elKey) {
  const oct = Number(octaveSelect.value);
  return ELEMENTS[elKey].freqs[oct] || ELEMENTS[elKey].freqs[3];
}

function getTargetGain() {
  return Math.max(0.0001, (Number(droneVolSlider.value) / 100) * 0.4);
}

function getActivePalette() {
  if (practiceMode === "tattva") return THEMES.tattva;
  if (practiceMode === "witchcraft") return THEMES.witchcraft;
  if (practiceMode === "tarot") return THEMES.tarot;
  return THEMES.nature;
}

function applyOrbVisuals() {
  const palette = getActivePalette();

  document.querySelectorAll(".el-btn").forEach(btn => {
    const k = btn.getAttribute("data-el");
    const themeEl = palette[k];
    btn.style.backgroundColor = "transparent";
    btn.style.color = "#ffffff";
    const mark = btn.querySelector(".symbol-mark");
    if (mark) {
      mark.innerHTML = themeEl.svg;
      mark.style.color = themeEl.color;
    }
  });

  const activeTheme = palette[currentElKey];
  document.documentElement.style.setProperty("--active-color", activeTheme.color);
  document.documentElement.style.setProperty("--active-text", "#ffffff");
}

function renderActiveElement(elKey, showStageText = true) {
  currentElKey = elKey;
  document.querySelectorAll(".el-btn").forEach(b => {
    b.classList.toggle("selected", b.getAttribute("data-el") === elKey);
  });

  if (showStageText && !running && phaseLabel) {
    phaseLabel.textContent = getStageText(elKey);
  }

  updateCueDisplay(elKey);
  applyOrbVisuals();
}

function selectPreset(presetKey) {
  if (!PRESETS[presetKey]) return;
  if (running) stopSession(false);
  currentPresetKey = presetKey;
  const preset = PRESETS[presetKey];
  ratioSelect.value = preset.ratio;
  if (presetKey === "interview") methodSelect.value = "C";
  if (ratioSelect._syncPills) ratioSelect._syncPills();
  if (methodSelect._syncPills) methodSelect._syncPills();
  pendingStageIdx = 0;
  activeStageIdx = 0;
  startBtn.textContent = "Start Session";
  startBtn.disabled = false;
  if (stopBtn) stopBtn.style.display = "none";
  if (restartScriptBtn) restartScriptBtn.style.display = "none";
  clearAllPacerStates();
  renderActiveElement(preset.stages[0].el, true);
  checkHighCharge();
}

function getPresetsStartingWith(elKey) {
  return Object.keys(PRESETS).filter(
    key => PRESETS[key].stages && PRESETS[key].stages[0].el === elKey
  );
}

document.querySelectorAll(".el-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const elKey = btn.getAttribute("data-el");
    const matches = getPresetsStartingWith(elKey);
    if (!matches.length) return;

    if (running) stopSession(false);

    // If this element is already selected, cycle to the next preset that starts with it
    let nextPresetKey = matches[0];
    const currentIdx = matches.indexOf(currentPresetKey);
    if (currentIdx !== -1 && matches.length > 1) {
      nextPresetKey = matches[(currentIdx + 1) % matches.length];
    }

    stateSelect.value = nextPresetKey;
    selectPreset(nextPresetKey);
    if (phaseLabel) {
      phaseLabel.textContent = `${PRESETS[nextPresetKey].label} (${matches.indexOf(nextPresetKey) + 1}/${matches.length})`;
    }
  });
});

stateSelect.addEventListener("change", () => selectPreset(stateSelect.value));
if (practiceStyleSelect) {
  practiceStyleSelect.addEventListener("change", () => {
    practiceMode = practiceStyleSelect.value;
    applyOrbVisuals();
    updateCueDisplay(currentElKey);
  });
}
octaveSelect.addEventListener("change", () => {
  if (running && audioCtx) retuneDrone(getElementFreq(currentElKey));
});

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

function ensureAudioReady() {
  if (!audioCtx) return false;
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return true;
}

function playPhaseChime() {
  try {
    if (!document.getElementById("chimeToggle").checked || !ensureAudioReady()) return;
    const freq = getElementFreq(currentElKey) * 4;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = Math.min(freq, 2000);
    const now = audioCtx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.82);
  } catch (e) {}
}

function playMantraChime() {
  try {
    if (!document.getElementById("chimeToggle").checked || !ensureAudioReady()) return;
    const freq = getElementFreq(currentElKey) * 2;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = Math.min(freq, 1400);
    const now = audioCtx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.56);
  } catch (e) {}
}

function playCountChime() {
  try {
    if (!document.getElementById("chimeToggle").checked || !ensureAudioReady()) return;
    const freq = getElementFreq(currentElKey);
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = Math.min(freq, 1000);
    const now = audioCtx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.10, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.40);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.44);
  } catch (e) {}
}

function playDrumPulse() {
  try {
    if (!document.getElementById("drumToggle").checked || !ensureAudioReady()) return;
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
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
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
    droneGain.gain.linearRampToValueAtTime(getTargetGain(), audioCtx.currentTime + 0.03);
    droneGain.connect(audioCtx.destination);
  } catch (e) {}
}

function retuneDrone(newFreq) {
  try {
    if (!audioCtx || !droneVoiceNodes.length) return;
    const now = audioCtx.currentTime;
    droneVoiceNodes.forEach(node => {
      if (node.mult !== null) {
        node.osc.frequency.setTargetAtTime(newFreq * node.mult, now, 0.25);
      }
    });
  } catch (e) {}
}

function stopDrone() {
  try {
    if (audioCtx) {
      if (droneGain) {
        droneGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.45);
      }
      const nodes = droneVoiceNodes;
      const ctx = audioCtx;
      droneVoiceNodes = [];
      droneGain = null;
      audioCtx = null;
      setTimeout(() => {
        nodes.forEach(n => { try { n.osc.stop(); } catch (e) {} });
        try { ctx?.close(); } catch (e) {}
      }, 500);
    }
  } catch (e) {}
}

function stopSession(completed = false) {
  const wasRunning = running;
  running = false;
  clearTimeout(timer);
  stopDrone();
  releaseWakeLock();
  clearAllPacerStates();

  startBtn.disabled = false;
  if (stopBtn) stopBtn.style.display = "none";

  if (!completed) {
    const preset = PRESETS[currentPresetKey] || { stages: [{ el: currentElKey }] };
    if (wasRunning || activeStageIdx > 0) {
      pendingStageIdx = activeStageIdx;
      const elName = getShortElName(preset.stages[activeStageIdx].el);
      startBtn.textContent = `Restart ${elName}`;
      if (restartScriptBtn) {
        restartScriptBtn.style.display = (preset.stages.length > 1 && activeStageIdx > 0) ? "inline-block" : "none";
      }
    } else {
      pendingStageIdx = 0;
      startBtn.textContent = "Start Session";
      if (restartScriptBtn) restartScriptBtn.style.display = "none";
    }
    if (phaseLabel) phaseLabel.textContent = getStageText(currentElKey);
  } else {
    activeStageIdx = 0;
    pendingStageIdx = 0;
    startBtn.textContent = "Restart Session";
    if (restartScriptBtn) restartScriptBtn.style.display = "none";
    if (phaseLabel) phaseLabel.textContent = "Session Complete";
  }

  if (completed) {
    afterSlider.value = Math.max(0, Number(beforeSlider.value) - 2);
    afterVal.textContent = afterSlider.value;
    setAfterPanelEnabled(true);
    if (afterPanel) afterPanel.open = true;
  }
}

function startSession() {
  if (running) return;
  const isResumingNextStage = pendingStageIdx > 0;
  const resumeIdx = pendingStageIdx;
  setAfterPanelEnabled(false);

  const preset = PRESETS[currentPresetKey] || { label: ELEMENTS[currentElKey].name, stages: [{ el: currentElKey }] };
  const stages = preset.stages;
  const ratio = RATIOS[ratioSelect.value];
  const method = methodSelect.value;
  const continuous = isContinuousMode();
  const defaultCycles = continuous ? 1 : Number(cyclesSelect.value);

  let stageIdx = isResumingNextStage && resumeIdx < stages.length ? resumeIdx : 0;
  activeStageIdx = stageIdx;
  pendingStageIdx = 0;
  startBtn.textContent = "Session Running...";
  startBtn.disabled = true;
  if (stopBtn) stopBtn.style.display = "inline-block";
  if (restartScriptBtn) {
    restartScriptBtn.style.display = (stages.length > 1 && stageIdx > 0) ? "inline-block" : "none";
  }

  running = true;
  requestWakeLock();
  startDrone(getElementFreq(stages[stageIdx].el));

  function getBeatMs() { return Math.round(getBeatSec() * 1000); }

  function runStage() {
    if (!running) return;
    activeStageIdx = stageIdx;
    const stage = stages[stageIdx];
    const el = ELEMENTS[stage.el];
    const totalCycles = continuous ? Infinity : (stage.cycles || defaultCycles);

    clearAllPacerStates();
    renderActiveElement(stage.el, false);
    if (stageIdx > 0) retuneDrone(getElementFreq(stage.el));

    const activeOrb = getActiveOrbEl();
    const liveTextEl = activeOrb ? activeOrb.querySelector(".orb-live-text") : null;
    if (activeOrb) activeOrb.classList.add("is-pacer-active");

    const note = el.noteBase;
    const chantWord = el.phoneticDisplay;
    const hasHold = ratio.hold > 0;
    const phases = [];
    if (ratio.inhale) {
      phases.push({
        type: "inhale",
        label: method === "C" ? `Inhale • Chant "${chantWord}" Silently on ${note}` : "Inhale",
        sec: ratio.inhale
      });
    }
    if (ratio.hold) {
      phases.push({
        type: "hold",
        label: (method === "B" || method === "C") ? `Hold • Chant "${chantWord}" Silently on ${note}` : "Hold (Still Vessel)",
        sec: ratio.hold
      });
    }
    if (ratio.exhale) {
      let exLabel = "Exhale";
      if (method === "A") exLabel = `Exhale • Chant "${chantWord}" on ${note}`;
      else if (!hasHold && (method === "B" || method === "C")) exLabel = `Exhale • Chant "${chantWord}" Silently on ${note}`;
      phases.push({ type: "exhale", label: exLabel, sec: ratio.exhale });
    }
    if (ratio.rest) phases.push({ type: "rest", label: "Rest", sec: ratio.rest });

    let cycle = 1;
    let pIdx = 0;

    function runPhase() {
      if (!running) return;
      const p = phases[pIdx];
      let count = 1;
      const beatMs = getBeatMs();
      if (activeOrb) {
        activeOrb.style.transition = `transform ${beatMs}ms ease-in-out, color 0.3s ease, filter 0.25s ease`;
      }
      if (phaseLabel) {
        phaseLabel.textContent = continuous
          ? `${p.label} — Cycle ${cycle} (Continuous)`
          : `${p.label} — Cycle ${cycle}/${totalCycles}`;
      }
      playPhaseChime(p.type);

      function tick() {
        if (!running) return;
        const isMantraBeat =
          (p.type === "inhale" && method === "C") ||
          (p.type === "hold" && (method === "B" || method === "C")) ||
          (p.type === "exhale" && (method === "A" || (!hasHold && (method === "B" || method === "C"))));

        playDrumPulse();

        if (isMantraBeat) {
          if (liveTextEl) {
            liveTextEl.textContent = chantWord;
            liveTextEl.classList.add("is-mantra");
          }
          if (activeOrb) {
            activeOrb.classList.add("mantra-pulse");
            setTimeout(() => activeOrb.classList.remove("mantra-pulse"), Math.min(360, beatMs * 0.45));
          }
          playMantraChime();
        } else {
          if (liveTextEl) {
            liveTextEl.textContent = count;
            liveTextEl.classList.remove("is-mantra");
          }
          if (activeOrb) activeOrb.classList.remove("mantra-pulse");
          playCountChime();
        }

        const minScale = 0.88;
        const maxScale = 1.24;
        const progress = count / p.sec;
        if (activeOrb) {
          if (p.type === "inhale") {
            const s = minScale + (maxScale - minScale) * progress;
            activeOrb.style.transform = `scale(${s.toFixed(3)})`;
          } else if (p.type === "hold") {
            activeOrb.style.transform = `scale(${maxScale})`;
          } else if (p.type === "exhale") {
            const s = maxScale - (maxScale - minScale) * progress;
            activeOrb.style.transform = `scale(${s.toFixed(3)})`;
          } else if (p.type === "rest") {
            activeOrb.style.transform = `scale(${minScale})`;
          }
        }

        if (count >= p.sec) {
          pIdx++;
          if (pIdx >= phases.length) {
            pIdx = 0;
            cycle++;
            if (!continuous && cycle > totalCycles) {
              stageIdx++;
              if (stageIdx >= stages.length) {
                timer = setTimeout(() => stopSession(true), beatMs);
              } else {
                timer = setTimeout(() => {
                  const nextStage = stages[stageIdx];
                  pendingStageIdx = stageIdx;
                  activeStageIdx = stageIdx;
                  running = false;
                  clearTimeout(timer);
                  stopDrone();
                  releaseWakeLock();
                  clearAllPacerStates();
                  startBtn.disabled = false;
                  if (stopBtn) stopBtn.style.display = "none";
                  if (restartScriptBtn) restartScriptBtn.style.display = "inline-block";
                  renderActiveElement(nextStage.el, true);
                  startBtn.textContent = `Start ${getShortElName(nextStage.el)}`;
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

    runPhase();
  }

  runStage();
}

startBtn.addEventListener("click", startSession);
stopBtn.addEventListener("click", () => stopSession(false));

if (restartScriptBtn) {
  restartScriptBtn.addEventListener("click", () => {
    stopSession(false);
    pendingStageIdx = 0;
    activeStageIdx = 0;
    const preset = PRESETS[currentPresetKey] || { stages: [{ el: currentElKey }] };
    renderActiveElement(preset.stages[0].el, true);
    startBtn.textContent = "Start Session";
    startBtn.disabled = false;
    if (stopBtn) stopBtn.style.display = "none";
    restartScriptBtn.style.display = "none";
    clearAllPacerStates();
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

saveLogBtn.addEventListener("click", () => {
  const logs = JSON.parse(localStorage.getItem("bm_lab_logs") || "[]");
  const preset = PRESETS[currentPresetKey];
  logs.unshift({
    date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    element: preset ? preset.label : ELEMENTS[currentElKey].name,
    mode: PRACTICE_LABELS[practiceMode] || "Simple Breathwork",
    method: methodSelect.value,
    ratio: RATIOS[ratioSelect.value].label,
    distortion: distortionSelect.value,
    thought: thoughtInput.value.trim(),
    intent: intentInput.value.trim(),
    reframe: reframeInput.value.trim(),
    before: beforeSlider.value,
    after: afterSlider.value
  });
  localStorage.setItem("bm_lab_logs", JSON.stringify(logs));
  setAfterPanelEnabled(false);
  distortionSelect.value = "";
  exampleIndex = 0;
  thoughtInput.value = "";
  intentInput.value = "";
  reframeInput.value = "";
  [thoughtInput, intentInput, reframeInput].forEach(autoResizeTextarea);
  updateThoughtPlaceholders();
  updateExampleBtnLabel(null);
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

setAfterPanelEnabled(false);
selectPreset("earth");
checkHighCharge();
updateThoughtPlaceholders();
updateExampleBtnLabel(null);
renderLogs();

function upgradeSelectToPills(selectEl) {
  if (!selectEl || selectEl.dataset.pillsReady) return;
  selectEl.dataset.pillsReady = "true";
  selectEl.classList.add("has-pills");

  const wrap = document.createElement("div");
  wrap.className = "pill-group";
  wrap.setAttribute("role", "group");

  const buttons = [];

  Array.from(selectEl.options).forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.textContent = opt.textContent;
    btn.dataset.value = opt.value;

    btn.addEventListener("click", () => {
      selectEl.value = opt.value;
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
      syncPills();
    });

    buttons.push(btn);
    wrap.appendChild(btn);
  });

  function syncPills() {
    buttons.forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.value === selectEl.value);
    });
  }

  selectEl.addEventListener("change", syncPills);
  selectEl.insertAdjacentElement("afterend", wrap);
  syncPills();

  // Expose sync helper so preset changes keep pills highlighted
  selectEl._syncPills = syncPills;
}

// Convert the 5 short dropdowns to one-tap pill buttons
[
  practiceStyleSelect,
  ratioSelect,
  methodSelect,
  cyclesSelect,
  octaveSelect
].forEach(upgradeSelectToPills);
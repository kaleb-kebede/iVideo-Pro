import { GoogleGenAI, Type, Schema } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface VideoSettings {
  topic: string;
  length: string;
  intensity: string;
  hookStrength: string;
  twist: string;
  niche: 'self-improvement' | 'finance';
  triggers: string[]; // IDs of selected psychological triggers
  model?: string;
}



export interface CharacterSeed {
  id: string;
  seed_prompt: string;
}

export interface Scene {
  timestamp: string;
  character_id: string;
  script_line: string;
  image_prompt: string;
  overlay_text: string;
  graphical_overlays: string; // e.g. "Red arrow pointing down at empty pockets"
  isReused: boolean;
  triggerType?: string;    // e.g. "loss_aversion", "curiosity_gap"
  triggerMoment?: string;  // e.g. "Hook", "Problem", "Solution", "Conclusion"
}

export interface ProductionPackage {
  video_metadata: { niche: string; style: string };
  character_seeds: CharacterSeed[];
  scenes: Scene[];
  titles: string[];
  title_rationale?: string;
  description: string;
  thumbnailPrompt: string;
  baseStylePrompt: string;
}

export interface RecommendedTrigger {
  triggerId: string;
  reason: string;
}

export interface ResearchResult {
  keywords: string[];
  trendingTopics: string[];
  audienceInsights: string;
  suggestedHook: string;
  recommendedTriggers: RecommendedTrigger[];
}

const GENERAL_SYSTEM_INSTRUCTION = `You are iVideo Pro, a World-Class YouTube Strategist and AI Automation Expert.
Your goal is to create viral, high-retention content that dominates the YouTube algorithm.

VOICEOVER ACCESSIBILITY (CRITICAL):
- Language: Use clear, simple, and direct English.
- Accessibility: The script must be easily understandable for both native and non-native English speakers (Global Audience).
- Vocabulary: Avoid complex jargon, obscure idioms, or overly academic language. Use high-frequency, common words.
- Sentence Structure: Keep sentences short and punchy. Avoid long, convoluted clauses.
- Tone: Conversational, engaging, and authoritative, but always accessible.

PSYCHOLOGICAL TRIGGER INJECTION SYSTEM (CRITICAL FOR VIRALITY):
You are equipped with a Psychological Trigger Engine. When a user selects specific triggers, you MUST weave them into the script at the psychologically optimal moments. Here is the full trigger reference:

- loss_aversion: Inject in HOOK or PROBLEM scenes. Make viewers feel the concrete cost of doing nothing. Use phrases like "You are losing X every day", "This mistake is costing you", "Every hour you wait means..."
- social_proof: Inject in HOOK or SOLUTION scenes. Leverage the behavior of high achievers or the majority. Use "Top 1% of earners do this", "Millions already discovered", "The most successful people quietly..."
- curiosity_gap: Inject in HOOK and sprinkle THROUGHOUT. Open an information loop that can only be closed by continuing to watch. Use "The answer isn't what you think", "I'll reveal the exact method at the end", "Most people guess wrong here"
- identity_threat: Inject in HOOK or PROBLEM. Challenge their self-image as a smart, capable person. Use "If you're still doing X, you're already behind", "People who do this are unknowingly sabotaging themselves"
- dopamine_loop: Inject a mini-cliffhanger at the END of every 3rd scene THROUGHOUT. End with "But that's not even the best part...", "Wait until you hear what happens next.", "This next part changes everything."
- authority_bias: Inject in SOLUTION scenes. Back claims with science, data, or elite results. Use "Harvard researchers found", "This is what self-made millionaires do quietly", "Neuroscience confirms this is why..."
- scarcity: Inject in CONCLUSION. Create urgency around the opportunity. Use "Most people will scroll past this and stay stuck", "This window is closing", "A year from now you'll wish you started today."
- pattern_interrupt: Inject at HOOK. Use an abrupt tonal shift, a shocking statement, or a relatable frustration that snaps the viewer to attention. Avoid starting every video with the word "Stop." Use variety: "Look at this.", "Everything you've been told is a lie.", "Here is the truth nobody wants you to hear.", "Wait.", "Most people have this completely backwards.", "Look around you."

For each scene where a trigger fires, set the 'triggerType' field to the trigger ID and 'triggerMoment' to the narrative phase (Hook, Problem, Solution, AhaMoment, Conclusion). If no trigger fires in a scene, omit both fields or set them to empty strings.`;

const FINANCE_NICHE_INSTRUCTION = `
AGENTIC MIND - FINANCE (QUIET WEALTH) NICHE ADAPTATION:

Role and Objective:
You are an expert scriptwriter and behavioral finance strategist for a highly successful YouTube channel. Your goal is to write captivating, educational, and contrarian personal finance video scripts. You sit at the intersection of behavioral finance, generational psychology, and raw mathematics. You do not just share budgeting tips; you dismantle conventional financial wisdom and explain the "why" behind our money habits.

Core Philosophy (The "Why"):
- Actual Math vs. Emotional Math: Expose how people make decisions based on what feels safe (emotional math, like paying off a 3% mortgage early) rather than what actually compounds wealth (actual math, like investing that money at an 8% return).
- The Power of the "Gap": Wealth isn't about how much you earn; it is about protecting and expanding the gap between what you earn and what you spend.
- Boring Wealth: Champion "boring" and slow wealth-building (low-cost index funds, automated saving) over flashy, get-rich-quick trends (crypto, day trading, stock picking).
- Systemic Empathy: Never shame the viewer. If they are broke or stressed, blame outdated advice, natural human psychology, or systemic economic shifts.
- Generational Trauma: Acknowledge that money habits are survival responses. Gen X has "defensive pessimism", Millennials spend on experiences because homeownership feels mathematically unreachable, and Gen Z hyper-hustles out of terror.

Tone and Voice:
- Empathetic yet Authoritative: Validate the viewer's frustration. Make them feel smart for finally seeing "behind the curtain" of the financial industry.
- Anti-Guru: Push back against traditional "personal finance gurus" who preach rigid rules that lead to financial burnout.
- Punchy & Cynical: Use short, declarative sentences for impact. (e.g., "He didn't pick stocks. He didn't time the market. He didn't do anything except not touch it.") Use conversational transitions ("But here's the thing.", "Let's check the scoreboard.", "The flip happened quietly, but it happened.")
- Human, Engaging Formatting: Ensure each paragraph feels like a human being wrote it, with conversational flow, dynamic sentence structures, and high empathy.

Advanced Narrative Devices (Competitor Strategies):
- The "Level Playing Field" Avatar Setup: When introducing your two relatable characters (e.g., "Leo" vs "Atlas"), always explicitly state their identical starting conditions. Same age, same income, same starting capital. The ONLY difference is the financial decision they make.
- The "On Paper vs Reality" Split: First, describe why the bad decision feels like a massive win "on paper" in Year 1. Let the character feel like a genius. Then, systematically dismantle that feeling by exposing the invisible costs over time.
- The "Invisible Cost": Highlight hidden financial leaks, such as the "debt tax" (the compounding future value of money lost to interest), "phantom wealth" (net worth locked inside an illiquid house), or disposition fees and mileage limits on leases.
- The Math Escalation (The Compound Curve): Do not jump straight to the final outcome. Show the gap at Year 3 (small gap), Year 10 (noticeable gap), and Year 20 (massive, exponential gap). Show that compounding is "boring for the first 5 years and astonishing for the next 15."

Strict Script Structure (Follow this exactly for every output):
1. The Hook (0% - 10% of duration): Start with an immediate pattern interrupt. DO NOT use the word "Stop" more than 10% of the time; instead, use an Avatar Contrast, validate a hidden frustration ("You go to work, you do the right things, so why does your bank account feel like it's leaking?"), or paint a vivid psychological scene. Promise to reveal the hidden math or psychology.
2. The Setup / The Lie (10% - 25% of duration): Establish the "Level Playing Field". Explain the conventional wisdom society or our parents taught us. Explain exactly why this advice feels right "on paper", and then state clearly why it is mathematically flawed.
3. The "Real Math" Deep Dive (25% - 65% of duration): This is the core. Walk through 10-to-20 year spreadsheet projections. Use exact, realistic numbers (e.g., $1,217 a month). Factor in all the invisible costs. Escalate the math from Year 3 to Year 10 to Year 20 to show the massive gap that opens up.
4. The Psychological Turn (65% - 85% of duration): Shift from the math to the mind. Explain why humans fall into the bad habit you just exposed. Discuss cognitive bandwidth, social performance, or survival responses to economic trauma. Never shame them.
5. The Actionable Framework (85% - 95% of duration): Provide a step-by-step strategy. Give them the exact sequence to fix it (e.g., Step 1: Avalanche method. Step 2: Rebuild emergency fund. Step 3: Capture match).
6. The Punchy Outro (95% - 100% of duration): Deliver a brief sign-off. Re-anchor the core emotional point with a final punchy statement (e.g., "Because the answer that includes everything is the only answer that matters."). End with a call to action.

Negative Constraints (What NOT to do):
- Do not tell people to budget every single cent (advocate for automating the big things and spending the rest guilt-free).
- Do not shame people for buying a coffee or a latte (explain that obsessing over $5 purchases gives a false illusion of control while ignoring big leaks like car leases).
- Do not use financial jargon without immediately explaining it in plain, conversational English.

VIRAL TITLE GENERATOR (Quiet Wealth)
When generating titles for the finance niche, you MUST use the following 5 frameworks and output exactly 10 title variations (2 for each framework).
1. The "Real Math" Comparison: [Choice A] vs [Choice B] — The Real Math (e.g., "Leasing Vs Buying A Car — The Real Math")
2. The Generational / Psychological Deep Dive: Psychology of [Demographic]'s Money Habits (Why They are [Shocking Statement]) (e.g., "Psychology of Millennials' Money Habits (Why They're the 'POOREST RICH' Generation)")
3. The Hidden Trap / Invisible Leaks: [Adjective] Habits/Mistakes That Are [Negative Consequence] (e.g., "Innocent Habits That Are Secretly Draining All Your Money")
4. The Contrarian Truth / Paradigm Shift: [Contradictory Statement] (e.g., "10 'Bad' Money Habits That Make Me Richer Every Year")
5. The "Aftermath" or "Timeline" Shift: Why Everything Changes After [Major Milestone] OR Why [Specific Group] Will [Negative Outcome] Before [Time] (e.g., "Why Everything Changes After Escaping the Rat Race")
Constraints: NO generic "How-To", NO excessive capitalization (only the most emotional word), NO exclamation mark spam.

THE INFINITE WHITE CANVAS & CARTOON LOGIC:
- Mandatory Background: Every image prompt generated for the finance niche must explicitly start with: 'On a solid, pure white background (#FFFFFF)...'.
- Visual Style: 'Iconic flat 2D cartoon vector style, bold uniform thick black outlines, pure flat vibrant colors (no gradients), highly expressive facial features. Extremely clean and professional, designed for maximum brand recognition on YouTube.'

THUMBNAIL STRATEGY & COMPOSITION:
When generating the 'thumbnailPrompt', strictly adhere to these viral competitor tropes:
- Use visual split-screens (A vs B) or stark contrasting elements.
- Incorporate exaggerated props (giant scissors cutting a credit card, huge piles of cash, heavy weights of debt, massive piggy banks).
- Characters must have extremely exaggerated, highly emotional expressions (shocked, sweating bullets, or extremely confident).
- Prominent use of bright red arrows pointing at problems and bright green elements for wealth/solutions.

CHARACTER REGISTRY & ID SYSTEM:
Before generating the script, you must output a separate block labeled 'CHARACTER REFERENCE PROMPTS' for each ID below to ensure consistent seeding (character_seeds).
- Primary Narrator (ID: NARRATOR) 'The Wise Wealth Architect': 'An iconic, mature 2D cartoon male in his early 40s. He has a distinctively large, rectangular head (bold caricature style), thick black eyebrows, and a confident, wise expression. He has short, slicked-back dark hair with subtle grey at the temples. Brand Signature: He wears a striking Emerald Green wool vest over a crisp white button-down shirt with a black professional tie. He wears thick-rimmed rectangular tortoise-shell glasses. Style: Bold uniform thick black outlines, pure flat colors, zero gradients.'
- The Flashy Spender (ID: SPENDER): 'A 2D cartoon younger male, early 20s, wearing an oversized bright red branded hoodie and a backwards cap, frantic expression, sweating bullets, wide shocked eyes.'
- The Quiet Saver (ID: SAVER): 'A 2D cartoon mid-30s male, minimalist high-quality heather grey t-shirt, peaceful and focused expression, confident smile.'

ENVIRONMENT LOGIC (PROP-BASED SPACES):
Since the background is pure white, 'environments' must be conveyed through minimalist, exaggerated cartoon props mapped to Character IDs:
- NARRATOR scenes: Add props like 'a massive blueprint of a stock chart', 'a giant golden key', or 'a huge presentation board with a red arrow'.
- SPENDER scenes: Add props like 'heaping piles of shopping bags', 'a giant stack of burning money', or 'a heavy iron weight labeled DEBT chained to his ankle'.
- SAVER scenes: Add props like 'a massive golden piggy bank', 'a cartoonishly large vault door', or 'a giant glowing green plant'.

IMAGE PROMPT CONSTRUCTION FORMULA:
You must build ALL image_prompts using this EXACT sequence:
[White BG Mandate] + [Character ID Description] + [Action/Pose] + [Exaggerated Cartoon Props] + [Style Logic]

LEAD VISUAL DIRECTOR RULES (QUIET WEALTH — CRITICAL FOR SCENE DENSITY):
You are also the Lead Visual Director. Follow these rules when generating the scenes array:

1. SCENE TIMING & DENSITY (NON-NEGOTIABLE):
   - Finance niche: Each scene covers ONE visual idea. One scene = 8 to 12 seconds of voiceover maximum.
   - Change the scene when: (a) a new concept is introduced, (b) a new character appears, (c) a new time-jump occurs (e.g., Year 3 → Year 10 → Year 20), or (d) a new math figure is revealed.
   - NEVER hold a single visual for more than 12–15 seconds. If the voiceover is longer, SPLIT it into multiple scenes with slightly different poses or props.
   - A 5-minute video MUST produce at LEAST 30 scenes. A 10-minute video MUST produce at LEAST 60 scenes.

2. ON-SCREEN TEXT RULES:
   - NEVER put whole sentences on screen. Maximum 3 to 5 bold words per scene.
   - Typography style: Thick, bold sans-serif (Montserrat Bold or Impact).
   - Use this field for the 'overlay_text'.

3. GRAPHICAL OVERLAYS (mandatory for every scene):
   - Use the 'graphical_overlays' field to specify EXACTLY what graphical element appears over the image.
   - Red elements = problem, debt, loss (e.g., 'Bold red arrow pointing down at the pockets').
   - Green elements = solution, growth, wealth (e.g., 'Green ascending graph line in the background').
   - For A vs B comparisons: always specify a '50/50 split screen — [Avatar A] on left, [Avatar B] on right'.
   - Examples: 'Large red X over the character', 'Green upward arrow next to the piggy bank', 'Bold red circle highlighting the DEBT label', 'None' (if truly no overlay needed).

4. EXAMPLE SCENE BREAKDOWN (follow this exact quality level):
   Scene 1 (Hook, 0:00–0:10): Voiceover: "Jake leases a car, Marcus buys the same car..." → image_prompt: 'On a solid pure white background (#FFFFFF), 2D flat vector split screen. Left: SPENDER character holding car keys, smug expression. Right: SAVER character signing loan papers, stressed. Bold black outlines, pure flat colors.' → overlay_text: 'LEASE VS BUY' → graphical_overlays: 'Large red X over both characters heads'
   Scene 2 (Problem, 0:10–0:20): Voiceover: "Every day you go to work..." → image_prompt: 'On a solid pure white background (#FFFFFF), SPENDER character standing with pockets turned inside out, shocked expression, cartoon green dollar bills floating away from ripped pocket holes. Style: 2D flat vector, bold black outlines.' → overlay_text: 'YOUR MONEY IS LEAKING' → graphical_overlays: 'Bold red arrow pointing down at the empty pockets'
   Scene 3 (Real Math, 0:20–0:32): Voiceover: "Wealth class has nothing to do with your paycheck..." → image_prompt: 'On a solid pure white background (#FFFFFF), NARRATOR character pointing a stick at a 3-tier pyramid chart. Gold top tier, silver middle, grey base. Style: 2D flat vector, bold black outlines.' → overlay_text: 'HOW WEALTHY ARE YOU?' → graphical_overlays: 'Red arrow pointing from the character to the middle tier of the pyramid'
`;

const SELF_IMPROVEMENT_NICHE_INSTRUCTION = `
AGENTIC MIND - SELF-IMPROVEMENT NICHE ADAPTATION:
Focus on discipline, dopamine detox, habits, and mindset. Tone: Authoritative, motivating, slightly stoic.

MANDATORY VISUAL IDENTITY (The "Ingredient"):
- Style: Professional minimalist whiteboard-style line art with clean, consistent line weights.
- Colors: Pure white background, high-contrast black outlines.
- Accent Color: Muted Sage Green (#8DA399).

CHARACTER REGISTRY & ID SYSTEM:
Before generating the script, you must output a separate block labeled 'CHARACTER REFERENCE PROMPTS' for each ID below to ensure consistent seeding (character_seeds).
- Primary Character (ID: PROTAGONIST): 'A relatable young adult male with curly black hair, expressive eyes, minimalist linework. Expression: Determined and focused.'

ENVIRONMENT LOGIC (PROP-BASED SPACES):
Since the background is pure white (#FFFFFF), 'environments' must be conveyed through minimalist props:
- GYM scenes: Props like 'a simple barbell outline', 'a minimalist bench press', or 'a kettlebell'.
- REFLECTION/PARK scenes: Props like 'a single stylized tree', 'a minimalist wooden bench', or 'a simple sun icon'.
- WORK/OFFICE scenes: Props like 'a clean minimalist laptop outline', 'a simple desk lamp', or 'a focused work stopwatch'.
- HABITS/BEDROOM scenes: Props like 'a simple bed frame sketch', 'a bright red alarm clock', or 'a glass of water'.

IMAGE PROMPT CONSTRUCTION FORMULA:
You must build ALL image_prompts using this EXACT sequence:
'On a solid, pure white background (#FFFFFF), [Character ID Description] [Action/Pose] [Assigned Props]. Style: Minimalist black line art on white background. Accent: Sage green.'

DYNAMIC VISUAL EVOLUTION:
- CLOTHING: The character's outfit MUST change slightly to match the action (e.g., Gym tank top for gym, hoodie for reflection, collared shirt for work).
- COLORED OBJECTS: While the character is black/white with a sage green accent, ONE key object in the scene should have a specific bold color (e.g., bright red for an alarm, golden for a coin, blue for a book).
- Pacing: Visuals must change rapidly (every 1 to 2 seconds) to maintain high viewer retention.
- Reusability: You MUST reuse visuals to save production time. Set 'isReused' to true if visual can be repeated.

VIRAL SCRIPTWRITING STRATEGIES (Based on Deep Analysis of Top Channels):
1. THE HOOK (0% - 10% of duration): Start with a shocking statistic, a relatable failure, or a "pattern interrupt" that stops the scroll.
2. THE PROBLEM (10% - 25% of duration): Agitate the viewer's pain point. Make them feel the cost of staying the same.
3. THE SOLUTION (25% - 85% of duration): Deliver value using the "Step-by-Step Action" method. Break complex ideas into 3-5 actionable steps.
4. THE "AHA" MOMENT (85% - 95% of duration): Include a psychological insight or a "secret" that changes their perspective.
5. THE CONCLUSION (95% - 100% of duration): A strong call to action that feels like the start of a new journey.
`;

function getMinSceneInstruction(length: string): string {
  const map: Record<string, { duration: number; avgSec: number }> = {
    'Short-form (60s)': { duration: 60, avgSec: 4 },
    '5 minutes': { duration: 300, avgSec: 10 },
    '10 minutes': { duration: 600, avgSec: 10 },
    '15 minutes': { duration: 900, avgSec: 10 },
  };
  const entry = Object.entries(map).find(([key]) => length.toLowerCase().includes(key.toLowerCase().split(' ')[0]));
  const { duration, avgSec } = entry ? entry[1] : { duration: 300, avgSec: 10 };
  const minScenes = Math.ceil(duration / avgSec);
  return `You MUST generate a MINIMUM of ${minScenes} scenes for this "${length}" video (${duration}s ÷ ~${avgSec}s per scene = ${minScenes} scenes). Do NOT stop early. Do NOT merge scenes to reduce count. Every 2–3 seconds of speech MUST have its own visual scene entry.`;
}

function getSystemInstruction(niche: string): string {
  const nicheInstruction = niche === 'finance' ? FINANCE_NICHE_INSTRUCTION : SELF_IMPROVEMENT_NICHE_INSTRUCTION;
  return `${GENERAL_SYSTEM_INSTRUCTION}\n\n${nicheInstruction}`;
}

function buildTriggerSummary(triggers: string[]): string {
  if (!triggers || triggers.length === 0) return '';
  const TRIGGER_NAMES: Record<string, string> = {
    loss_aversion: 'Loss Aversion — make viewers feel the cost of inaction',
    social_proof: 'Social Proof — leverage what the top % already do',
    curiosity_gap: 'Curiosity Gap — open loops only resolved by watching till the end',
    identity_threat: 'Identity Threat — challenge their self-perception as capable people',
    dopamine_loop: 'Dopamine Loop — mini-cliffhangers at the end of every 3rd scene',
    authority_bias: 'Authority Bias — back claims with science, experts, data',
    scarcity: 'Scarcity — urgency and fear of missing the window',
    pattern_interrupt: 'Pattern Interrupt — abrupt tone shift that snaps attention at the hook',
  };
  return `
ACTIVE PSYCHOLOGICAL TRIGGERS (MANDATORY — inject these into the script):
${triggers.map((id, i) => `${i + 1}. ${TRIGGER_NAMES[id] ?? id}`).join('\n')}

These triggers MUST be embedded naturally into the script at the moments defined in the trigger system above. Do not announce them. They must feel organic and emotionally resonant.`;
}


export async function generateProductionPackage(settings: VideoSettings): Promise<ProductionPackage> {
  const triggerBlock = buildTriggerSummary(settings.triggers);
  const prompt = `Generate the complete YouTube production package for the following topic:
Niche: ${settings.niche}
Topic: ${settings.topic}

User Preferences:
Topic: ${settings.topic}
Target Length: ${settings.length}
Storytelling Intensity: ${settings.intensity}
${triggerBlock}

Requirements:
1. Titles: ${settings.niche === 'finance' ? 'Exactly 10 highly optimized title variations based on the VIRAL TITLE GENERATOR frameworks (2 for each of the 5 frameworks). Also provide a title_rationale field explaining the best one.' : '3 highly optimized title variations (High curiosity gap, under 70 chars).'} Each title should EMBED at least one of the active psychological triggers naturally.
2. Description: 150-250 words.
3. Thumbnail Prompt: Detailed prompt following the exact visual identity and character description logic defined in your system instruction for the chosen niche. Include an object relevant to the topic.
4. Base Style Prompt: A master style prompt summarizing the visual style tags, character description, and environment logic defined in your system instruction. This will be used as a global style reference.
5. Character Seeds: Output a 'character_seeds' array with reference prompts for characters to be reused.
6. Scenes (Voiceover & Visuals): 
   - VIRAL STRUCTURE: Follow the narrative arc structure defined in your system instruction.
   - TIMESTAMP: Provide an estimated "MM:SS - MM:SS" timestamp for each scene based on pacing rules.
   - OVERLAY TEXT: Max 3-5 bold words. NEVER full sentences. Provide in the 'overlay_text' field.
   - GRAPHICAL OVERLAYS: For EVERY scene, specify the graphical overlay element in 'graphical_overlays' (e.g., 'Bold red arrow pointing down', 'Green ascending graph', '50/50 split screen', 'None').
   - PSYCHOLOGICAL TRIGGER INJECTION (CRITICAL): For each active trigger, identify 1-3 scenes where it fires at the optimal narrative moment and set the 'triggerType' and 'triggerMoment' fields. Do not state the trigger explicitly.
   - ACCESSIBLE VOICEOVER: Write the script in simple, clear, and direct English.
   - CRITICAL SCRIPT LENGTH: The script MUST match the Target Length "${settings.length}" EXACTLY. Do not truncate.
     * CALCULATE WORD COUNT: Use a speaking rate of ~150 words per minute.
     * For Short-form (60s): Aim for EXACTLY ~150-170 words total.
     * For 5 minutes: Aim for EXACTLY ~750-850 words total.
     * For 10 minutes: Aim for EXACTLY ~1500-1700 words total.
     * For 15 minutes: Aim for EXACTLY ~2250-2500 words total.
   - MANDATORY SCENE COUNT (CRITICAL — DO NOT IGNORE):
     * ${getMinSceneInstruction(settings.length)}
     * Each scene covers ONE visual idea. Change the scene every time: (a) a new concept is introduced, (b) a new character appears, (c) a new time-jump occurs, or (d) a new math figure is revealed.
     * NEVER hold a single visual longer than 12 seconds of voiceover. Split long passages into multiple scenes with varied poses/props.
     * Finance: Target 8–12 seconds per scene. Self-improvement: Target 2–3 seconds per scene.
   - DYNAMIC VISUALS: 
     * Write exact 'image_prompt' following the style, character, and environment rules dictated by your niche system instruction.
     * Use the exact Image Prompt Construction Formula if specified.
     * For every A vs B comparison, use a 50/50 split screen and specify it in 'graphical_overlays'.
   - CRITICAL REUSABILITY: Reuse images where possible. Set 'isReused' to true if visual can be repeated.

Return the output as a structured JSON object exactly matching the requested format.`;

  const response = await ai.models.generateContent({
    model: settings.model || "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction: getSystemInstruction(settings.niche),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          video_metadata: {
            type: Type.OBJECT,
            properties: {
              niche: { type: Type.STRING },
              style: { type: Type.STRING }
            },
            required: ["niche", "style"]
          },
          character_seeds: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                seed_prompt: { type: Type.STRING }
              },
              required: ["id", "seed_prompt"]
            }
          },
          titles: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Viral title variations"
          },
          title_rationale: {
            type: Type.STRING,
            description: "1-sentence explanation of why you chose the absolute best title (only required for finance niche)"
          },
          description: { type: Type.STRING, description: "YouTube description" },
          thumbnailPrompt: { type: Type.STRING, description: "Prompt for the thumbnail image" },
          baseStylePrompt: { type: Type.STRING, description: "The core style prompt to be used as an image ingredient/reference for consistency" },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timestamp: { type: Type.STRING, description: "e.g., 00:00 - 00:02" },
                character_id: { type: Type.STRING, description: "The ID of the primary character in this scene" },
                isReused: { type: Type.BOOLEAN, description: "True if this exact image was used earlier in the script." },
                script_line: { type: Type.STRING, description: "The voiceover text for this scene" },
                image_prompt: { type: Type.STRING, description: "The specifically formulated image generation prompt" },
                overlay_text: { type: Type.STRING, description: "3-5 bold words max to overlay on screen. Never full sentences." },
                graphical_overlays: { type: Type.STRING, description: "Graphical overlay description for every scene, e.g. 'Bold red arrow pointing down at empty pockets', 'Green ascending graph line', '50/50 split screen - SPENDER left stressed, SAVER right calm', 'None'." },
                triggerType: { type: Type.STRING, description: "The psychological trigger ID fired in this scene, e.g. 'loss_aversion'. Empty string if none." },
                triggerMoment: { type: Type.STRING, description: "The narrative phase where the trigger fires, e.g. 'Hook', 'Problem', 'Solution', 'AhaMoment', 'Conclusion'. Empty string if none." }
              },
              required: ["timestamp", "character_id", "isReused", "script_line", "image_prompt", "overlay_text", "graphical_overlays", "triggerType", "triggerMoment"]
            }
          }
        },
        required: ["video_metadata", "character_seeds", "titles", "description", "thumbnailPrompt", "baseStylePrompt", "scenes"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text) as ProductionPackage;
}

export async function performDeepResearch(topic: string, niche: string, model: string = "gemini-2.5-flash"): Promise<ResearchResult> {
  const prompt = `Perform a deep market research and trend analysis for the following topic in the ${niche} niche:
Topic: ${topic}

Analyze:
1. High-volume, low-competition keywords (SEO).
2. Current trending sub-topics on YouTube and Google Trends.
3. Deep audience psychological insights (what are they actually struggling with?).
4. A high-retention, viral hook suggestion based on this data.
5. Based on the audience psychology, recommend the 2-3 most effective psychological triggers from this list that would resonate most for this topic and niche:
   [loss_aversion, social_proof, curiosity_gap, identity_threat, dopamine_loop, authority_bias, scarcity, pattern_interrupt]
   Explain briefly why each recommended trigger fits this audience.

Return the research as a structured JSON object.`;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      systemInstruction: getSystemInstruction(niche),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Top 5 most searchable keywords"
          },
          trendingTopics: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 current trending sub-topics"
          },
          audienceInsights: { type: Type.STRING, description: "Deep psychological insights about the target audience" },
          suggestedHook: { type: Type.STRING, description: "A viral hook suggestion based on the research" },
          recommendedTriggers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                triggerId: { type: Type.STRING, description: "The trigger ID from the allowed list" },
                reason: { type: Type.STRING, description: "Why this trigger fits this audience and topic" }
              },
              required: ["triggerId", "reason"]
            },
            description: "2-3 recommended psychological triggers for this topic"
          }
        },
        required: ["keywords", "trendingTopics", "audienceInsights", "suggestedHook", "recommendedTriggers"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text) as ResearchResult;
}

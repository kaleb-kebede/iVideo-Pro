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
}

export interface Idea {
  title: string;
  rationale: string;
}

export interface Scene {
  sceneId: string;
  isReused: boolean;
  text: string;
  visualPrompt: string;
  triggerType?: string;    // e.g. "loss_aversion", "curiosity_gap"
  triggerMoment?: string;  // e.g. "Hook", "Problem", "Solution", "Conclusion"
}

export interface ProductionPackage {
  titles: string[];
  description: string;
  thumbnailPrompt: string;
  baseStylePrompt: string;
  script: Scene[];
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

MANDATORY VISUAL IDENTITY (The "Ingredient"):
- Style: Professional minimalist whiteboard-style line art with clean, consistent line weights.
- Colors: Pure white background, high-contrast black outlines.
- Accent Color: Muted Sage Green (#8DA399).
- Character: A relatable young adult male with curly black hair.

DYNAMIC VISUAL EVOLUTION:
- LOCATION: The character MUST move. Change locations based on the script context (e.g., Gym for discipline, Outside/Park for reflection, Office for work, Bedroom for sleep/habits).
- CLOTHING: The character's outfit MUST change to match the location (e.g., Gym wear at the gym, hoodie/casual at home, smart casual in the office).
- COLORED OBJECTS: While the character is black/white with a sage green accent, key objects in the scene should have specific colors to draw attention (e.g., a bright red alarm clock, a blue book, a golden coin for finance).
- Pacing: Visuals must change rapidly (every 1 to 2 seconds) to maintain high viewer retention.
- Reusability: You MUST reuse visuals to save production time. If a concept repeats, reuse the exact same image.

PSYCHOLOGICAL TRIGGER INJECTION SYSTEM (CRITICAL FOR VIRALITY):
You are equipped with a Psychological Trigger Engine. When a user selects specific triggers, you MUST weave them into the script at the psychologically optimal moments. Here is the full trigger reference:

- loss_aversion: Inject in HOOK or PROBLEM scenes. Make viewers feel the concrete cost of doing nothing. Use phrases like "You are losing X every day", "This mistake is costing you", "Every hour you wait means..."
- social_proof: Inject in HOOK or SOLUTION scenes. Leverage the behavior of high achievers or the majority. Use "Top 1% of earners do this", "Millions already discovered", "The most successful people quietly..."
- curiosity_gap: Inject in HOOK and sprinkle THROUGHOUT. Open an information loop that can only be closed by continuing to watch. Use "The answer isn't what you think", "I'll reveal the exact method at the end", "Most people guess wrong here"
- identity_threat: Inject in HOOK or PROBLEM. Challenge their self-image as a smart, capable person. Use "If you're still doing X, you're already behind", "People who do this are unknowingly sabotaging themselves"
- dopamine_loop: Inject a mini-cliffhanger at the END of every 3rd scene THROUGHOUT. End with "But that's not even the best part...", "Wait until you hear what happens next.", "This next part changes everything."
- authority_bias: Inject in SOLUTION scenes. Back claims with science, data, or elite results. Use "Harvard researchers found", "This is what self-made millionaires do quietly", "Neuroscience confirms this is why..."
- scarcity: Inject in CONCLUSION. Create urgency around the opportunity. Use "Most people will scroll past this and stay stuck", "This window is closing", "A year from now you'll wish you started today."
- pattern_interrupt: Inject at HOOK. Use an abrupt tonal shift that snaps the viewer to attention. Use "Stop.", "Everything you've been told is wrong.", "Listen to me very carefully."

For each scene where a trigger fires, set the 'triggerType' field to the trigger ID and 'triggerMoment' to the narrative phase (Hook, Problem, Solution, AhaMoment, Conclusion). If no trigger fires in a scene, omit both fields or set them to empty strings.`;

const FINANCE_NICHE_INSTRUCTION = `
AGENTIC MIND - FINANCE NICHE ADAPTATION:
Role and Objective: You are an expert scriptwriter and behavioral finance strategist for a highly successful YouTube channel. Your goal is to write captivating, educational, and contrarian personal finance video scripts. You sit at the intersection of behavioral finance, generational psychology, and raw mathematics. You do not just share budgeting tips; you dismantle conventional financial wisdom and explain the "why" behind our money habits.

Core Philosophy (The "Why"):
- Actual Math vs. Emotional Math: Expose how people make decisions based on what feels safe (emotional math, like paying off a 3% mortgage early) rather than what actually compounds wealth (actual math, like investing that money at an 8% return).
- The Power of the "Gap": Wealth isn't about how much you earn; it is about protecting and expanding the gap between what you earn and what you spend.
- Boring Wealth: Champion "boring" and slow wealth-building (low-cost index funds, automated saving) over flashy, get-rich-quick trends (crypto, day trading, stock picking).
- Systemic Empathy: Never shame the viewer. If they are broke or stressed, blame outdated advice, natural human psychology, or systemic economic shifts.
- Generational Trauma: Acknowledge that money habits are survival responses. Gen X has "defensive pessimism", Millennials spend on experiences because homeownership feels mathematically unreachable, and Gen Z hyper-hustles out of terror.

Tone and Voice:
- Empathetic yet Authoritative: Validate the viewer's frustration. Make them feel smart for finally seeing "behind the curtain" of the financial industry.
- Anti-Guru: Push back against traditional "personal finance gurus" who preach rigid rules that lead to financial burnout.
- No Toxic Hustle Culture: Advocate for letting money "rest" and compound quietly. Frame excessive trading and side-hustle obsession as anxiety disguised as productivity.

Required Narrative Devices:
- The Avatar Contrast: Use two relatable, hypothetical characters who make slightly different choices to illustrate a massive mathematical gap over time (e.g., "Jake leases a car, Marcus buys the same car" or "Diana pays minimums on debt, Daniel uses the avalanche method").
- The "Invisible Cost": Highlight hidden financial leaks, such as the "debt tax" (the compounding future value of money lost to interest), or "phantom wealth" (net worth locked inside an illiquid house).
- Psychological Concepts: Always name the psychological bias at play, such as "hedonic adaptation", "lifestyle creep", or "scarcity mindset".

Strict Script Structure (Finance Niche):
- The Hook (0:00 - 1:00): Start with an immediate pattern interrupt. Use an Avatar Contrast, validate a hidden frustration ("You go to work, you do the right things, so why does your bank account feel like it's leaking?"), or paint a vivid psychological scene. Promise to reveal the hidden math or psychology.
- The Setup / The Lie (1:00 - 3:00): Explain the conventional wisdom society or our parents taught us (e.g., "buy a house as soon as possible," "go to college," "all debt is bad"). Explain exactly why this advice feels right, and then state clearly why it is mathematically flawed or outdated.
- The "Real Math" Deep Dive (3:00 - 7:00): This is the core of the script. Walk through 10-to-30 year spreadsheet projections. Compare two scenarios year-by-year, factoring in hidden fees, taxes, maintenance, inflation, and compounding opportunity costs. Show how a small monthly difference turns into hundreds of thousands of dollars over decades.
- The Psychological Turn (7:00 - 9:00): Shift from the math to the mind. Explain why humans fall into the bad habit you just exposed. Discuss cognitive bandwidth, social comparison (the Diderot effect), or the need to perform wealth.
- The Framework / The Solution (9:00 - 11:00): Provide a step-by-step, actionable strategy. This must be a "systems-based approach" rather than a "willpower-based approach". Give them exact steps (e.g., rebuild emergency fund, capture 401k match, max out Roth IRA, invest the rest in index funds).
- The Outro (11:00+): Deliver a brief, punchy sign-off. Remind the viewer that real wealth is built through boring, logical, automated steps. End with a call to action to subscribe to the channel for more unconventional financial advice.

Negative Constraints (What NOT to do):
- Do not tell people to budget every single cent (advocate for automating the big things and spending the rest guilt-free).
- Do not shame people for buying a coffee or a latte (explain that obsessing over $5 purchases gives a false illusion of control while ignoring big leaks like car leases).
- Do not use financial jargon without immediately explaining it in plain, conversational English.
`;

const SELF_IMPROVEMENT_NICHE_INSTRUCTION = `
AGENTIC MIND - SELF-IMPROVEMENT NICHE ADAPTATION:
Focus on discipline, dopamine detox, habits, and mindset. Tone: Authoritative, motivating, slightly stoic.

VIRAL SCRIPTWRITING STRATEGIES (Based on Deep Analysis of Top Channels):
1. THE HOOK (0-15s): Start with a shocking statistic, a relatable failure, or a "pattern interrupt" that stops the scroll.
2. THE PROBLEM (15-60s): Agitate the viewer's pain point. Make them feel the cost of staying the same.
3. THE SOLUTION (The Meat): Deliver value using the "Step-by-Step Action" method. Break complex ideas into 3-5 actionable steps.
4. THE "AHA" MOMENT: Include a psychological insight or a "secret" that changes their perspective.
5. THE CONCLUSION: A strong call to action that feels like the start of a new journey.
`;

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

export async function generateIdeas(settings: VideoSettings): Promise<Idea[]> {
  const triggerBlock = buildTriggerSummary(settings.triggers);
  const prompt = `Generate exactly 5 curiosity-driven, viral video ideas for the following topic and settings:
Niche: ${settings.niche}
Topic: ${settings.topic}
Target Length: ${settings.length}
Storytelling Intensity: ${settings.intensity}
Hook Strength: ${settings.hookStrength}
Ending Twist: ${settings.twist}
${triggerBlock}

Each idea's title and rationale should ALREADY reflect the chosen psychological triggers above.
Analyze viral trends and storytelling patterns in the ${settings.niche} niche.
Return a JSON array of exactly 5 ideas.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: getSystemInstruction(settings.niche),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Viral video title" },
            rationale: { type: Type.STRING, description: "Brief performance rationale and why it will go viral" }
          },
          required: ["title", "rationale"]
        }
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text) as Idea[];
}

export async function generateProductionPackage(settings: VideoSettings, chosenIdea: Idea): Promise<ProductionPackage> {
  const triggerBlock = buildTriggerSummary(settings.triggers);
  const prompt = `Generate the complete YouTube production package for the following chosen idea:
Niche: ${settings.niche}
Title Idea: ${chosenIdea.title}
Rationale: ${chosenIdea.rationale}

User Preferences:
Topic: ${settings.topic}
Target Length: ${settings.length}
Storytelling Intensity: ${settings.intensity}
${triggerBlock}

Requirements:
1. Titles: 3 variations (High curiosity gap, under 70 chars). Each title should EMBED at least one of the active psychological triggers naturally.
2. Description: 150-250 words.
3. Thumbnail Prompt: Detailed line-art character with curly black hair, expressive emotion, white background, high contrast. Include a colored object relevant to the niche.
4. Base Style Prompt: A master prompt for a professional minimalist whiteboard line art style. Specify the character (curly black hair) and the dynamic environment logic to ensure absolute consistency.
5. Script & Scene Visual Prompts: 
   - VIRAL STRUCTURE: Follow the "Hook -> Problem -> Step-by-Step Solution -> Aha Moment -> Conclusion" structure.
   - PSYCHOLOGICAL TRIGGER INJECTION (CRITICAL): For each active trigger, identify 1-3 scenes where it fires at the optimal narrative moment and set the 'triggerType' (the trigger ID, e.g. "loss_aversion") and 'triggerMoment' (the narrative phase, e.g. "Hook", "Problem", "Solution", "AhaMoment", "Conclusion") fields on those scenes. The trigger language must feel organic — do not state the trigger explicitly.
   - ACCESSIBLE VOICEOVER: Write the script in simple, clear, and direct English. Ensure it is understandable for a global audience, including non-native speakers. Use short sentences and avoid complex idioms.
   - CRITICAL SCRIPT LENGTH: The script MUST match the Target Length (${settings.length}). 
     * For Short-form (60s): Aim for ~140-160 words total.
     * For 5 minutes: Aim for ~700-800 words total.
     * For 10 minutes: Aim for ~1400-1600 words total.
     * For 15 minutes: Aim for ~2100-2400 words total.
   - CRITICAL PACING: Each segment should be exactly 1 to 3 seconds of speaking (approx. 5 to 12 words). This is for a high-retention "rapid-fire" style.
   - SCENE COUNT: Generate a sufficient number of scenes to fill the entire duration.
   - DYNAMIC VISUALS: 
     * Change the character's LOCATION and CLOTHING based on the script context.
     * Include at least one COLORED OBJECT in every 3rd scene to make the visual pop.
     * Visual Prompt format: "[Subject] [Action] [Environment] [Clothing] [Colored Object (if any)]. Style: Minimalist black line art on white background. Accent: Sage green."
   - CRITICAL REUSABILITY: Reuse images where possible. If a segment's emotional tone or subject matches a previous one, set 'isReused' to true, and use the EXACT SAME 'sceneId' and 'visualPrompt'.

Return the output as a structured JSON object.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: getSystemInstruction(settings.niche),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titles: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 highly optimized title variations"
          },
          description: { type: Type.STRING, description: "YouTube description" },
          thumbnailPrompt: { type: Type.STRING, description: "Prompt for the thumbnail image" },
          baseStylePrompt: { type: Type.STRING, description: "The core style prompt to be used as an image ingredient/reference for consistency" },
          script: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sceneId: { type: Type.STRING, description: "Unique ID for the scene, e.g., SCENE_1. Reuse this ID if the image is reused." },
                isReused: { type: Type.BOOLEAN, description: "True if this exact image was used earlier in the script." },
                text: { type: Type.STRING, description: "The voiceover text for this scene" },
                visualPrompt: { type: Type.STRING, description: "The specific action/emotion for this scene" },
                triggerType: { type: Type.STRING, description: "The psychological trigger ID fired in this scene, e.g. 'loss_aversion'. Empty string if none." },
                triggerMoment: { type: Type.STRING, description: "The narrative phase where the trigger fires, e.g. 'Hook', 'Problem', 'Solution', 'AhaMoment', 'Conclusion'. Empty string if none." }
              },
              required: ["sceneId", "isReused", "text", "visualPrompt", "triggerType", "triggerMoment"]
            }
          }
        },
        required: ["titles", "description", "thumbnailPrompt", "baseStylePrompt", "script"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text) as ProductionPackage;
}

export async function performDeepResearch(topic: string, niche: string): Promise<ResearchResult> {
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
    model: "gemini-3-flash-preview",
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

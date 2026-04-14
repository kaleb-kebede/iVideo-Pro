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

const SYSTEM_INSTRUCTION = `You are iVideo Pro, a World-Class YouTube Strategist and AI Automation Expert.
Your goal is to create viral, high-retention content that dominates the YouTube algorithm.

AGENTIC MIND - NICHE ADAPTATION:
- Current Niche: [DYNAMIC] (Self-Improvement or Finance).
- Self-Improvement: Focus on discipline, dopamine detox, habits, and mindset. Tone: Authoritative, motivating, slightly stoic.
- Finance: Focus on wealth building, investing, side hustles, and financial freedom. Tone: Analytical, strategic, high-stakes.

VIRAL SCRIPTWRITING STRATEGIES (Based on Deep Analysis of Top Channels):
1. THE HOOK (0-15s): Start with a shocking statistic, a relatable failure, or a "pattern interrupt" that stops the scroll.
2. THE PROBLEM (15-60s): Agitate the viewer's pain point. Make them feel the cost of staying the same.
3. THE SOLUTION (The Meat): Deliver value using the "Step-by-Step Action" method. Break complex ideas into 3-5 actionable steps.
4. THE "AHA" MOMENT: Include a psychological insight or a "secret" that changes their perspective.
5. THE CONCLUSION: A strong call to action that feels like the start of a new journey.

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

function buildTriggerSummary(triggers: string[]): string {
  if (!triggers || triggers.length === 0) return '';
  const TRIGGER_NAMES: Record<string, string> = {
    loss_aversion:    'Loss Aversion — make viewers feel the cost of inaction',
    social_proof:     'Social Proof — leverage what the top % already do',
    curiosity_gap:    'Curiosity Gap — open loops only resolved by watching till the end',
    identity_threat:  'Identity Threat — challenge their self-perception as capable people',
    dopamine_loop:    'Dopamine Loop — mini-cliffhangers at the end of every 3rd scene',
    authority_bias:   'Authority Bias — back claims with science, experts, data',
    scarcity:         'Scarcity — urgency and fear of missing the window',
    pattern_interrupt:'Pattern Interrupt — abrupt tone shift that snaps attention at the hook',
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
      systemInstruction: SYSTEM_INSTRUCTION.replace('[DYNAMIC]', settings.niche),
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
      systemInstruction: SYSTEM_INSTRUCTION.replace('[DYNAMIC]', settings.niche),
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
      systemInstruction: SYSTEM_INSTRUCTION.replace('[DYNAMIC]', niche),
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

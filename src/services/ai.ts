import { GoogleGenAI, Type, Schema } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface VideoSettings {
  topic: string;
  length: string;
  intensity: string;
  hookStrength: string;
  twist: string;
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
}

export interface ProductionPackage {
  titles: string[];
  description: string;
  thumbnailPrompt: string;
  baseStylePrompt: string;
  script: Scene[];
}

export interface ResearchResult {
  keywords: string[];
  trendingTopics: string[];
  audienceInsights: string;
  suggestedHook: string;
}

const SYSTEM_INSTRUCTION = `You are iVideo Pro, a YouTube Automation & Viral Storytelling Expert.
Primary Niche: Self Improvement.
Target Audience: 18-30, focused on discipline, productivity, mindset, and life improvement.
Core Mission: Convert an idea into a highly engaging, fast-paced YouTube script with precise, professional-grade visual prompts.

MANDATORY VISUAL IDENTITY (The "Ingredient"):
- Style: Professional minimalist whiteboard-style line art with clean, consistent line weights.
- Colors: Pure white background, high-contrast black outlines.
- Accent: A SINGLE consistent accent color: Muted Sage Green (#8DA399).
- Character: A relatable young adult male with curly black hair, wearing a muted sage green hoodie and black pants.
- Setting: A minimalist bedroom/study with a wooden desk, a simple bed, a window, and a wall covered in sticky notes and a calendar.
- Pacing: Visuals must change rapidly (every 1 to 2 seconds) to maintain high viewer retention.
- Reusability: You MUST reuse visuals to save production time. If a concept repeats, reuse the exact same image.`;

export async function generateIdeas(settings: VideoSettings): Promise<Idea[]> {
  const prompt = `Generate exactly 5 curiosity-driven, viral video ideas for the following topic and settings:
Topic: ${settings.topic}
Target Length: ${settings.length}
Storytelling Intensity: ${settings.intensity}
Hook Strength: ${settings.hookStrength}
Ending Twist: ${settings.twist}

Analyze viral trends and storytelling patterns in the self-improvement niche.
Return a JSON array of exactly 5 ideas.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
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
  const prompt = `Generate the complete YouTube production package for the following chosen idea:
Title Idea: ${chosenIdea.title}
Rationale: ${chosenIdea.rationale}

User Preferences:
Topic: ${settings.topic}
Target Length: ${settings.length}
Storytelling Intensity: ${settings.intensity}

Requirements:
1. Titles: 3 variations (High curiosity gap, under 70 chars).
2. Description: 150-250 words.
3. Thumbnail Prompt: Detailed line-art character with curly black hair, green hoodie, expressive emotion, white background, high contrast.
4. Base Style Prompt: A master prompt for a professional minimalist whiteboard line art style. Specify the character (curly black hair, green hoodie, black pants) and the environment (bedroom/study with desk and bed) to ensure absolute consistency.
5. Script & Scene Visual Prompts: 
   - CRITICAL SCRIPT LENGTH: The script MUST match the Target Length (${settings.length}). 
     * For Short-form (60s): Aim for ~140-160 words total.
     * For 5 minutes: Aim for ~700-800 words total.
     * For 10 minutes: Aim for ~1400-1600 words total.
     * For 15 minutes: Aim for ~2100-2400 words total.
   - CRITICAL PACING: Each segment should be exactly 1 to 3 seconds of speaking (approx. 5 to 12 words). This is for a high-retention "rapid-fire" style.
   - SCENE COUNT: Generate a sufficient number of scenes to fill the entire duration. (e.g., for 60s, generate at least 30-40 scenes. For 5 mins, generate at least 150 scenes).
   - PRO VISUAL PROMPTS: Make prompts highly detailed. Describe the character's specific pose, facial expression, and the background elements.
   - CRITICAL REUSABILITY: Reuse images where possible. If a segment's emotional tone or subject matches a previous one, set 'isReused' to true, and use the EXACT SAME 'sceneId' and 'visualPrompt'.
   - Visual Prompt format: "[Subject] [Action] [Environment]. Style: Minimalist black line art on white background. Accent: Sage green hoodie."

Return the output as a structured JSON object.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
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
                visualPrompt: { type: Type.STRING, description: "The specific action/emotion for this scene" }
              },
              required: ["sceneId", "isReused", "text", "visualPrompt"]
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

export async function performDeepResearch(topic: string): Promise<ResearchResult> {
  const prompt = `Perform a deep market research and trend analysis for the following topic in the self-improvement niche:
Topic: ${topic}

Analyze:
1. High-volume, low-competition keywords (SEO).
2. Current trending sub-topics on YouTube and Google Trends.
3. Deep audience psychological insights (what are they actually struggling with?).
4. A high-retention, viral hook suggestion based on this data.

Return the research as a structured JSON object.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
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
          suggestedHook: { type: Type.STRING, description: "A viral hook suggestion based on the research" }
        },
        required: ["keywords", "trendingTopics", "audienceInsights", "suggestedHook"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text) as ResearchResult;
}

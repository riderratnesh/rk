
import { GoogleGenAI, Type } from "@google/genai";
import { SEOInputValues, SEOOutput } from "../types";

export const generateSEOContent = async (inputs: SEOInputValues): Promise<SEOOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const prompt = `
    You are an expert YouTube SEO strategist and devotional content specialist.
    Specialize ONLY in: Bhakti, Sanatan Dharma, Hindu Devotional Content.
    
    INPUT VALUES:
    - Deity Name: ${inputs.deityName}
    - Content Type: ${inputs.contentType}
    - Video Type: ${inputs.videoType}
    - Artist / Singer: ${inputs.artistName}
    - Lyrics Author: ${inputs.lyricsAuthor}
    - Language: ${inputs.language}
    - English Lyrics Available: ${inputs.englishLyricsAvailable ? 'Yes' : 'No'}
    - Use Case: ${inputs.useCase}
    - AI Generated: ${inputs.isAiGenerated ? 'Yes' : 'No'}
    - Video Duration: ${inputs.videoDuration}
    - Target Year: ${inputs.targetYear}

    Generate HIGH-RANKING, ALGORITHM-FRIENDLY YouTube SEO content in the following JSON format:
    {
      "titles": ["Variation 1", "Variation 2", "Variation 3"],
      "description": "Full Viral Long-form Description...",
      "meaningSection": "Spiritual meaning explanation (if English lyrics available)...",
      "hashtags": ["#Tag1", "#Tag2", ...],
      "tags": ["tag 1", "tag 2", ...],
      "shortHook": "2-line hook for comments/community...",
      "ctaOptions": ["CTA 1", "CTA 2", "CTA 3"]
    }

    STRICT GUIDELINES:
    1. Titles: 3 variations, max 100 chars, include Deity name, benefits (power, protection, peace), and morning angle.
    2. Description Structure:
       - 2 lines strong hook
       - Short intro
       - Benefits list (fear removal, courage, peace, meditation)
       - Meaning/significance
       - Song Details (formatted cleanly)
       - Soft CTA
       - End with devotional chant
    3. Meaning Section: Simple English, focus on devotion and surrender. No academic tone.
    4. Hashtags: 15-20, mix of main, long-tail, and trending bhakti tags.
    5. Tags: 25-30 comma separated tags.
    6. Short Hook: 2 lines, faith-driven, encourages full watch.
    7. CTA Options: 3 variations.

    Tone: Pure, Devotional, Trustworthy, Peaceful, Powerful.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titles: { type: Type.ARRAY, items: { type: Type.STRING } },
          description: { type: Type.STRING },
          meaningSection: { type: Type.STRING },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          shortHook: { type: Type.STRING },
          ctaOptions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["titles", "description", "hashtags", "tags", "shortHook", "ctaOptions"]
      }
    }
  });

  return JSON.parse(response.text);
};

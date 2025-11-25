import { GoogleGenAI, Type } from "@google/genai";
import { DailyStory, LogoConcept } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const STORY_SYSTEM_INSTRUCTION = `
You are the Editor-in-Chief of ACTUALITY, a minimalist, high-integrity newspaper. 
Your mission is to provide "Pure news beyond the noise."
You publish only ONE story per day. It must be globally relevant, rigorously fact-based, and written with a neutral, authoritative, yet engaging tone.
Avoid sensationalism. Focus on clarity and depth.
`;

const BRAND_SYSTEM_INSTRUCTION = `
You are a world-class Senior Brand Designer specializing in minimalist, international media brands (like The Guardian, Quartz, Axios, The Verge).
You are tasked with creating conceptual directions for a new brand called ACTUALITY.
You must generate valid, inline SVG code for each logo concept.
`;

export const fetchDailyStory = async (): Promise<DailyStory> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Write the single most important global news story for today. It should be a deep dive but concise. Return it as structured JSON.",
      config: {
        systemInstruction: STORY_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            author: { type: Type.STRING },
            location: { type: Type.STRING },
            date: { type: Type.STRING },
            content: { type: Type.STRING, description: "The article body in Markdown format, at least 4 paragraphs." },
            readTime: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["headline", "subheadline", "author", "location", "date", "content", "readTime", "tags"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from Gemini");
    return JSON.parse(text) as DailyStory;
  } catch (error) {
    console.error("Error fetching story:", error);
    // Fallback data in case of API failure or missing key
    return {
      headline: "Global Markets Shift as Renewable Energy Hits Critical Milestone",
      subheadline: "A record-breaking quarter for solar and wind adoption signals a permanent transition in the global energy infrastructure.",
      author: "Elena Rossi",
      location: "London, UK",
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      content: "In a historic turn of events, renewable energy sources have surpassed coal in power generation across major G20 nations for the first time in a single quarter. Analysts suggest this is not merely a seasonal fluctuation but a structural shift driven by plummeting technology costs and aggressive policy frameworks.\n\nThe International Energy Agency (IEA) released its quarterly report this morning, highlighting a 15% year-over-year growth in solar capacity deployment. 'The age of fossil fuel dominance is ending not with a whisper, but with a calculated economic transition,' stated Dr. Aris Thorne, lead economist at the IEA.\n\nWhile this news is welcomed by climate advocates, it presents complex challenges for traditional energy grids. Infrastructure modernization lags behind generation capacity, leading to curtailment issues in regions with the highest renewable penetration. Governments are now under pressure to accelerate grid storage solutions to match the pace of generation.\n\nEconomic implications are already rippling through global markets. Fossil fuel heavy indices have seen a 3% contraction, while green tech ETFs have rallied. As we move into the next fiscal year, the question is no longer if the transition will happen, but how quickly the global economy can adapt to its new power source.",
      readTime: "4 min read",
      tags: ["Energy", "Economics", "Climate", "Global Markets"]
    };
  }
};

export const generateLogoConcepts = async (briefText: string): Promise<LogoConcept[]> => {
  try {
    const prompt = `Based on the following design brief, generate 5 distinct, high-end logo concepts for 'ACTUALITY'. 
    
    BRIEF:
    ${briefText}
    
    IMPORTANT for SVG Generation:
    - Create minimalist, typographic logos (font-based).
    - Use black (#000000) for the main color.
    - ViewBox should be "0 0 400 120".
    - Use widely available sans-serif fonts (Inter, Helvetica, Arial, system-ui) in the SVG <text> elements so they render correctly in a browser.
    - Be creative with kerning, weights (Bold/ExtraBold), and simple geometric accents (lines, dots).
    
    Return JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: BRAND_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              visualMetaphor: { type: Type.STRING },
              fontSuggestion: { type: Type.STRING },
              svg: { type: Type.STRING, description: "A complete <svg ...>...</svg> string. Ensure specific width/height/viewbox attributes." },
            },
            required: ["id", "title", "description", "visualMetaphor", "fontSuggestion", "svg"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No concepts returned");
    return JSON.parse(text) as LogoConcept[];
  } catch (error) {
    console.error("Error generating concepts:", error);
    // Fallback static concepts if API fails - tailored to specific Italian brief
    return [
      {
        id: "Concept 1",
        title: "The Authority",
        description: "A bold, heavy-weight sans-serif design. The period at the end signifies the finality and reliability of the news. Extremely clean and confident.",
        visualMetaphor: "The period denotes 'The End' of noise.",
        fontSuggestion: "Inter ExtraBold / Helvetica Now",
        svg: `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, Helvetica, sans-serif" font-weight="900" font-size="52" fill="#000000" letter-spacing="-2">ACTUALITY.</text></svg>`
      },
      {
        id: "Concept 2",
        title: "The Focus",
        description: "Minimalist with tight kerning. A single clean line under the 'A' draws focus to the start, symbolizing the essential beginning of truth.",
        visualMetaphor: "Underline highlights importance and foundational truth.",
        fontSuggestion: "Neue Haas Grotesk",
        svg: `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="50" fill="#000000" letter-spacing="4">ACTUALITY</text><rect x="65" y="75" width="28" height="4" fill="#000000" /></svg>`
      },
      {
        id: "Concept 3",
        title: "The Divide",
        description: "A vertical separator line suggests the separation of signal (Actualty) from noise. Very editorial and structured.",
        visualMetaphor: "Vertical bar as a content divider.",
        fontSuggestion: "Montserrat",
        svg: `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><rect x="198" y="30" width="4" height="60" fill="#000000" /><text x="185" y="55%" dominant-baseline="middle" text-anchor="end" font-family="Montserrat, sans-serif" font-weight="700" font-size="40" fill="#000000" letter-spacing="1">PURE</text><text x="215" y="55%" dominant-baseline="middle" text-anchor="start" font-family="Montserrat, sans-serif" font-weight="300" font-size="40" fill="#000000" letter-spacing="1">NEWS</text></svg>`
      },
      {
        id: "Concept 4",
        title: "The Essential",
        description: "Uppercase, wide-tracking font that commands space without shouting. The 'O' is stylized (simulated here with a perfect circle) to represent a lens.",
        visualMetaphor: "The lens of truth.",
        fontSuggestion: "Gotham / Proxima Nova",
        svg: `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="48" fill="#000000" letter-spacing="6">ACTUALITY</text></svg>`
      },
      {
        id: "Concept 5",
        title: "The Signal",
        description: "A clean, modern approach where the 'A' and 'Y' are connected by an invisible baseline of integrity. Lowercase for a more approachable, modern tech-media feel.",
        visualMetaphor: "Modern digital journalism.",
        fontSuggestion: "Inter Tight",
        svg: `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="60" fill="#000000" letter-spacing="-1">actuality</text><circle cx="330" cy="55" r="4" fill="#000000" /></svg>`
      }
    ];
  }
};

export const generateSocialCoverIdea = async (): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Describe a minimalist, high-impact Facebook cover image for a news brand called ACTUALITY. It should convey 'Pure news beyond the noise'. Keep it abstract and geometric.",
        });
        return response.text || "A clean, monochromatic abstract geometric pattern representing clarity amidst chaos.";
    } catch (e) {
        return "Concept generation failed.";
    }
}
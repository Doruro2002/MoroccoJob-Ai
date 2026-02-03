import { GoogleGenAI, Type } from "@google/genai";
import { CVProfile, JobListing } from "../types";

const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseCVWithAI = async (text: string): Promise<CVProfile> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Parse the following CV text and extract key details into structured JSON.\n\nCV Text:\n${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          email: { type: Type.STRING },
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experienceSummary: { type: Type.STRING },
          education: { type: Type.STRING },
        },
        required: ["name", "email", "skills", "experienceSummary", "education"]
      }
    }
  });

  const parsed = JSON.parse(response.text);
  return { ...parsed, rawText: text };
};

export const fetchJobsWithAI = async (profile: CVProfile, keywords: string[], locations: string[]): Promise<JobListing[]> => {
  const ai = getAIClient();
  const searchPrompt = `As a professional career agent, find current job opportunities for this profile:
  Name: ${profile.name}
  Skills: ${profile.skills.join(', ')}
  Education: ${profile.education}
  Experience: ${profile.experienceSummary}
  
  Target Markets: ${locations.join(', ')}
  Priority Keywords: ${keywords.join(', ')}
  Focus Job Boards: LinkedIn, Recrute.ma, Emploi.ma, DreamJob.ma, Indeed.
  
  For each job found, provide: Title, Company, Location, Date Posted, URL, Match Score (1-5), and a short Match Reason.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: searchPrompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            company: { type: Type.STRING },
            location: { type: Type.STRING },
            datePosted: { type: Type.STRING },
            url: { type: Type.STRING },
            description: { type: Type.STRING },
            relevanceScore: { type: Type.NUMBER },
            matchReason: { type: Type.STRING },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            source: { type: Type.STRING }
          },
          required: ["title", "company", "url", "relevanceScore"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

import { GoogleGenAI, Type } from "@google/genai";
import { NetworkLog, MitreMapping } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Privacy Preserving: We only send metadata for analysis, not raw contents.
 */
export const getExplainableAlert = async (log: NetworkLog, mapping: MitreMapping): Promise<string> => {
  const prompt = `
    Analyze this cyber security event in a defense network and provide an "Explainable AI" summary for a SOC Analyst.
    
    EVENT DATA:
    - User: ${log.user}
    - Action: ${log.action}
    - Resource: ${log.resource}
    - Location: ${log.location}
    - Device: ${log.device}
    - Risk Score: ${log.riskScore}
    - MITRE Technique: ${mapping.technique} (${mapping.id}) - ${mapping.tactic}

    Please provide:
    1. A clear 1-sentence summary of why this is suspicious.
    2. A list of "Red Flags" detected in this specific event.
    3. Recommended immediate defense action.
    Keep the tone professional and concise. Avoid sensitive data storage mentions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "Unable to generate AI explanation at this time.";
  } catch (error) {
    console.error("Gemini Explainability Error:", error);
    return "Error communicating with AI engine for threat explanation.";
  }
};

export const conductProactiveHunt = async (logs: NetworkLog[]): Promise<string> => {
  const recentMetadata = logs.slice(0, 10).map(l => ({
    action: l.action,
    user: l.user,
    risk: l.riskScore
  }));

  const prompt = `
    Conduct a proactive threat hunt based on the last 10 defense network events:
    ${JSON.stringify(recentMetadata)}

    Identify potential "Low and Slow" lateral movement or persistent threats.
    Format your response as a tactical brief with "Observations" and "Hunt Objectives".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No insights found during proactive hunt.";
  } catch (error) {
    return "Threat hunt service currently unavailable.";
  }
};

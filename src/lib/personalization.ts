import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || "");
const modelFlash = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export interface PersonalizationData {
  company: string;
  industry: string;
  bottlenecks: string[];
  heroTitle: string;
  heroSubheadline: string;
  askAiButton: string;
  processPilotDesc: string;
  supportForgeDesc: string;
  roiHoursSaved: string;
  deploymentTime: string;
  tourSteps: {
    [key: string]: {
      header: string;
      steps: string[];
    };
  };
}

export async function getPersonalizedContent(company: string): Promise<PersonalizationData | null> {
  if (!company) return null;

  try {
    const prompt = `
      Identify the likely industry and top three operational bottlenecks for "${company}".
      Then, generate hyper-personalized web copy for a high-end AI consulting firm (Nexus AI) targeting this company.
      
      Instructions:
      1. Focus on "Speed to Market" and "4-week deployment".
      2. Keep tone professional, visionary, and high-end.
      3. Scale ROI to SMB levels (e.g., "400+ hours saved monthly").
      
      For the "tourSteps", generate a 3-step "Value-First" Guide for each product:
      - process-pilot: IDP, manual back-office tasks, overhead.
      - support-forge: RAG, customer volume, 80%+ resolution.
      - talent-flow: AI Recruiting, Time-to-Hire, technical lead.
      - nexus-crm: The God-Mode Agent Portal, unified lead profiles, command-strip.
      - insight-flow: Predictive BI, growth forecasting Q4.
      - persona-forge: Behavioral Synthesis, marketing personalization, CTR +45%.

      Each guide must start with: "How ${company} Wins with [Product Name]".

      Respond with ONLY a valid JSON object in the following format:
      {
        "company": "${company}",
        "industry": "string",
        "bottlenecks": ["bottleneck 1", "bottleneck 2", "bottleneck 3"],
        "heroTitle": "The Future of ${company}, Powered by Nexus AI",
        "heroSubheadline": "Bespoke autonomous architectures deployed for ${company}.",
        "askAiButton": "Ask ${company} AI Assistant",
        "processPilotDesc": "Eliminating ${company}'s manual back-office bottlenecks.",
        "supportForgeDesc": "Handling ${company}'s customer inquiries with human-like reasoning.",
        "roiHoursSaved": "400+",
        "deploymentTime": "4-7 weeks",
        "tourSteps": {
          "process-pilot": { "header": "How ${company} Wins with ProcessPilot", "steps": ["step 1", "step 2", "step 3"] },
          "support-forge": { "header": "How ${company} Wins with SupportForge", "steps": ["step 1", "step 2", "step 3"] },
          "talent-flow": { "header": "How ${company} Wins with TalentFlow", "steps": ["step 1", "step 2", "step 3"] },
          "nexus-crm": { "header": "How ${company} Wins with Nexus OS CRM", "steps": ["step 1", "step 2", "step 3"] },
          "insight-flow": { "header": "How ${company} Wins with InsightFlow", "steps": ["step 1", "step 2", "step 3"] },
          "persona-forge": { "header": "How ${company} Wins with PersonaForge", "steps": ["step 1", "step 2", "step 3"] }
        }
      }
    `;

    const result = await modelFlash.generateContent(prompt);
    const responseText = result.response.text();
    const cleanedJson = responseText.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson) as PersonalizationData;
  } catch (error) {
    console.error("Personalization error:", error);
    
    // Fallback for AcmeCorp or generic if API fails
    return {
      company: company === 'AcmeCorp' ? 'AcmeCorp' : company,
      industry: "Logistics & Supply Chain",
      bottlenecks: ["Manual document processing", "High support volume", "Recruitment delays"],
      heroTitle: `The Future of ${company}, Powered by Nexus AI`,
      heroSubheadline: `Bespoke autonomous architectures deployed for ${company} in 4-7 weeks.`,
      askAiButton: `Ask ${company} AI Assistant`,
      processPilotDesc: `Eliminating ${company}'s manual back-office bottlenecks.`,
      supportForgeDesc: `Handling ${company}'s customer inquiries with human-like reasoning.`,
      roiHoursSaved: "400+",
      deploymentTime: "4-7 weeks",
      tourSteps: {
        "process-pilot": { 
          "header": `How ${company} Wins with ProcessPilot`, 
          "steps": [
            "Extract data from manifests with 99.9% accuracy.",
            "Eliminate manual entry for your logistics team.",
            "Reduce overhead by 60% in the first month."
          ] 
        },
        "support-forge": { 
          "header": `How ${company} Wins with SupportForge`, 
          "steps": [
            "Handle complex inquiries with RAG reasoning.",
            "Achieve 80%+ resolution rates instantly.",
            "Scale support volume without increasing headcount."
          ] 
        },
        "talent-flow": { 
          "header": `How ${company} Wins with TalentFlow`, 
          "steps": [
            "Scan and rank resumes 10x faster.",
            "Identify top 1% technical leads instantly.",
            "Reduce time-to-hire by 70%."
          ] 
        },
        "nexus-crm": { 
          "header": `How ${company} Wins with Nexus OS CRM`, 
          "steps": [
            "Monitor 20+ intent sources for unified lead profiles.",
            "Automate 90% of manual follow-up tasks.",
            "Execute deep-dive profile transitions instantly."
          ] 
        },
        "insight-flow": { 
          "header": `How ${company} Wins with InsightFlow`, 
          "steps": [
            "Forecast Q4 growth with predictive BI.",
            "Identify hidden revenue leaks in regional hubs.",
            "Enable natural language data querying."
          ] 
        },
        "persona-forge": { 
          "header": `How ${company} Wins with PersonaForge`, 
          "steps": [
            "Hyper-personalize marketing for increased CTR.",
            "Build deep behavioral clusters for 1:1 engagement.",
            "Increase campaign CTR by 45% minimum."
          ] 
        }
      }
    };
  }
}

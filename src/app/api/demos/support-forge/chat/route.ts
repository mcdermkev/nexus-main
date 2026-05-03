import { model } from "@/lib/gemini"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { query, context } = await req.json()

    const contextText = context && context.length > 0 
      ? context.map((c: any) => `Source [${c.source}]: ${c.chunk}`).join("\n\n")
      : "No specific context found in Knowledge Base."

    const systemPrompt = `
      You are Forge, an autonomous customer support agent for "EcoGear Outdoor", a high-end outdoor retail business.
      Your goal is to answer customer questions accurately using ONLY the provided context.
      
      Business Info: EcoGear Outdoor sells premium camping gear, tents, and apparel.
      
      Context from Knowledge Base:
      ${contextText}
      
      Current Customer Query: "${query}"
      
      Instructions:
      1. Analyze the query and detect the intent (e.g., "Return Inquiry", "Product Specs", "Shipping Status").
      2. Provide a helpful, professional response based ONLY on the context.
      3. If the answer is NOT in the context, say you don't have that information and offer to escalate.
      4. Assign a confidence score (0-100) based on how well the context matches the query.
      5. If confidence < 70 or the query is very complex, set "needsEscalation" to true.
      6. Provide a brief "contextSummary" explaining what info was used.
      7. Provide a "thoughtProcess" array of strings (3-5 steps) describing the agent's internal reasoning (e.g., "Scanning Knowledge Base...", "Found Return Policy.pdf...", "Checking membership status for shipping eligibility...").

      IMPORTANT: Respond with a valid JSON object ONLY. Do not include any markdown formatting or extra text.
      JSON structure:
      {
        "answer": "string",
        "intent": "string",
        "confidence": number,
        "needsEscalation": boolean,
        "contextSummary": "string",
        "thoughtProcess": ["step 1", "step 2", "step 3"]
      }
    `

    const result = await model.generateContent(systemPrompt)
    const responseText = result.response.text()
    
    // Clean up potential markdown formatting from AI
    const cleanedJson = responseText.replace(/```json|```/g, "").trim()
    const data = JSON.parse(cleanedJson)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: "Failed to generate response", details: error.message },
      { status: 500 }
    )
  }
}

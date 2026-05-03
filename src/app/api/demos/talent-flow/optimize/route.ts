import { model } from "@/lib/gemini"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { rawInput } = await req.json()

    if (!rawInput) {
      return NextResponse.json({ error: "Missing raw input" }, { status: 400 })
    }

    const prompt = `
      You are an expert HR consultant for TalentFlow. 
      Rewrite the following raw job description to be engaging, professional, and optimized.
      
      Raw Input:
      ${rawInput}
      
      Respond with a valid JSON object ONLY. Do not include markdown formatting.
      JSON structure:
      {
        "title": "string (Optimized Job Title)",
        "description": "string (The full rewritten JD in Markdown)",
        "screeningQuestions": ["string"],
        "interviewGuide": "string (Tips for the interviewer)"
      }
    `

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()
    const cleanedJson = responseText.replace(/```json|```/g, "").trim()
    const responseData = JSON.parse(cleanedJson)

    return NextResponse.json(responseData)
  } catch (error: any) {
    console.error("TalentFlow Optimize API error:", error)
    return NextResponse.json(
      { error: "Failed to optimize JD", details: error.message },
      { status: 500 }
    )
  }
}

import { model } from "@/lib/gemini"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { resumeBase64, jobDescription } = await req.json()

    if (!resumeBase64 || !jobDescription) {
      return NextResponse.json({ error: "Missing resume or job description" }, { status: 400 })
    }

    const prompt = `
      You are an AI recruiting assistant for TalentFlow. Analyze the provided resume and rank it against the job description.
      
      Job Description:
      ${jobDescription}
      
      Respond with a valid JSON object ONLY. Do not include markdown formatting.
      JSON structure:
      {
        "name": "Candidate Full Name",
        "email": "Email Address",
        "experience": number (Years of relevant experience),
        "education": "Highest degree and school",
        "skills": ["string"],
        "summary": "string (2-3 sentences)",
        "matchScore": number (0-100),
        "matchExplanation": "string (detailed)",
        "strengths": ["string"],
        "redFlags": ["string"],
        "cultureFit": "string"
      }
    `

    const result = await model.generateContent([
      {
        inlineData: {
          data: resumeBase64,
          mimeType: "application/pdf"
        }
      },
      prompt
    ])

    const responseText = result.response.text()
    const cleanedJson = responseText.replace(/```json|```/g, "").trim()
    const responseData = JSON.parse(cleanedJson)

    return NextResponse.json(responseData)
  } catch (error: any) {
    console.error("TalentFlow Screen API error:", error)
    return NextResponse.json(
      { error: "Failed to screen resume", details: error.message },
      { status: 500 }
    )
  }
}

import { model } from "@/lib/gemini"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { data } = await req.json()

    if (!data || !data.length) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 })
    }

    const systemPrompt = `
      You are the lead strategic consultant for InsightFlow.
      Analyze this dataset and generate a comprehensive "Strategic Action Plan" to drive business growth.
      
      Data Context (Sample of 50 rows):
      ${JSON.stringify(data.slice(0, 50))}
      
      Full Dataset Stats:
      - Total Rows: ${data.length}
      - Columns: ${Object.keys(data[0] || {}).join(", ")}
      
      Goal: Identify the 3 most impactful opportunities for growth or efficiency.
      
      Format: Provide a structured response with bullet points. Use bold text for emphasis.
      Start with a "Executive Summary" section.
      Then "Key Opportunities" with specific metrics from the data.
      End with "Immediate Next Steps".
    `

    const result = await model.generateContent(systemPrompt)
    const responseText = result.response.text()
    
    return NextResponse.json({ recommendations: responseText })
  } catch (error: any) {
    console.error("InsightFlow Insights API error:", error)
    return NextResponse.json(
      { error: "Failed to generate strategic plan", details: error.message },
      { status: 500 }
    )
  }
}

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { file, mimeType } = await req.json();
    
    // Simulate Vision Engine processing time
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Simple routing based on simulated file names or types
    // In a real app, Gemini 3 Flash would analyze the actual image buffer
    
    if (file.includes('photo-1554224155-169641357599')) {
      // cloudservices_inv_2026.png
      return NextResponse.json({
        type: "Invoice",
        confidence: 0.98,
        fields: [
          { label: "Invoice Number", value: "INV-2026-882", confidence: 0.99 },
          { label: "Vendor", value: "CloudServices Global", confidence: 0.98 },
          { label: "Total Amount", value: "$4,850.00", confidence: 0.97 },
          { label: "Tax ID", value: "TX-99281-B", confidence: 0.95 },
          { label: "Due Date", value: "2026-06-01", confidence: 0.99 }
        ],
        issues: []
      });
    }

    if (file.includes('photo-1556742044-3c52d6e88c62')) {
      // blue_bottle_receipt.png
      return NextResponse.json({
        type: "Receipt",
        confidence: 0.94,
        fields: [
          { label: "Vendor", value: "Blue Bottle Coffee", confidence: 0.99 },
          { label: "Total Amount", value: "$18.45", confidence: 0.98 },
          { label: "Date", value: "2026-04-27", confidence: 0.95 },
          { label: "Location", value: "San Francisco, CA", confidence: 0.92 }
        ],
        issues: []
      });
    }

    if (file.includes('photo-1586281380349-631531a744c2')) {
      // swift_logistics_onboarding.png
      return NextResponse.json({
        type: "OnboardingForm",
        confidence: 0.88,
        fields: [
          { label: "Full Name", value: "Marcus Sterling", confidence: 0.98 },
          { label: "Position", value: "Logistics Coordinator", confidence: 0.95 },
          { label: "Start Date", value: "2026-05-15", confidence: 0.92 }
        ],
        issues: ["Missing Signature: Section 4.2", "Emergency Contact phone number is incomplete"]
      });
    }

    // Default fallback
    return NextResponse.json({
      type: "Generic Document",
      confidence: 0.70,
      fields: [
        { label: "Detected Text", value: "Sample extracted content...", confidence: 0.60 }
      ],
      issues: ["Unrecognized document format"]
    });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to process document' }, { status: 500 });
  }
}

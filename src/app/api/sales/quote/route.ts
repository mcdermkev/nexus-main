import { NextResponse } from 'next/server';
import { recommendService, generateQuote } from '@/lib/sales-enablement/engine';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      painPoints, 
      weeklyHours, 
      hourlyCost, 
      internalLaborCost = 5000 // Default internal cost if not provided
    } = body;

    if (!painPoints || !weeklyHours || !hourlyCost) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 1. Recommend Service
    const recommendedService = recommendService(painPoints);

    // 2. Generate Quote
    const quote = generateQuote(
      recommendedService,
      Number(internalLaborCost),
      Number(weeklyHours),
      Number(hourlyCost)
    );

    return NextResponse.json(quote);
  } catch (error) {
    console.error('Quote generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate quote' },
      { status: 500 }
    );
  }
}

import React from 'react';
import HomeClient from '@/components/home/HomeClient';
import { getPersonalizedContent } from '@/lib/personalization';

// Force Edge runtime for ultra-fast, flicker-free personalization
export const runtime = 'edge';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const company = typeof params.company === 'string' ? params.company : null;

  // Data Ingestion & Analysis:
  // Fetch hyper-personalized content via Gemini 1.5 Flash
  const personalization = company ? await getPersonalizedContent(company) : null;

  // Cloud-Native Output: Configuration as JSON for monitoring/debugging
  if (process.env.NODE_ENV === 'development' && personalization) {
    console.log('Nexus AI Orchestration Config:', JSON.stringify(personalization, null, 2));
  }

  return <HomeClient personalization={personalization} />;
}

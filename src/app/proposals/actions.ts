'use server';

import { model } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';
import { Proposal } from '@/types/proposals';
import { revalidatePath } from 'next/cache';

/**
 * Fetches all proposals, ordered by creation date.
 */
export async function getAllProposals() {
  try {
    const { data, error } = await supabase
      .from('proposals')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase fetch failed:', error.message);
      return [];
    }
    return data as Proposal[];
  } catch (e) {
    console.error('Error in getAllProposals:', e);
    return [];
  }
}

/**
 * Fetches a single lead by ID to ensure we have the latest data for generation.
 */
async function getLeadById(leadId: string) {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', leadId)
    .single();

  if (error) {
    console.error('Error fetching lead:', error.message);
    return null;
  }
  return data;
}

/**
 * Generates a professional proposal using Gemini 1.5 Flash.
 * Pulls context from the leads table and persists the result to the proposals table.
 */
export async function generateProposal(leadId: string) {
  try {
    // 1. Pull lead data from the leads table
    const lead = await getLeadById(leadId);
    if (!lead) {
      throw new Error(`Lead with ID ${leadId} not found. Please ensure the lead exists in the database.`);
    }

    const { 
      company_name, 
      industry, 
      pain_points, 
      estimated_hours_spent_weekly, 
      hourly_labor_cost 
    } = lead;

    // Calculate annual burn if data exists
    const weeklyBurn = (Number(estimated_hours_spent_weekly) || 0) * (Number(hourly_labor_cost) || 0);
    const annualBurn = weeklyBurn * 52;

    // 2. Prepare the AI Prompt
    const prompt = `
      You are a world-class AI Solutions Architect at Nexus AI Solutions.
      Generate a high-end, professional sales proposal for ${company_name}.
      
      Context:
      - Industry: ${industry || 'General Business'}
      - Key Pain Points: ${pain_points || 'General efficiency improvements'}
      - Detected Annual Burn (Manual Labor Inefficiency): $${annualBurn > 0 ? annualBurn.toLocaleString() : 'TBD'}
      
      Structure the proposal in Markdown with these sections:
      1. Executive Summary: A high-level vision of the transformation.
      2. The Challenge: Detailed breakdown of the pain points and the "cost of inaction".
      3. Our Solution: How Nexus AI OS solves these specific issues.
      4. Economic Impact (ROI): Project how much they will save. Use the $${annualBurn > 0 ? annualBurn.toLocaleString() : 'detected inefficiencies'} as a baseline.
      5. Implementation Roadmap: 3 simple phases (Pilot, Build, Scale).
      6. Investment: Professional pricing tiers.
      7. Next Steps: A clear call to action.
      
      Tone: Professional, authoritative, yet innovative. Focus on ROI and efficiency.
      Use bolding, lists, and clear headers for maximum readability.
    `;

    // 3. Generate content using Gemini 1.5 Flash
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // 4. Insert the AI-generated markdown into the proposals table
    // Matching the manual schema columns: id, lead_id, organization_id, title, content, status, version, pdf_url, generated_at, sent_at
    const newProposal = {
      lead_id: leadId,
      organization_id: lead.organization_id || null, // Preserve organization context if present
      title: `${company_name} - AI Transformation Proposal`,
      content: text,
      status: 'draft',
      version: 1,
      generated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('proposals')
      .insert([newProposal])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to save proposal to database: ${error.message}`);
    }

    revalidatePath('/proposals');
    return data as Proposal;

  } catch (error) {
    console.error('Proposal generation failed:', error);
    throw error;
  }
}

/**
 * Updates the status of a proposal (e.g., from draft to sent).
 */
export async function updateProposalStatus(id: string, status: Proposal['status']) {
  const { error } = await supabase
    .from('proposals')
    .update({ 
      status, 
      sent_at: status === 'sent' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    })
    .eq('id', id);

  if (error) throw error;
  revalidatePath('/proposals');
}

/**
 * Deletes a proposal.
 */
export async function deleteProposal(id: string) {
  const { error } = await supabase
    .from('proposals')
    .delete()
    .eq('id', id);

  if (error) throw error;
  revalidatePath('/proposals');
}

/**
 * Generates a Statement of Work (SOW) or Hire Terms using Gemini 1.5 Flash.
 */
export async function generateSOW(data: any, isDemoMode: boolean) {
  const { companyName, totalCapEx, totalOpEx, details } = data;

  const customFeatureText = details.customFeature 
    ? `\n- Custom Integration: ${details.customFeature.name} (Add-on Value: $${details.customFeature.price})`
    : '';

  const prompt = isDemoMode 
    ? `Generate an Executive Statement of Work for a Digital Transformation project for ${companyName}. 
       Total Investment: $${totalCapEx}. Monthly OpEx: $${totalOpEx}. ${customFeatureText}
       Focus on enterprise scalability, security, and strategic ROI.`
    : `Generate a 'Fractional AI Employee' Hire Agreement for ${companyName}. 
       The agent is a ${details.complexityLabel}. 
       Setup Cost: $${totalCapEx}. Monthly Retainer: $${totalOpEx}. ${customFeatureText}
       Use 'Hiring your AI ${details.complexityLabel}' framing. Focus on efficiency, immediate onboarding, and augmenting the team.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('SOW generation failed:', error);
    throw new Error('Failed to generate SOW');
  }
}

/**
 * Creates a manual proposal from the CRM pipeline.
 */
export async function createManualProposal(data: {
  client_name: string;
  company_name: string;
  module_id: string;
  setup_fee: number;
  monthly_retainer: number;
}) {
  try {
    const { error } = await supabase
      .from('proposals')
      .insert([{
        client_name: data.client_name,
        company_name: data.company_name,
        module_id: data.module_id,
        setup_fee: data.setup_fee,
        monthly_retainer: data.monthly_retainer,
        status: 'draft'
      }]);

    if (error) throw error;
    revalidatePath('/proposals');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to create manual proposal:', error.message);
    throw new Error('Failed to create proposal');
  }
}

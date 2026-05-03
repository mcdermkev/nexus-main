export type ProposalStatus = 'draft' | 'published' | 'sent';

export interface Proposal {
  id: string;
  lead_id: string;
  organization_id?: string;
  title: string;
  content: string;
  status: ProposalStatus;
  version: number;
  pdf_url?: string;
  generated_at?: string;
  sent_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ProposalGenerationInput {
  leadId: string;
  companyName: string;
  painPoints: string;
  industry: string;
  annualBurn?: number;
  recommendedModule?: string;
}

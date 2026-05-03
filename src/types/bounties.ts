export type BountyStatus = 'open' | 'claimed' | 'in_qa' | 'deployed';

export interface Bounty {
  id: string;
  proposal_id: string;
  developer_id: string | null;
  bounty_amount: number;
  status: BountyStatus;
  client_bottleneck: string | null;
  created_at: string;
  claimed_at: string | null;
  completed_at: string | null;
  // Relational data for UI
  proposals?: {
    leads?: {
      company_name: string;
      industry: string;
    };
  };
}

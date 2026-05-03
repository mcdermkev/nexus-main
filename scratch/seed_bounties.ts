import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedBounties() {
  console.log('Fetching proposals...');
  const { data: proposals, error: fetchError } = await supabase
    .from('proposals')
    .select('id');

  if (fetchError) {
    console.error('Error fetching proposals:', fetchError.message);
    return;
  }

  if (!proposals || proposals.length === 0) {
    console.log('No proposals found to create bounties from. Seeding mock proposals first.');
    // In a real scenario we would create them. Since we might not have proposals, let's create a lead and a proposal.
    const { data: lead } = await supabase.from('leads').insert([{
      company_name: 'Stark Industries',
      industry: 'Defense',
      pain_points: 'Manual invoice processing is too slow.'
    }]).select('id').single();

    if (lead) {
      const { data: proposal } = await supabase.from('proposals').insert([{
        lead_id: lead.id,
        title: 'Invoice Automation Proposal',
        content: 'Proposed ProcessPilot implementation.',
        status: 'sent',
        version: 1
      }]).select('id').single();

      if (proposal) {
        proposals.push(proposal);
      }
    }
  }

  console.log('Seeding bounties...');
  
  for (let i = 0; i < proposals.length; i++) {
    const proposal = proposals[i];
    
    // Create a bounty for this proposal
    const { error: insertError } = await supabase.from('bounties').insert([{
      proposal_id: proposal.id,
      bounty_amount: 1500 + (i * 500),
      status: 'open',
      client_bottleneck: 'Manual data entry and slow processing times.'
    }]);

    if (insertError) {
      console.error(`Error inserting bounty for proposal ${proposal.id}:`, insertError.message);
    } else {
      console.log(`Bounty created for proposal ${proposal.id}`);
    }
  }
  
  console.log('Bounty seeding complete.');
}

seedBounties();

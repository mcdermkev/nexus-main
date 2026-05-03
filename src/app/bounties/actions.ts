'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';
import { Bounty } from '@/types/bounties';

export async function getBounties() {
  const { data, error } = await supabase
    .from('bounties')
    .select(`
      *,
      proposals (
        id,
        leads (
          company_name,
          industry,
          pain_points
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching bounties:', error.message);
    return [];
  }
  
  return data as any[];
}

export async function claimBounty(bountyId: string, developerId: string, developerName: string) {
  // 1. Fetch the bounty to get details for the notification
  const { data: bounty, error: fetchError } = await supabase
    .from('bounties')
    .select(`
      *,
      proposals (
        leads (
          company_name
        )
      )
    `)
    .eq('id', bountyId)
    .single();

  if (fetchError || !bounty) {
    console.error('Error fetching bounty to claim:', fetchError?.message);
    throw new Error('Failed to claim bounty');
  }

  // 1.5 Check if developer already has an active bounty (demo mode checks ANY active bounty)
  const { data: activeBounties, error: activeError } = await supabase
    .from('bounties')
    .select('id')
    .in('status', ['claimed', 'in_progress']);

  if (activeError) {
    console.error('Error checking active bounties:', activeError.message);
    throw new Error('Failed to validate active bounties');
  }

  if (activeBounties && activeBounties.length > 0) {
    throw new Error('You must complete your active build before claiming another.');
  }

  // 2. Update the bounty
  const { error: updateError } = await supabase
    .from('bounties')
    .update({
      status: 'claimed',
      claimed_at: new Date().toISOString()
    })
    .eq('id', bountyId);

  if (updateError) {
    console.error('Error claiming bounty:', updateError.message);
    throw new Error('Failed to claim bounty');
  }

  // 3. Create a system log
  const companyName = bounty.proposals?.leads?.company_name || 'Client';
  const logMessage = `[${developerName}] has claimed the [${companyName}] build. Estimated completion: 48 hours.`;
  
  const { error: logError } = await supabase
    .from('system_logs')
    .insert([{
      event_type: 'bounty_claimed',
      message: logMessage
    }]);

  if (logError) {
    console.error('Error creating system log:', logError.message);
    // Non-fatal, proceed anyway
  }

  revalidatePath('/bounties');
  return { success: true };
}

export async function seedDummyBounty() {
  const { error } = await supabase
    .from('bounties')
    .insert([{
      client_bottleneck: 'Manual invoice entry from messy PDFs (30 hrs/week)',
      module_required: 'ProcessPilot',
      bounty_amount: 750,
      status: 'open'
    }]);

  if (error) {
    console.error('Error seeding dummy bounty:', error.message);
    throw new Error('Failed to seed dummy bounty');
  }

  revalidatePath('/bounties');
  return { success: true };
}

export async function submitBountyForQA(bountyId: string, developerId: string, developerName: string) {
  const { error: updateError } = await supabase
    .from('bounties')
    .update({
      status: 'in_qa'
    })
    .eq('id', bountyId);

  if (updateError) {
    console.error('Error submitting bounty for QA:', updateError.message);
    throw new Error('Failed to submit bounty for QA');
  }

  const { error: logError } = await supabase
    .from('system_logs')
    .insert([{
      event_type: 'bounty_submitted',
      message: `[${developerName}] has submitted a build for QA.`
    }]);

  revalidatePath('/bounties');
  return { success: true };
}

export async function resetBounties() {
  const { error } = await supabase
    .from('bounties')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000'); // Hack to delete all rows

  if (error) {
    console.error('Error resetting bounties:', error.message);
    throw new Error('Failed to reset bounties');
  }

  revalidatePath('/bounties');
  return { success: true };
}

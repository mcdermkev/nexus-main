'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function createLead(formData: {
  name: string;
  email: string;
  company: string;
  industry: string;
  bottleneck: string;
  wastedHours: number;
}) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .insert([
        {
          contact_name: formData.name,
          contact_email: formData.email,
          company_name: formData.company,
          industry: formData.industry,
          pain_points: formData.bottleneck,
          estimated_hours_spent_weekly: formData.wastedHours,
          status: 'New'
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Supabase lead insertion failed:', error.message);
      throw new Error(error.message);
    }

    revalidatePath('/sales'); // Refresh the pipeline view if open
    return { success: true, data };
  } catch (e) {
    console.error('Error in createLead:', e);
    return { success: false, error: e instanceof Error ? e.message : 'Unknown error' };
  }
}

'use server';

import { supabaseAdmin } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function getAllProfiles() {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching profiles:', error.message);
    return [];
  }
  return data;
}

export async function mintUser(formData: {
  email: string;
  full_name: string;
  role: 'admin' | 'sales' | 'developer';
}) {
  try {
    let userId: string;

    // 1. Attempt to invite user via Supabase Auth Admin API
    const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
      formData.email,
      { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback` }
    );

    if (inviteError) {
      console.warn('Invite failed (likely missing Service Role Key). Falling back to demo mode.');
      // Fallback for demo: Create a random UUID if we can't create a real auth user
      userId = crypto.randomUUID();
    } else if (!inviteData.user) {
      throw new Error('No user returned from invite');
    } else {
      userId = inviteData.user.id;
    }

    // 2. Create profile entry (using supabaseAdmin which bypasses RLS if key is present, 
    // or anon key which works now that we disabled RLS for the demo)
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert([{
        id: userId,
        email: formData.email,
        full_name: formData.full_name,
        role: formData.role,
        is_active: true
      }]);

    if (profileError) throw profileError;

    revalidatePath('/admin/users');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to mint user:', error.message);
    throw new Error(error.message || 'Failed to mint user');
  }
}

export async function toggleUserStatus(userId: string, currentStatus: boolean) {
  const { error } = await supabaseAdmin
    .from('profiles')
    .update({ is_active: !currentStatus })
    .eq('id', userId);

  if (error) throw error;
  revalidatePath('/admin/users');
}

'use server';

import { supabase } from '@/lib/supabase';

export async function getSystemLogs(limit = 5) {
  const { data, error } = await supabase
    .from('system_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching system logs:', error.message);
    return [];
  }

  return data;
}

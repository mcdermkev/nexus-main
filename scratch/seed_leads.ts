import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedLeads() {
  const testLeads = [
    {
      company_name: 'Acme Logistics',
      contact_name: 'Sarah Chen',
      contact_email: 'sarah@acmelogistics.com',
      industry: 'Logistics',
      pain_points: 'Manual data entry for thousands of invoices weekly. High error rates and late payment penalties.',
      estimated_hours_spent_weekly: 40,
      hourly_labor_cost: 35,
      status: 'New'
    },
    {
      company_name: 'Global Tech Solutions',
      contact_name: 'Mark Thompson',
      contact_email: 'mark@globaltech.io',
      industry: 'Technology',
      pain_points: 'Scaling support team is too expensive. Need AI to handle Tier 1 tickets.',
      estimated_hours_spent_weekly: 120,
      hourly_labor_cost: 45,
      status: 'Contacted'
    },
    {
      company_name: 'Horizon Health',
      contact_name: 'Dr. Elena Rossi',
      contact_email: 'elena@horizonhealth.org',
      industry: 'Healthcare',
      pain_points: 'Patient onboarding is slow and requires significant manual verification of documents.',
      estimated_hours_spent_weekly: 60,
      hourly_labor_cost: 55,
      status: 'New'
    }
  ];

  console.log('Seeding leads...');

  for (const lead of testLeads) {
    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select();

    if (error) {
      console.error(`Error seeding ${lead.company_name}:`, error.message);
    } else {
      console.log(`Successfully seeded ${lead.company_name}`);
    }
  }

  console.log('Seeding complete.');
}

seedLeads();

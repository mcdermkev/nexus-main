const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });
const password = process.env.SUPABASE_DATABASE_PASSWORD;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const projectId = url.match(/https:\/\/([^.]+)\.supabase\.co/)[1];

const client = new Client({ 
  user: 'postgres',
  password: password,
  host: `db.${projectId}.supabase.co`,
  port: 5432,
  database: 'postgres',
  ssl: { rejectUnauthorized: false }
});

client.connect().then(() => {
  return client.query(`
    -- Create profiles table
    CREATE TABLE IF NOT EXISTS public.profiles (
      id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
      full_name TEXT,
      email TEXT,
      role TEXT NOT NULL DEFAULT 'developer' CHECK (role IN ('admin', 'sales', 'developer')),
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
    );

    -- Enable RLS
    ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

    -- Basic policies (can be refined later)
    CREATE POLICY "Allow individual read access" ON public.profiles FOR SELECT USING (auth.uid() = id);
    CREATE POLICY "Allow admin full access" ON public.profiles FOR ALL USING (
      EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
      )
    );
  `);
}).then(() => {
  console.log('Profiles table and constraints created successfully');
  return client.end();
}).catch(err => {
  console.error('Error:', err.message);
  client.end();
});

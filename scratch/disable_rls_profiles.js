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
    ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
  `);
}).then(() => {
  console.log('RLS disabled for profiles table.');
  return client.end();
}).catch(err => {
  console.error('Error:', err.message);
  client.end();
});

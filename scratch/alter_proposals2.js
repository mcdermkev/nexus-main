const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const projectId = url.match(/https:\/\/([^.]+)\.supabase\.co/)[1];
const password = process.env.SUPABASE_DATABASE_PASSWORD;

const client = new Client({ 
  user: `postgres.${projectId}`,
  password: password,
  host: 'aws-0-us-west-1.pooler.supabase.com',
  port: 6543,
  database: 'postgres',
  ssl: { rejectUnauthorized: false }
});

client.connect().then(() => {
  return client.query(`
    ALTER TABLE proposals 
    ADD COLUMN IF NOT EXISTS client_name text,
    ADD COLUMN IF NOT EXISTS company_name text,
    ADD COLUMN IF NOT EXISTS module_id text,
    ADD COLUMN IF NOT EXISTS setup_fee numeric DEFAULT 4500,
    ADD COLUMN IF NOT EXISTS monthly_retainer numeric DEFAULT 299,
    ADD COLUMN IF NOT EXISTS agent_id uuid;
  `);
}).then(() => {
  console.log('Columns added successfully');
  return client.end();
}).catch(err => {
  console.error('Error:', err.message);
  client.end();
});

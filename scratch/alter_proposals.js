const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const projectId = url.match(/https:\/\/([^.]+)\.supabase\.co/)[1];
const password = encodeURIComponent(process.env.SUPABASE_DATABASE_PASSWORD);
const connectionString = `postgresql://postgres.${projectId}:${password}@aws-0-us-west-1.pooler.supabase.com:6543/postgres`;

const client = new Client({ connectionString });
client.connect().then(() => {
  return client.query(`
    ALTER TABLE proposals 
    ADD COLUMN IF NOT EXISTS client_name text,
    ADD COLUMN IF NOT EXISTS company_name text,
    ADD COLUMN IF NOT EXISTS module_id text,
    ADD COLUMN IF NOT EXISTS setup_fee numeric DEFAULT 4500,
    ADD COLUMN IF NOT EXISTS monthly_retainer numeric DEFAULT 299,
    ADD COLUMN IF NOT EXISTS status text DEFAULT 'draft',
    ADD COLUMN IF NOT EXISTS agent_id uuid;
  `);
}).then(() => {
  console.log('Columns added');
  return client.end();
}).catch(err => {
  console.log(err);
  client.end();
});

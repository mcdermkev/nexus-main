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

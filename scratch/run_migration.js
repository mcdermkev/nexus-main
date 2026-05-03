const fs = require('fs');
const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function run() {
  const password = encodeURIComponent(process.env.SUPABASE_DATABASE_PASSWORD);
  const connectionString = `postgresql://postgres:${password}@db.ebhasyabxlfskwyvtvhq.supabase.co:5432/postgres`;
  
  const client = new Client({
    connectionString,
  });

  try {
    await client.connect();
    console.log('Connected to DB');
    
    const sql = fs.readFileSync('scratch/create_system_logs.sql', 'utf8');
    await client.query(sql);
    console.log('Migration executed successfully');
    
  } catch (err) {
    console.error('Error executing migration', err);
  } finally {
    await client.end();
  }
}

run();

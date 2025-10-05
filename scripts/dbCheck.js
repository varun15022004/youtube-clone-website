/* Simple Postgres connectivity check for Supabase using env var SUPABASE_DATABASE_URL.
   Do NOT log secrets. */
const { Client } = require('pg');

async function main() {
  const dsn = process.env.SUPABASE_DATABASE_URL;
  if (!dsn) {
    console.error('SUPABASE_DATABASE_URL is not set.');
    process.exit(2);
  }
  const client = new Client({ connectionString: dsn, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    const res = await client.query('SELECT 1 as ok');
    if (res && res.rows && res.rows[0] && res.rows[0].ok === 1) {
      console.log('Supabase Postgres connection OK.');
      process.exit(0);
    } else {
      console.error('Unexpected response from database.');
      process.exit(1);
    }
  } catch (err) {
    console.error('Failed to connect/query database:', err.message);
    process.exit(1);
  } finally {
    try { await client.end(); } catch (_) {}
  }
}

main();

/* Checks existence of expected tables in the connected Postgres database using SUPABASE_DATABASE_URL.
   Does not print secrets. */
const { Client } = require('pg');

const expected = [
  'channels',
  'videos',
  'channelInfo',
  'socialLinks',
  'comments',
  'replies',
  'searches',
  'feedbacks',
  'store',
  'thumbnails',
];

async function main() {
  const dsn = process.env.SUPABASE_DATABASE_URL;
  if (!dsn) { console.error('SUPABASE_DATABASE_URL not set'); process.exit(2); }
  const client = new Client({ connectionString: dsn, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const res = await client.query(
      `select table_name from information_schema.tables where table_schema in ('public','storage') and table_name = any($1)`,
      [expected]
    );
    const have = new Set(res.rows.map(r => r.table_name));
    const missing = expected.filter(t => !have.has(t));
    console.log(JSON.stringify({ present: [...have].sort(), missing: missing.sort() }, null, 2));
  } finally {
    await client.end();
  }
}

main().catch(e => { console.error('Schema check failed:', e.message); process.exit(1); });

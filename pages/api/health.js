// Runtime health check: verifies server is up and DB is reachable.
// Never logs secrets. Uses SUPABASE_DATABASE_URL from env.
import { Client } from 'pg'

export default async function handler(req, res) {
  let client
  try {
    const dsn = process.env.SUPABASE_DATABASE_URL
    if (!dsn) {
      return res.status(500).json({ ok: false, error: 'SUPABASE_DATABASE_URL not set' })
    }
    client = new Client({ connectionString: dsn, ssl: { rejectUnauthorized: false } })
    await client.connect()
    const r = await client.query('SELECT 1 as ok')
    const ok = !!(r && r.rows && r.rows[0] && r.rows[0].ok === 1)
    return res.status(ok ? 200 : 500).json({ ok })
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'DB check failed' })
  } finally {
    try { await client?.end() } catch {}
  }
}

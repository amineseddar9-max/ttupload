import { NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { db, BUCKET, MAX, BLOCKED } from '@/lib/supabase';
import { ext } from '@/lib/util';
const hits = new Map();
const no = (error, status = 400) => NextResponse.json({ error }, { status });
export async function POST(req) {
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim(); const now = Date.now();
  const h = (hits.get(ip) || []).filter((x) => now - x < 60000); if (h.length >= 20) return no('rate', 429); h.push(now); hits.set(ip, h);
  const b = await req.json().catch(() => ({})); const name = String(b.name || '').replace(/[\\/\u0000-\u001f]/g, '_').slice(0, 180); const size = Number(b.size);
  if (!name || !Number.isFinite(size) || size <= 0) return no('fail');
  if (size > MAX) return no('big', 413); if (BLOCKED.includes(ext(name))) return no('blocked', 415);
  const id = randomBytes(8).toString('base64url'); const ownerToken = randomBytes(24).toString('base64url'); const s = db();
  const { error } = await s.from('files').insert({ id, name, size, mime: String(b.type || '').slice(0, 100), owner_token: ownerToken });
  if (error) return no('fail', 500);
  const { data, error: e2 } = await s.storage.from(BUCKET).createSignedUploadUrl(`${id}/f`);
  if (e2) { await s.from('files').delete().eq('id', id); return no('fail', 500); }
  return NextResponse.json({ id, ownerToken, signedUrl: data.signedUrl });
}

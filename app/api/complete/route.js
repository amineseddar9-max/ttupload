import { NextResponse } from 'next/server';
import { db, BUCKET, MAX } from '@/lib/supabase';
export async function POST(req) {
  const { id, ownerToken } = await req.json().catch(() => ({})); const s = db();
  const { data: f } = await s.from('files').select('id').eq('id', String(id)).eq('owner_token', String(ownerToken)).maybeSingle();
  if (!f) return NextResponse.json({ error: 'nf' }, { status: 404 });
  const { data: l } = await s.storage.from(BUCKET).list(f.id);
  const o = l?.find((x) => x.name === 'f');
  if (!o) return NextResponse.json({ error: 'fail' }, { status: 409 });
  if ((o.metadata?.size || 0) > MAX) { await s.storage.from(BUCKET).remove([`${f.id}/f`]); await s.from('files').delete().eq('id', f.id); return NextResponse.json({ error: 'big' }, { status: 413 }); }
  await s.from('files').update({ status: 'ready', size: o.metadata?.size || undefined }).eq('id', f.id);
  return NextResponse.json({ ok: true });
}

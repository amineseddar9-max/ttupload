import { NextResponse } from 'next/server';
import { db, BUCKET } from '@/lib/supabase';
export async function DELETE(req, { params }) {
  const { ownerToken } = await req.json().catch(() => ({})); const s = db();
  const { data: f } = await s.from('files').select('id').eq('id', params.id).eq('owner_token', String(ownerToken)).maybeSingle();
  if (!f) return NextResponse.json({ error: 'nf' }, { status: 404 });
  await s.storage.from(BUCKET).remove([`${f.id}/f`]); await s.from('files').delete().eq('id', f.id);
  return NextResponse.json({ ok: true });
}

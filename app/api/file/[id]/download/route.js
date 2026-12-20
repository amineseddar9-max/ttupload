import { NextResponse } from 'next/server';
import { db, BUCKET } from '@/lib/supabase';
export async function GET(req, { params }) {
  const s = db(); const { data: f } = await s.from('files').select('id,name').eq('id', params.id).eq('status', 'ready').maybeSingle();
  if (!f) return new NextResponse('Not found', { status: 404 });
  const { data } = await s.storage.from(BUCKET).createSignedUrl(`${f.id}/f`, 60, { download: f.name });
  if (!data) return new NextResponse('Unavailable', { status: 500 });
  return NextResponse.redirect(data.signedUrl);
}

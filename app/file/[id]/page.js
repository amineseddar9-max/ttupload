import { db, BUCKET } from '@/lib/supabase';
import { kind } from '@/lib/util';
import FileView from '@/components/FileView';
export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false } };
export default async function Page({ params }) {
  const s = db(); const { data: f } = await s.from('files').select('id,name,size,mime,created_at').eq('id', params.id).eq('status', 'ready').maybeSingle();
  if (!f) return <FileView missing />;
  let preview = null; const k = kind(f.mime);
  if (k !== 'file') { const { data } = await s.storage.from(BUCKET).createSignedUrl(`${f.id}/f`, 3600); preview = data?.signedUrl || null; }
  return <FileView file={{ id: f.id, name: f.name, size: f.size, mime: f.mime, date: f.created_at }} kind={k} preview={preview} />;
}

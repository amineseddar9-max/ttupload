'use client';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app';
import { fmtSize, ext, mine, saveMine } from '@/lib/util';
import ShareBar from '@/components/ShareBar';
export default function FileView({ file, kind, preview, missing }) {
  const { t, lang, toast } = useApp(); const router = useRouter();
  if (missing) return <p className="mut" style={{ marginTop: 40 }}>{t('nf')}</p>;
  const own = typeof localStorage !== 'undefined' ? mine().find((x) => x.id === file.id) : null;
  async function del() {
    if (!confirm(t('sure'))) return;
    const r = await fetch('/api/file/' + file.id, { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ownerToken: own.ownerToken }) });
    if (r.ok) { saveMine(mine().filter((x) => x.id !== file.id)); toast(t('deleted')); router.push('/my-files'); } else toast(t('fail'));
  }
  return (<div className="card" style={{ marginTop: 24 }}><h1>{file.name}</h1>
    {preview && kind === 'image' && <img className="prev" src={preview} alt={file.name} />}
    {preview && kind === 'video' && <video className="prev" src={preview} controls />}
    {preview && kind === 'audio' && <audio src={preview} controls style={{ width: '100%', marginBottom: 16 }} />}
    {preview && kind === 'pdf' && <iframe className="prev" src={preview} title={file.name} />}
    <dl><dt>{t('type')}</dt><dd>{(ext(file.name) || '—').toUpperCase()} {file.mime ? `(${file.mime})` : ''}</dd><dt>{t('size')}</dt><dd>{fmtSize(file.size)}</dd><dt>{t('date')}</dt><dd>{new Date(file.date).toLocaleDateString(lang)}</dd></dl>
    <div className="row"><a className="btn" href={`/api/file/${file.id}/download`}>{t('dl')}</a><ShareBar id={file.id} name={file.name} />{own && <button className="ghost" onClick={del}>{t('del')}</button>}</div></div>);
}

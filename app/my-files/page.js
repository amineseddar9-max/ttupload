'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app';
import { fmtSize, mine, saveMine } from '@/lib/util';
import ShareBar from '@/components/ShareBar';
export default function My() {
  const { t, toast } = useApp(); const [a, setA] = useState(null); const [q, setQ] = useState(''); const [s, setS] = useState('date');
  useEffect(() => setA(mine()), []);
  async function del(f) {
    if (!confirm(t('sure'))) return;
    const r = await fetch('/api/file/' + f.id, { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ownerToken: f.ownerToken }) });
    if (r.ok || r.status === 404) { const n = mine().filter((x) => x.id !== f.id); saveMine(n); setA(n); toast(t('deleted')); } else toast(t('fail'));
  }
  if (!a) return null;
  const list = a.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())).sort((x, y) => s === 'name' ? x.name.localeCompare(y.name) : s === 'size' ? y.size - x.size : y.date - x.date);
  return (<><h1>{t('mine')}</h1>
    {!a.length ? <p className="mut">{t('empty')}</p> : <>
      <div className="row"><input className="txt" style={{ flex: 1 }} placeholder={t('search')} value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={s} onChange={(e) => setS(e.target.value)}><option value="date">{t('byDate')}</option><option value="name">{t('byName')}</option><option value="size">{t('bySize')}</option></select></div>
      {list.map((f) => (<div className="item" key={f.id}><div className="top"><Link href={'/file/' + f.id}><b>{f.name}</b></Link><span className="mut">{fmtSize(f.size)}</span></div>
        <div className="row"><ShareBar id={f.id} name={f.name} /><button className="ghost" onClick={() => del(f)}>{t('del')}</button></div></div>))}</>}
  </>);
}

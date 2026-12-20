'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app';
import { fmtSize, mine, saveMine } from '@/lib/util';
import ShareBar from '@/components/ShareBar';
const MAXMB = Number(process.env.NEXT_PUBLIC_MAX_FILE_MB) || 50;
export default function Home() {
  const { t, toast } = useApp(); const [items, setItems] = useState([]); const [over, setOver] = useState(false); const input = useRef();
  const patch = (k, p) => setItems((a) => a.map((i) => (i.k === k ? { ...i, ...p } : i)));
  async function start(file) {
    const k = Math.random().toString(36).slice(2); const xhr = new XMLHttpRequest();
    setItems((a) => [{ k, name: file.name, size: file.size, pct: 0, st: 'up', xhr }, ...a]);
    const fail = (key) => patch(k, { st: 'err', err: t(key, { n: MAXMB }) });
    try {
      const r = await fetch('/api/upload-url', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: file.name, size: file.size, type: file.type }) });
      const j = await r.json(); if (!r.ok) return fail(j.error || 'fail');
      await new Promise((res, rej) => {
        const fd = new FormData(); fd.append('cacheControl', '3600'); fd.append('', file);
        xhr.open('PUT', j.signedUrl); xhr.upload.onprogress = (e) => e.lengthComputable && patch(k, { pct: Math.round((e.loaded / e.total) * 100) });
        xhr.onload = () => (xhr.status < 300 ? res() : rej(new Error('x'))); xhr.onerror = () => rej(new Error('x')); xhr.onabort = () => rej(new Error('abort')); xhr.send(fd);
      });
      const c = await fetch('/api/complete', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: j.id, ownerToken: j.ownerToken }) });
      if (!c.ok) return fail('fail');
      saveMine([{ id: j.id, ownerToken: j.ownerToken, name: file.name, size: file.size, date: Date.now() }, ...mine()]);
      patch(k, { st: 'done', id: j.id, pct: 100 });
    } catch (e) { if (e.message === 'abort') { patch(k, { st: 'err', err: t('cancelled') }); toast(t('cancelled')); } else fail('fail'); }
  }
  const add = (files) => [...files].forEach(start);
  return (<>
    <h1>{t('h1')}</h1><p className="mut">{t('sub')}</p>
    <div className={'drop' + (over ? ' on' : '')} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
      <p>{t('drop')}</p><button onClick={() => input.current.click()}>{t('browse')}</button>
      <div className="mut" style={{ marginTop: 12 }}>{t('limit', { n: MAXMB })}</div>
      <input ref={input} type="file" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ''; }} /></div>
    {items.map((i) => (<div className="item" key={i.k}>
      <div className="top"><b>{i.name}</b><span className="mut">{fmtSize(i.size)}</span></div>
      {i.st !== 'err' && <div className={'prog' + (i.st === 'done' ? ' done' : '')}><i style={{ width: i.pct + '%' }} /></div>}
      {i.st === 'up' && <div className="row"><span className="mut">{t('up')} {i.pct}%</span><button className="ghost" onClick={() => i.xhr.abort()}>{t('cancel')}</button></div>}
      {i.st === 'err' && <p className="err">{i.err}</p>}
      {i.st === 'done' && <><input className="txt" readOnly value={`${typeof location !== 'undefined' ? location.origin : ''}/file/${i.id}`} onFocus={(e) => e.target.select()} />
        <div className="row"><ShareBar id={i.id} name={i.name} /><Link className="btn ghost" href={'/file/' + i.id}>{t('open')}</Link></div></>}
    </div>))}
    <h2>{t('h2')}</h2><ol><li>{t('s1')}</li><li>{t('s2')}</li><li>{t('s3')}</li></ol>
  </>);
}

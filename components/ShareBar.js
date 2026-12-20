'use client';
import { useApp } from '@/lib/app';
export default function ShareBar({ id, name }) {
  const { t, toast } = useApp();
  const url = () => location.origin + '/file/' + id;
  const copy = async () => { try { await navigator.clipboard.writeText(url()); } catch { const i = document.createElement('input'); i.value = url(); document.body.appendChild(i); i.select(); document.execCommand('copy'); i.remove(); } toast(t('copied')); };
  const share = () => navigator.share ? navigator.share({ title: name, url: url() }).catch(() => {}) : copy();
  return (<div className="row"><button onClick={copy}>{t('copy')}</button><button className="ghost" onClick={share}>{t('share')}</button></div>);
}

export const fmtSize = (n) => { if (!n) return '0 B'; const u = ['B','KB','MB','GB']; const i = Math.min(3, Math.floor(Math.log(n) / Math.log(1024))); return (n / 1024 ** i).toFixed(i ? 1 : 0) + ' ' + u[i]; };
export const ext = (name) => (name.includes('.') ? name.split('.').pop().toLowerCase() : '');
export const kind = (mime = '') => ['image','video','audio'].find((k) => mime.startsWith(k)) || (mime === 'application/pdf' ? 'pdf' : 'file');
export const mine = () => { try { return JSON.parse(localStorage.getItem('tt_files') || '[]'); } catch { return []; } };
export const saveMine = (a) => localStorage.setItem('tt_files', JSON.stringify(a));

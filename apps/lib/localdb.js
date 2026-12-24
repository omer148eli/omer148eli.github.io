/* מסד נתונים קטן ששומר במכשיר עצמו (localStorage). אין תלות בשום שירות חיצוני. */
(() => {
  const app = document.currentScript.dataset.app, KEY = 'app:' + app;
  const clone = v => JSON.parse(JSON.stringify(v));
  const isMap = v => v && typeof v === 'object' && !Array.isArray(v);
  const merge = (a, b) => { for (const k in b) a[k] = isMap(b[k]) && isMap(a[k]) ? merge(a[k], b[k]) : clone(b[k]); return a; };
  const read = () => { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : {}; };
  const write = d => localStorage.setItem(KEY, JSON.stringify(d));
  const subs = new Set(), meta = { fromCache: false, hasPendingWrites: false };
  const fire = () => subs.forEach(f => f());
  const later = (fn, bad) => { const go = () => { try { fn(); } catch (e) { bad && bad(e); } }; subs.add(go); setTimeout(go); return () => subs.delete(go); };
  const change = async fn => { const d = read(); fn(d); write(d); fire(); };
  const snap = (p, d) => ({ id: p.split('/').pop(), exists: p in d, data: () => p in d ? clone(d[p]) : undefined, metadata: meta });
  const doc = p => ({
    get: async () => snap(p, read()),
    set: v => change(d => { d[p] = clone(v); }),
    update: v => change(d => { d[p] = merge(d[p] || {}, v); }),
    delete: () => change(d => { delete d[p]; }),
    onSnapshot: (ok, bad) => later(() => ok(snap(p, read())), bad)
  });
  const list = c => { const d = read(), docs = Object.keys(d).filter(p => p.startsWith(c + '/') && !p.slice(c.length + 1).includes('/')).sort().map(p => snap(p, d)); return { docs, empty: !docs.length, size: docs.length, metadata: meta }; };
  const collection = c => ({ get: async () => list(c), onSnapshot: (ok, bad) => later(() => ok(list(c)), bad) });
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) fire(); });
  const save = async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  const parts = { db: { doc, collection }, user: { id: async () => 'me' }, downloads: { save } };
  window.appkit = { use: async n => parts[n] || null };
  navigator.storage?.persist?.().catch(() => {});
})();

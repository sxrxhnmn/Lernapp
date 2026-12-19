/* =====================================================================
 * Ratio Legis — Persistenz (IndexedDB), JSON-Backup & Supabase REST Sync
 * ===================================================================== */
window.RLSync = (function () {
  const DB_NAME = 'ratio-legis-db';
  const DB_STORE = 'state';
  const DB_KEY = 'main';
  const SYNC_CFG_KEY = 'ratio_legis_supabase_cfg';

  let db = null;
  let saveTimer = null;
  let syncTimer = null;
  let pollTimer = null;
  let statusCb = () => {};

  function onStatus(cb) { statusCb = cb; }
  function emitStatus(kind, label) { statusCb(kind, label); }

  function openDB() {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const d = e.target.result;
          if (!d.objectStoreNames.contains(DB_STORE)) d.createObjectStore(DB_STORE);
        };
        req.onsuccess = (e) => { db = e.target.result; resolve(db); };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function loadState() {
    await openDB();
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
      }
    } catch {}
    if (!db) {
      try {
        const raw = localStorage.getItem('ratio_legis_fallback');
        return raw ? JSON.parse(raw) : null;
      } catch { return null; }
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(DB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  function saveStateNow(state) {
    state.updatedAt = Date.now();
    try {
      if (db) {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put(state, DB_KEY);
      } else {
        localStorage.setItem('ratio_legis_fallback', JSON.stringify(state));
      }
    } catch {}
    scheduleCloudPush(state);
  }

  function saveStateDebounced(state, delay = 700) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveStateNow(state), delay);
  }

  async function getStorageLabel() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        const usedMB = ((est.usage || 0) / (1024 * 1024)).toFixed(1);
        return `IndexedDB · ${usedMB} MB`;
      }
    } catch {}
    return 'IndexedDB bereit';
  }

  function exportBackup(state) {
    const d = new Date();
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ratio-legis-backup-${dateStr}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function importBackup(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try { resolve(JSON.parse(reader.result)); } catch (err) { reject(err); }
      };
      reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
      reader.readAsText(file);
    });
  }

  /* --- Supabase REST Cloud-Sync --- */
  function getConfig() {
    try { return JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || 'null'); } catch { return null; }
  }
  function setConfig(cfg) {
    if (!cfg) localStorage.removeItem(SYNC_CFG_KEY);
    else localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
  }

  function headers(cfg) {
    return {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${cfg.anonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    };
  }

  async function pushToCloud(state) {
    const cfg = getConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !cfg.syncKey) {
      emitStatus('local', '☁️ Lokal');
      return;
    }
    if (!navigator.onLine) {
      emitStatus('local', '☁️ Offline (vorgemerkt)');
      return;
    }
    emitStatus('syncing', '☁️ Sync…');
    try {
      const base = cfg.url.replace(/\/+$/, '');
      const res = await fetch(`${base}/rest/v1/ratio_legis_sync?on_conflict=sync_key`, {
        method: 'POST',
        headers: headers(cfg),
        body: JSON.stringify([{
          sync_key: cfg.syncKey,
          payload: state,
          updated_at: new Date(state.updatedAt || Date.now()).toISOString()
        }])
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      emitStatus('ok', '☁️ Synchronisiert');
    } catch {
      emitStatus('err', '☁️ Sync-Fehler');
    }
  }

  async function pullFromCloud() {
    const cfg = getConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !cfg.syncKey) return null;
    if (!navigator.onLine) {
      emitStatus('local', '☁️ Offline (vorgemerkt)');
      return null;
    }
    emitStatus('syncing', '☁️ Sync…');
    try {
      const base = cfg.url.replace(/\/+$/, '');
      const res = await fetch(
        `${base}/rest/v1/ratio_legis_sync?sync_key=eq.${encodeURIComponent(cfg.syncKey)}&select=payload,updated_at`,
        { headers: headers(cfg) }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      emitStatus('ok', '☁️ Synchronisiert');
      return rows && rows[0] ? rows[0].payload : null;
    } catch {
      emitStatus('err', '☁️ Sync-Fehler');
      return null;
    }
  }

  function scheduleCloudPush(state) {
    const cfg = getConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !cfg.syncKey) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushToCloud(state), 1500);
  }

  function startAutoSync(getStateFn, applyRemoteFn, isBusyFn) {
    const cfg = getConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !cfg.syncKey) {
      emitStatus('local', '☁️ Lokal');
      return;
    }
    const tryPull = async () => {
      if (isBusyFn && isBusyFn()) return;
      const remote = await pullFromCloud();
      if (!remote) return;
      const local = getStateFn();
      if ((remote.updatedAt || 0) > (local.updatedAt || 0)) {
        applyRemoteFn(remote);
      }
    };
    tryPull();
    clearInterval(pollTimer);
    pollTimer = setInterval(tryPull, 30000);
    window.addEventListener('online', () => {
      pushToCloud(getStateFn());
      tryPull();
    });
    window.addEventListener('focus', tryPull);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) tryPull();
    });
  }

  const SQL_SNIPPET = `create table if not exists public.ratio_legis_sync (
  sync_key text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ratio_legis_sync enable row level security;
create policy "rl_anon_all" on public.ratio_legis_sync
  for all using (true) with check (true);`;

  return {
    onStatus, loadState, saveStateNow, saveStateDebounced,
    getStorageLabel, exportBackup, importBackup,
    getConfig, setConfig, pushToCloud, pullFromCloud,
    startAutoSync, SQL_SNIPPET
  };
})();

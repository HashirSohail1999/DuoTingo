// Cloud sync through Supabase (optional). Local storage is always the source the app reads from;
// sync pulls the cloud copy, merges it with the local copy, and pushes the result.

import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js';
import { merge, sameProgress, sanitize } from './state.js';

const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const TABLE = 'progress';

export const syncConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

/**
 * @param {{ get: () => object, set: (p: object) => void, onStatus: (s: string, detail?: string) => void }} store
 */
export function createSync(store) {
  let client = null;
  let user = null;
  let timer = null;
  let running = null;
  let pending = false;

  const status = (s, d) => store.onStatus(s, d);

  async function getClient() {
    if (client) return client;
    const mod = await import(SUPABASE_JS);
    client = mod.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'duotingo.auth' },
    });
    client.auth.onAuthStateChange((_event, session) => { user = session?.user || null; });
    return client;
  }

  async function init() {
    if (!syncConfigured) { status('off'); return { user: null }; }
    try {
      const c = await getClient();
      const { data } = await c.auth.getSession();
      user = data.session?.user || null;
      if (user) { status('idle'); syncNow(); } else status('signedOut');
    } catch (e) {
      status('offline', 'Could not reach the sync service.');
    }
    window.addEventListener('online', () => user && syncNow());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && user) syncNow();
    });
    return { user };
  }

  async function signIn(email, password) {
    const c = await getClient();
    const { data, error } = await c.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    user = data.user;
    status('idle');
    await syncNow();
    return user;
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
    user = null;
    status('signedOut');
  }

  /** Pull, merge, push. Calls made while a sync runs are coalesced into one more run. */
  function syncNow() {
    if (!user || !client) return Promise.resolve();
    if (running) { pending = true; return running; }
    running = (async () => {
      if (!navigator.onLine) { status('offline'); return; }
      status('syncing');
      try {
        const { data, error } = await client.from(TABLE).select('data').eq('user_id', user.id).maybeSingle();
        if (error) throw error;
        const local = store.get();
        const remote = data?.data ? sanitize(data.data) : null;
        const merged = remote ? merge(local, remote) : local;
        if (!sameProgress(merged, local)) store.set(merged);
        if (!remote || !sameProgress(merged, remote)) {
          const { error: upErr } = await client.from(TABLE).upsert({
            user_id: user.id, data: merged, updated_at: new Date().toISOString(),
          });
          if (upErr) throw upErr;
        }
        status('synced');
      } catch (e) {
        status(navigator.onLine ? 'error' : 'offline', e?.message || String(e));
      }
    })().finally(() => {
      running = null;
      if (pending) { pending = false; syncNow(); }
    });
    return running;
  }

  /** Call after every local change; pushes shortly after the last change. */
  function schedule() {
    if (!user) return;
    clearTimeout(timer);
    timer = setTimeout(syncNow, 1500);
  }

  return { init, signIn, signOut, syncNow, schedule, get user() { return user; } };
}

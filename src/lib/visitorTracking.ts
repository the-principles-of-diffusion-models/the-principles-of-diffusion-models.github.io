import { supabase } from './supabase';
import { protectedWrite } from './protectedWrite';

const TOKEN_KEY = 'book_visitor_token_v3';
const RECORDED_KEY = 'book_visitor_recorded_v3';
let tracking: Promise<void> | undefined;
let browserToken: string | undefined;
function visitorToken(): string {
  if (browserToken) return browserToken;
  try {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved && /^[0-9a-f]{64}$/.test(saved)) { browserToken = saved; return saved; }
  } catch { /* storage disabled */ }
  browserToken = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
  try { localStorage.setItem(TOKEN_KEY, browserToken); } catch { /* session only */ }
  return browserToken;
}

export function trackVisitor(): Promise<void> {
  if (tracking) return tracking;
  tracking = (async () => {
    try {
      if (!supabase) return;
      const token = visitorToken();
      try { if (localStorage.getItem(RECORDED_KEY) === token) return; } catch { /* storage disabled */ }
      await protectedWrite('visit', { p_token: token });
      try { localStorage.setItem(RECORDED_KEY, token); } catch { /* session only */ }
    } catch { /* analytics must never prevent the reader from using the site */ }
  })();
  return tracking;
}

export async function getVisitorCount(): Promise<number> {
  if (!supabase) return 0;
  // App.tsx and Home.tsx share this promise; read after the first visit is recorded.
  await Promise.race([trackVisitor(), new Promise<void>(resolve => window.setTimeout(resolve, 28000))]);
  try {
    const { data, error } = await supabase.rpc('get_public_visitor_count');
    if (error) return 0;
    const n = Number(data);
    return Number.isSafeInteger(n) && n >= 0 ? n : 0;
  } catch { return 0; }
}

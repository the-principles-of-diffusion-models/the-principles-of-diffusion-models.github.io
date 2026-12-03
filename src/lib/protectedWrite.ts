import { supabase } from './supabase';

// Replace this PUBLIC site key with your Cloudflare Turnstile Site Key.
// NEVER put the Turnstile Secret Key or a Supabase service/secret key here.
const SITE_KEY = '0x4AAAAAAGd2Hm8kh7skuduo';
type Action = 'comment' | 'reaction' | 'visit';
type Turnstile = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
const getTurnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile;
let loading: Promise<Turnstile> | undefined;

function loadTurnstile(): Promise<Turnstile> {
  if (loading) return loading;

  loading = new Promise<Turnstile>((resolve, reject) => {
    const w = window as Window & {
      bookTurnstileOnload?: () => void;
    };

    const script = document.createElement('script');

    const timer = window.setTimeout(() => fail(), 20000);

    function fail() {
      window.clearTimeout(timer);
      delete w.bookTurnstileOnload;
      script.remove();
      reject(new Error('Security verification could not load.'));
    }

    w.bookTurnstileOnload = () => {
      const api = getTurnstile();

      if (!api) {
        fail();
        return;
      }

      window.clearTimeout(timer);
      delete w.bookTurnstileOnload;
      resolve(api);
    };

    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=bookTurnstileOnload';
    script.async = true;
    script.onerror = fail;

    document.head.appendChild(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });

  return loading;
}


// Serialize widgets so visitor tracking and a user action cannot overlap.
let queue: Promise<unknown> = Promise.resolve();
function getChallenge(action: Action): Promise<string> {
  const run = async () => {
    if (SITE_KEY.startsWith('REPLACE_')) throw new Error('Security verification is not configured.');
    const api = await loadTurnstile();
    return new Promise<string>((resolve, reject) => {
      const host = document.createElement('div');
      host.setAttribute('role', 'group');
      host.setAttribute('aria-label', 'Website security verification');
      Object.assign(host.style, { position: 'fixed', bottom: '16px', left: '50%', transform: 'translateX(-50%)', zIndex: '99999' });
      document.body.appendChild(host);
      let widgetId: string | undefined;
      let done = false;
      const timer = window.setTimeout(() => finish(new Error('Security verification timed out.')), action === 'visit' ? 12000 : 90000);
      const finish = (error?: Error, token?: string) => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        // Defer cleanup so even a synchronous callback during render is safe.
        Promise.resolve().then(() => {
          if (widgetId !== undefined) { try { api.remove(widgetId); } catch { /* best effort */ } }
          host.remove();
        });
        if (error || !token) reject(error ?? new Error('Security verification failed.'));
        else resolve(token);
      };
      try {
        widgetId = api.render(host, {
          sitekey: SITE_KEY, action, appearance: 'interaction-only', theme: 'auto',
          retry: 'never', 'refresh-expired': 'manual',
          callback: (token: string) => finish(undefined, token),
          'error-callback': () => finish(new Error('Security verification failed.')),
          'expired-callback': () => finish(new Error('Security verification expired. Please retry.')),
          'timeout-callback': () => finish(new Error('Security verification timed out.')),
        });
      } catch { finish(new Error('Security verification could not start.')); }
    });
  };
  const result = queue.then(run);
  queue = result.catch(() => undefined);
  return result;
}

export async function protectedWrite(action: Action, payload: Record<string, unknown>): Promise<void> {
  if (!supabase) throw new Error('Database not configured.');
  const challenge = await getChallenge(action);
  const { data, error } = await supabase.functions.invoke('book-write', { body: { action, challenge, payload } });
  if (error || !data || data.ok !== true) {
    // Supabase FunctionsHttpError exposes the HTTP response in context.
    // Display only controlled error text, never raw backend/database errors.
    const context = (error as { context?: unknown } | null)?.context;
    if (context instanceof Response && context.status === 429) throw new Error('Rate limit reached.');
    if (context instanceof Response && context.status === 403) throw new Error('Security verification failed.');
    throw new Error('Unable to complete the request. Please try again.');
  }
}

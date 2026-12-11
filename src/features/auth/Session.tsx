import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { AppState, Linking } from 'react-native';
import type { Session } from '@supabase/supabase-js';
import { supabase, configured } from '@/lib/supabase';
import { queries } from '@/data/queries/public';
import { forgetSession } from '@/lib/secureSession';
import { isRecovering, receive } from './actions';
type State = {
  session: Session | null;
  ready: boolean;
  reset: boolean;
  message: string;
  finishReset: () => void;
};
const Context = createContext<State | null>(null);
export function useSession() {
  const state = useContext(Context);
  if (!state) throw Error('Session context missing');
  return state;
}
export function SessionProvider({ children }: PropsWithChildren) {
  const [session, set] = useState<Session | null>(null),
    [ready, readySet] = useState(!configured),
    [reset, recover] = useState(false),
    [message, notify] = useState('');
  useEffect(() => {
    if (!configured) return;
    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, next) => {
      if (!active) return;
      if (event === 'SIGNED_OUT') {
        queries.clear();
        recover(false);
        void forgetSession().catch(() => notify('Unable to clear local storage.'));
      }
      set(next);
    });
    const refresh = (s: string) => {
      if (s === 'active') void supabase.auth.startAutoRefresh();
      else void supabase.auth.stopAutoRefresh();
    };
    refresh(AppState.currentState ?? 'active');
    const lifecycle = AppState.addEventListener('change', refresh);
    async function link(url: string) {
      try {
        const action = await receive(url);
        if (action && active) {
          recover(action === 'reset');
          notify('');
        }
      } catch {
        if (active) notify('This link could not be used. Start again or request a new email.');
      }
    }
    const links = Linking.addEventListener('url', ({ url }) => void link(url));
    async function restore() {
      const initial = await Linking.getInitialURL();
      if (initial) await link(initial);
      const { data } = await supabase.auth.getSession();
      if (active) {
        set(data.session);
        recover(!!data.session && (await isRecovering()));
      }
    }
    void restore()
      .catch(() => notify('Unable to restore your session. Sign in again.'))
      .finally(() => {
        if (active) readySet(true);
      });
    return () => {
      active = false;
      subscription.unsubscribe();
      lifecycle.remove();
      links.remove();
      void supabase.auth.stopAutoRefresh();
    };
  }, []);
  return (
    <Context.Provider value={{ session, reset, ready, message, finishReset: () => recover(false) }}>
      {children}
    </Context.Provider>
  );
}

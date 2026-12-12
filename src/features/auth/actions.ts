import Constants from 'expo-constants';
import { isRunningInExpoGo } from 'expo';
import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { supabase } from '@/lib/supabase';
import { callback } from './callback';
WebBrowser.maybeCompleteAuthSession();
function redirect(path: 'auth' | 'recovery') {
  const uri = makeRedirectUri({ scheme: 'forme', path });
  if (!isRunningInExpoGo() || /^exps?:\/\//.test(uri)) return uri;
  // SDK 58 Android can return the standalone scheme even inside Expo Go.
  const host = Constants.expoConfig?.hostUri;
  if (host && /^[a-z0-9.\-]+(:\d+)?$/i.test(host)) return 'exp://' + host + '/--/' + path;
  return uri;
}
export const redirects = {
  auth: redirect('auth'),
  recovery: redirect('recovery'),
};
// Expo Go on iOS returns any exp:// address to the browser session by scheme, and Supabase accepts
// the loopback return on every network. Email links still need the reachable host above.
const browserReturn =
  Platform.OS === 'ios' && isRunningInExpoGo()
    ? 'exp://127.0.0.1:' +
      (/:(\d+)$/.exec(Constants.expoConfig?.hostUri ?? '')?.[1] ?? '8081') +
      '/--/auth'
    : redirects.auth;
const pending = 'forme.pending',
  recovery = 'forme.recovery';
let running = false,
  receiving = false,
  handled = '';
export const isRecovering = async () => !!(await SecureStore.getItemAsync(recovery));
export async function receive(url: string, auth = redirects.auth) {
  const tokens = callback(url, { ...redirects, auth });
  if (!tokens || receiving || tokens.session.access_token === handled) return;
  receiving = true;
  try {
    const timestamp = Number(await SecureStore.getItemAsync(pending));
    if (
      !tokens.recovery &&
      !tokens.confirmation &&
      !(Date.now() - timestamp < 600000 && timestamp <= Date.now())
    )
      throw Error('Start Google login again.');
    const { data } = await supabase.auth.getSession();
    if (data.session && !tokens.recovery) return;
    if (tokens.recovery) await SecureStore.setItemAsync(recovery, '1');
    const { error } = await supabase.auth.setSession(tokens.session);
    if (error) {
      if (tokens.recovery) await SecureStore.deleteItemAsync(recovery);
      throw error;
    }
    handled = tokens.session.access_token;
    await SecureStore.deleteItemAsync(pending);
    return tokens.recovery ? 'reset' : 'signed-in';
  } finally {
    receiving = false;
  }
}
export async function google() {
  if (running) return;
  running = true;
  try {
    // Development aid. This exact address must be in the Supabase redirect allow list.
    if (__DEV__) console.info('Auth return · ' + browserReturn);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        skipBrowserRedirect: true,
        redirectTo: browserReturn,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) throw error;
    await SecureStore.setItemAsync(pending, String(Date.now()));
    const result = await WebBrowser.openAuthSessionAsync(data.url, browserReturn);
    if (result.type === 'success') await receive(result.url, browserReturn);
  } finally {
    running = false;
    await SecureStore.deleteItemAsync(pending);
  }
}
export type FormMode = 'login' | 'signup' | 'forgot' | 'reset';
export async function emailAction(mode: FormMode, address: string, password: string) {
  const email = address.trim();
  if (mode === 'forgot') {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirects.recovery,
    });
    if (error) throw error;
    return 'If the address is registered, check your inbox for a password link.';
  }
  if (mode === 'reset') {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    await SecureStore.deleteItemAsync(recovery);
    return 'Password updated.';
  }
  const { data, error } =
    mode === 'signup'
      ? await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirects.auth },
        })
      : await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.session ? '' : 'Confirm your email using the link in your inbox.';
}
export async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) throw error;
  handled = '';
}

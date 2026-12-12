import { useState, useCallback } from 'react';
import { View, useWindowDimensions, BackHandler } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Image } from 'expo-image';
import {
  Page,
  T,
  Button,
  Field,
  ErrorState,
  Hit,
  Icon,
  OfflineNotice,
  Line,
  Kicker,
  announce,
} from '@/components/ui';
import { layout as l } from '@/theme';
import { useOnline } from '@/data/queries/public';
import { configured } from '@/lib/supabase';
import { useSession } from './Session';
import { emailAction, google, signOut, type FormMode } from './actions';
import { explain, describe } from './callback';
const labels = {
  login: 'Sign in',
  signup: 'Create account',
  forgot: 'Send reset link',
  reset: 'Save password',
};
export default function Welcome() {
  const { message, reset, finishReset } = useSession(),
    online = useOnline();
  const [mode, choose] = useState<FormMode | null>(reset ? 'reset' : null),
    [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [busy, wait] = useState(false),
    [error, fail] = useState(''),
    [info, say] = useState('');
  const { height } = useWindowDimensions();
  function select(next: FormMode | null) {
    choose(next);
    setPassword('');
    fail('');
    say('');
  }
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (!mode || reset) return false;
        if (!busy) {
          choose(null);
          fail('');
          say('');
          setPassword('');
        }
        return true;
      });
      return () => sub.remove();
    }, [mode, busy, reset]),
  );
  async function submit() {
    if (busy || !online) return;
    if (mode && mode !== 'reset' && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      fail('Enter a valid email address.');
      return;
    }
    if (mode && mode !== 'forgot' && (!password || (mode !== 'login' && password.length < 8))) {
      fail('Enter a password of at least eight characters.');
      return;
    }
    wait(true);
    fail('');
    say('');
    try {
      if (!mode) {
        await google();
        return;
      }
      const note = await emailAction(mode, email, password);
      say(note);
      announce(note || 'Signed in');
      if (reset) finishReset();
    } catch (e) {
      if (__DEV__) console.warn('Auth step failed · ' + (mode ?? 'google') + ' · ' + describe(e));
      const text = reset ? 'Could not update your password. Try a new link.' : explain(e);
      fail(text);
      announce(text);
    } finally {
      wait(false);
    }
  }
  return (
    <Page style={{ justifyContent: 'space-between', gap: 24 }}>
      <View style={l.group}>
        <View style={l.between}>
          <T kind="wordmark">forme</T>
          {mode && !reset ? (
            <Hit label="Back to welcome" disabled={busy} onPress={() => select(null)}>
              <Icon name="close" />
            </Hit>
          ) : (
            <Kicker>Design archive</Kicker>
          )}
        </View>
        <Line />
      </View>
      {!mode ? (
        <View style={l.group}>
          <Image
            source={require('../../../assets/fruit-store.jpg')}
            accessible
            accessibilityLabel="Fruit Store, colourful WPA poster"
            style={{ width: '100%', height: Math.max(175, height * 0.36) }}
            contentFit="contain"
          />
          <T kind="meta" tone="secondary">
            Fruit Store · NYC Federal Art Project · Public domain
          </T>
        </View>
      ) : null}
      <View style={l.stack}>
        {!mode ? (
          <T kind="question">A place to discover design and remember what caught your eye.</T>
        ) : (
          <>
            <T kind="issue">
              {mode === 'forgot' ? 'Reset password' : reset ? 'New password' : labels[mode]}
            </T>
            {!reset ? (
              <Field
                label="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                editable={!busy}
                value={email}
                onChangeText={setEmail}
              />
            ) : null}
            {mode !== 'forgot' ? (
              <Field
                label={mode === 'login' ? 'Password' : 'Password · 8 characters or more'}
                value={password}
                editable={!busy}
                secureTextEntry
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                onChangeText={setPassword}
                onSubmitEditing={submit}
              />
            ) : null}
          </>
        )}
        {!online ? <OfflineNotice /> : null}
        {error || message ? <ErrorState message={error || message} /> : null}
        {info ? <T accessibilityLiveRegion="polite">{info}</T> : null}
        {!configured ? (
          <ErrorState message="Add the project URL and publishable key to .env.local, then restart Expo." />
        ) : (
          <Button
            label={mode ? labels[mode] : 'Continue with Google'}
            busy={busy}
            mode="solid"
            disabled={!online}
            onPress={submit}
          />
        )}
        {mode === 'login' ? (
          <Button
            label="Forgot password?"
            mode="text"
            disabled={busy}
            onPress={() => select('forgot')}
          />
        ) : null}
        {reset ? (
          <Button
            label="Cancel and sign out"
            onPress={() => void signOut().catch(() => fail('Sign out failed. Try again.'))}
          />
        ) : (
          <View style={l.between}>
            {mode !== 'login' ? (
              <Button
                style={l.fill}
                label="Email login"
                disabled={busy}
                compact
                onPress={() => select('login')}
              />
            ) : null}
            {mode !== 'signup' ? (
              <Button
                style={l.fill}
                label="Create account"
                compact
                disabled={busy}
                onPress={() => select('signup')}
              />
            ) : null}
          </View>
        )}
      </View>
    </Page>
  );
}

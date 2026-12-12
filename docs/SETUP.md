# Authentication and manual setup

## Current installation · 12 December 2026

Use the [README launch steps](../README.md) and [handoff](../HANDOFF.md) first. The existing project is already populated. Four migrations and the authenticated Cleveland import function are deployed. Do not apply a second baseline to this project. The project-scoped MCP connection worked even though the Supabase CLI was signed out.

SDK 58 Expo Go on the Android emulator required a runtime host fallback in `src/features/auth/actions.ts`. After signing in by email, development Settings shows both return URIs without credentials. Verify the app’s actual auth and recovery routes against the Supabase allowlist. For a build use `forme://auth` and `forme://recovery`. Follow the Google section separately. Email login, cold restoration and logout passed on the emulator. Tiebo confirmed Google login in Expo Go on iPhone. On that platform `browserReturn` uses `exp://127.0.0.1:<Metro port>/--/auth` for the Google browser session. Email confirmation and recovery use the reachable runtime host. Verify those links separately, along with SMTP and the tester list.

## Authentication architecture

Use Supabase email/password and Google OAuth through the system browser.

Use Expo Router protected routes to separate authenticated and unauthenticated navigation.

[Expo authentication documentation](https://docs.expo.dev/guides/authentication/) identifies a significant limitation of Expo Go for OAuth flows requiring a custom scheme. Tiebo has successfully used Moon on his iPhone with Expo Go and Supabase browser OAuth. Start with that approach and verify Forme on the phone. Use a development build only if a concrete incompatibility requires it. An installable Android preview is a useful backup.

## Supabase setup

The previously connected project should be reused after verifying its ownership, region, existing schema and provider configuration.

Do not create a duplicate project unless the configured project is unavailable or unsuitable.

If a new project is required:

1. Open [Supabase](https://supabase.com/dashboard).
2. Create a free project in a European region.
3. Store the generated database password securely.
4. Enable the Data API.
5. Confirm the application connection details.
6. Apply versioned SQL migrations.
7. Inspect every table's grants and RLS policies.

Create `.env.local` containing:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://nudveqqkxpksqtwzszos.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

Commit only an `.env.example` with placeholders.

Configure the same public values for EAS build environments. The local environment file will not automatically be available to remote builders.

## Google OAuth

Tiebo reports Google setup complete. Keep the following instructions for recovery. Verify existing configuration before changing anything. Google-to-Supabase and Supabase-to-app redirects are different.

1. Open [Google Cloud Console](https://console.cloud.google.com).
2. Create or select a project for Forme.
3. Open Google Auth Platform.
4. Configure branding, support email and developer contact details.
5. Select an external audience.
6. Use only `openid`, `email` and `profile`.
7. Create a Web application OAuth client.
8. Register the exact authorized redirect URI:

```text
https://nudveqqkxpksqtwzszos.supabase.co/auth/v1/callback
```

9. Copy the client ID and secret into Supabase Authentication → Providers → Google.
10. Enable and save the Google provider.
11. In Google Auth Platform → Audience → Test users, add the developer accounts and `wim.van.aerschot@gmail.com` if the application remains in Testing.

The Google client secret belongs exclusively in Supabase's provider settings.

[Supabase Google authentication](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

## Mobile deep links

Use the following application identifiers.

```text
Scheme: forme
Android package: be.aqualy.forme
iOS bundle identifier: be.aqualy.forme
Standalone OAuth callback: forme://auth
```

In Supabase Authentication → URL Configuration, allow the precise application callback and password-recovery routes.

Follow the sibling Moon implementation in `../Moon/noctuary/src/auth/google.ts` and `../Moon/noctuary/utils/supabase.ts`. Use `makeRedirectUri({ scheme: 'forme', path: 'auth' })` at runtime. In Expo Go, check the exact generated `exp://.../--/auth` return URI and allow it in Supabase for testing. Recheck when switching networks or tunnels. Avoid blanket redirect wildcards. Do not copy Moon's credentials or scheme. Never log the callback containing tokens.

Use the same redirect for Supabase and `WebBrowser.openAuthSessionAsync`. Match Moon's implicit browser flow for the Expo Go test. Treat this as a development path. For a distributed standalone build, prefer a separately tested PKCE code exchange.

- Start OAuth with `skipBrowserRedirect`.
- Open the returned authentication URL in the system browser.
- Validate the callback scheme and route.
- In the Moon flow, handle OAuth errors and parse access and refresh tokens from the returned fragment, then call `supabase.auth.setSession`. Never mix this handler with a PKCE code exchange.
- Handle cancellation, expiration, repeated callbacks and cold starts.
- Prevent concurrent sign-in flows.

[Supabase native deep linking](https://supabase.com/docs/guides/auth/native-mobile-deep-linking) · [PKCE flow](https://supabase.com/docs/guides/auth/sessions/pkce-flow)

## Email authentication

Support sign-up, login, sign-out, confirmation and password recovery.

During controlled testing, email confirmation can be disabled as suggested in Lesson 7. Re-enable it before genuine external use.

Supabase's built-in email service has restricted recipients and rate limits. Configure a custom SMTP provider before relying on confirmation or password resets for external accounts. [Supabase email testing guidance](https://supabase.com/docs/guides/auth/testing-auth-flows)

## Session security

Store an encryption key in Expo SecureStore.

Encrypt session data with authenticated AES encryption through Expo Crypto and store the encrypted payload in the local persistence adapter. This avoids relying on SecureStore accepting large session strings.

Enable session persistence and automatic token refresh. Manage refresh through React Native application foreground/background lifecycle events.

[SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) · [Expo Crypto](https://docs.expo.dev/versions/latest/sdk/crypto/) · [Supabase refresh lifecycle](https://supabase.com/docs/reference/javascript/auth-startautorefresh)

Clear local account caches, encryption material and query state when signing out.

# Builds and manual dependencies

## Android

The development environment has Android platform tools and Java available.

Start with Expo Go on the Android emulator. For optional standalone builds, prepare development and preview profiles.

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --profile development --platform android
npx expo start --dev-client
```

For the final smartphone demonstration:

```bash
npx eas-cli@latest build --profile preview --platform android
```

Configure the preview profile to produce an internally distributed APK.

## iOS

The Windows environment cannot locally compile an iOS application through Xcode.

Use Expo Go on the iPhone first. Only for a standalone iOS build, use EAS Build with the appropriate Apple Developer membership and registered device.

```bash
npx eas-cli@latest device:create
npx eas-cli@latest build --profile development --platform ios
npx eas-cli@latest build --profile preview --platform ios
```

[Expo internal distribution](https://docs.expo.dev/build/internal-distribution/) · [iOS device build instructions](https://docs.expo.dev/tutorial/eas/ios-development-build-for-devices/)

An Expo Go demonstration needs no Apple Developer membership. Test campus connectivity and rehearse the backup recording.

## Actions requiring human involvement

| Dependency | Required action |
|---|---|
| Teacher | Confirm project and API approval |
| Digitap | Verify deadline and submission details |
| Supabase | Confirm project access and current provider configuration |
| Google Cloud | Google sign-in confirmed on iPhone in Expo Go |
| Google testers | Register the teacher when using Testing mode |
| Expo | Authenticate the build account if necessary |
| Apple | Provide membership and device registration if required |
| Smartphone | Install, authenticate and physically test the app |
| Classmates | Provide genuine design review feedback |
| Presentation | Perform the live demonstration and personal reflection |

Use Supabase MCP for scoped database operations. Google account consent and physical-device interaction remain separate checks.

# forme

A personal design archive for iOS and Android. The project pairs real objects from different disciplines and invites the reader to study what connects them.

**Implementation in progress.** Read [HANDOFF.md](HANDOFF.md) for what runs today, the next feature and the test record. [PLAN.md](PLAN.md) is the living specification. The [original](https://github.com/Aqualy/Forme/blob/dcfc9d8307bbdb7394414a17f48906a66a7f971b/PLAN.md) is preserved in Git.

## Run on a phone

Use Node.js 24 and npm 11 with the committed lockfile. The development machine used Node 24.13.0 and npm 11.6.2. The app uses Expo SDK 58, React Native 0.88, Expo Router and strict TypeScript.

1. Clone the repository, open its root and run `npm ci`.
2. Keep any existing ignored `.env.local`. For a new checkout copy `.env.example` to `.env.local` and fill in the project URL and publishable key from Supabase. Only the two public values in [setup](docs/SETUP.md) belong there. Never use a service-role key, OAuth client secret or database password in the app.
3. Run `npx expo start --go`. Connect a phone with an SDK 58 compatible Expo Go to the same network and scan the QR code. Press `a` with an Android emulator running. For a development build, see [build profiles](eas.json) and [setup](docs/SETUP.md).
4. Sign in with an authorised test account or create one. For Google, verify the current runtime return URI and the separate Google callback as described in [setup](docs/SETUP.md). The emulator loopback URI works only with local port forwarding. Retest after a network change.
5. In Explore, search for `poster`, open the Lembrée Gallery poster, inspect the image and follow its museum credit. Pull to refresh. Toggle airplane mode after loading, check that the cached record and offline notice remain visible, then reconnect.

## Data

The [Cleveland API](https://openaccess-api.clevelandart.org/api/artworks/143846) supplies live records without a key. The curated Supabase index also draws on Cooper Hewitt via Smithsonian Open Access and reviewed Wikimedia Commons files. The app uses the existing seeded project. Starting the app requires no schema migration, data reset or new import. Source links, object identifiers, licence and credit travel with each record.

- [Catalogue selection and replay](catalogue/README.md) includes setup for a separate, empty database and the ID-only Edge Function. [Coverage and duplicate review](catalogue/coverage.md) describes the pinned release.
- [Schema migrations](supabase/migrations) and [generated types](src/types/database.ts) describe the hosted contract. Private records belong to the authenticated user and are protected by row-level security.
- [Architecture](TECHNICAL_SPEC.md) covers search, personal data, offline reading and the source adapters.

## Verify locally

```sh
npm run typecheck
npm run lint
npm test -- --runInBand
npm run catalogue
npm run test:db -- --catalogue
```

The catalogue command validates checked-in data and creates ignored SQL batches. The database test uses an ephemeral PGlite instance with an anonymous role and two isolated identities. The optional `npm run catalogue -- --probe` contacts image providers. See [testing](docs/TESTING.md) for physical-device checks, Expo Doctor and platform exports.

## Project documents

[Approval pack](docs/API_APPROVAL.md) · [Research](docs/RESEARCH.md) · [Design](docs/DESIGN.md) · [Moodboard](docs/moodboard/moodboard.pdf) · [Wireframes](docs/wireframes/wireframes.pdf) · [User flow](docs/wireframes/user-flow.svg) · [Roadmap](docs/ROADMAP.md) · [Review sheet](docs/REVIEW.md)

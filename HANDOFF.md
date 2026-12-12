# Forme handoff · 12 December 2026

**Resume at Stages 10–11. All planned features exist and were checked on Android. The design review needs real participants and nothing has run on the iPhone.** Tiebo already authorised continuing the whole plan autonomously, maintaining PLAN.md and pushing verified milestones to [Aqualy/Forme](https://github.com/Aqualy/Forme) on `main`. Work only in Forme. No external submission or messaging is authorised. Verify current state before changing it.

## Fresh-session instruction

> Continue implementing Forme from the latest verified checkpoint on main. Read PLAN.md and HANDOFF.md in full first, follow AGENTS.md and preserve all design, architecture and privacy decisions. Check current Git and hosted Supabase state before making changes. Continue through the remaining stages, test each increment, update both documents and push meaningful verified commits. Report genuine human dependencies without inventing approvals or submitting anything.

## Read first

1. On the original PC use the repository at `C:\school\sem5\Visual Code\Work\02 React Native app\Forme`. Moon and Red Threads are separate projects. Read [PLAN.md](PLAN.md) and this file in full. Follow [AGENTS.md](AGENTS.md), [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md), [visual direction](docs/DESIGN.md) and both installed Supabase skills in `.agents/skills`. Check version-sensitive official documentation. The roadmap and acceptance checks are in PLAN sections 15–19. The original November schedule and empty-repository observations are historical.
2. Run `git status -sb`, `git log -8 --oneline`, `git remote get-url origin` and `git ls-remote origin refs/heads/main`. Compare current files and newer commits with this checkpoint. Preserve any local work. No reset, force push, backdating, duplicate project or new scaffold. Git already preserves the original [plan](https://github.com/Aqualy/Forme/blob/dcfc9d8307bbdb7394414a17f48906a66a7f971b/PLAN.md) and [handoff](https://github.com/Aqualy/Forme/blob/dcfc9d8307bbdb7394414a17f48906a66a7f971b/HANDOFF.md).
3. Confirm project-scoped Supabase tools point to `nudveqqkxpksqtwzszos`. Inspect migrations, tables, grants, policies and Edge Functions read-only before any write. The linked project is already populated. Use the existing ignored `.env.local` on this machine. Never print keys or log tokens, personal writing or email. See [setup](docs/SETUP.md) for a fresh checkout. CLI login was absent, scoped MCP worked.
4. See [README](README.md) for a reproducible launch and [test instructions](docs/TESTING.md). Check `.work/LOCAL_RESUME.md` on the original PC for local-only AVD, test account and cleanup notes. All essential architecture, code, tests and catalogue inputs are in Git.

## Checkpoint and evidence

| Stage | Commit | Working evidence and limits |
|---|---|---|
| Baseline | `dcfc9d8` | Both original specifications pushed before editing. |
| 0 | `9f969b5` | [Approval pack](docs/API_APPROVAL.md), [moodboard](docs/moodboard/moodboard.pdf), [wireframes](docs/wireframes/wireframes.pdf), flow and planning docs. Both two-page PDFs rendered and checked. Approval pending. |
| 1 | `42a70c9` | SDK 58.1.2, React Native 0.88.2, strict TS, Jest/RNTL, Expo Router, EAS profiles and identity. Doctor passed 20/20 at setup. |
| 2 | `52d8585` | Three tabs, themes, fonts, icon, splash and shared states. Android default and 329 dp dark at 150% font scale checked on the shell. |
| 3 | `d6386e2` | Live Cleveland search, object attribution, button zoom and caching. Android loaded 143846 and retained it offline. Source returned HTTP 200 separately. Chrome first run interrupted browser navigation. |
| 4 | `1196d54` | Four hosted migrations, generated types, private policies, transactional RPCs and anonymous/two-subject rollback checks. Two actual temporary Auth accounts also exercised ownership isolation. |
| 5 | `a519bc2` | Email login, cold restoration and logout observed on Android. Google initial provider redirect verified. Forme consent, cancellation, confirmation email and recovery delivery still open. |
| 6 | `fad655e` | 335 published records and associated media, 3 issues, 9 pairs, 22 cross-disciplinary links. Image checks, local seed replay and hosted two-account tests passed. Authenticated ID-only import deployed. |
| 7 started | `5de32b8` | Typed catalogue and personal repositories, query hooks, progress logic and FavouriteButton. Clean verification described below. |
| 7 tests | `996c83b` | Additional discovery tests in tests/discovery.mjs. Run the seeded database suite for these checks. |
| 7 reader | `473fa44` | Discover, issue detail, editorial spread, progress and catalogue/live object routing implemented. TypeScript and lint passed, existing 16 Jest tests passed during integration. No schema changes. Native verification pending. |
| 7 Explore | `63a456d` | Catalogue index, filters, grid and compact layouts, creator pages and live section checked on the Android emulator, including synonym and accent-free search, pagination, state after returning, a live object and airplane mode. 22 Jest tests passed. No schema changes. iPhone and large-text Explore checks pending. |
| 8 archive | `7b55e23` `f2e5503` `d1e134a` | Settings with last tab, log sheet, encounters on the object page, Saved, Diary and ordered collections checked on the Android emulator and read back from a second client. 32 Jest tests passed. No schema changes. iOS date picker, stars and screen reader checks pending. Clear activity was cancelled on the device, not confirmed. |
| 9 features | `9302abe` | Pairings, opt-in sharing, Taste and explained recommendations checked on the Android emulator. Share sheet opened and dismissed, nothing sent. Pairing privacy confirmed from a second account. 35 Jest tests passed. No schema changes. |
| 11 partial | `39645c9` | Favourite-state guard in the log sheet, rating control test, dark appearance at 1.5 font scale on Android, iOS and Android bundle export, catalogue build and seeded database suite. 37 Jest tests passed. Expo Doctor fails one check for four available patch and minor updates that were left uninstalled. |
| 11 accounts | `a3c01fe` | Account switch on Android showed an empty archive for the second account and restored the first. Clean `git archive` extract passed install, TypeScript, lint and 37 Jest tests. Slow network unmeasured. |

**Current screen coverage** — Every planned screen was exercised on Android: welcome, auth, Discover, Explore, creator pages, catalogue and live details, logging, Archive with Saved, Diary, Lists and Taste, collection and pairing screens, sharing and Settings. Nothing has run on the iPhone. Google consent, confirmation and recovery email delivery, VoiceOver and TalkBack are unverified.

## Next implementation steps

1. Stage 7 code is in place. On the iPhone repeat the reader, both detail ID paths in `src/features/explore/Detail.tsx` and Explore at large text. `ensureDesign` handles importing a previously unseen live Cleveland ID on save or log. Never submit arbitrary metadata.
2. A second Metro in watch mode on port 8082 with `adb -e reverse tcp:8082 tcp:8082` worked alongside the CI-mode server on 8081. Email login does not depend on the port. The Google return URL does.
3. Stage 8 code lives in `src/features/archive` and `src/features/encounters`. The device account holds one De Stijl entry, two favourites and the collection Red signals for demo evidence. `.work/check-archive.mjs` reads that state from a second client without changing it.
4. Repeat the Stage 8 walkthrough in [testing](docs/TESTING.md) on the iPhone, including the compact date picker, the star glyphs and VoiceOver on the rating control.
5. Stage 9 logic is in `src/features/archive/insight.ts` with `Pairing.tsx` and `Taste.tsx`. The device account holds five diary entries, one pairing and one collection as demo state. `.work/seed-taste.mjs` added four of those entries and should not be run again.
6. Remaining work depends on people or hardware: the design review with real participants, the iPhone rehearsal with Google consent, TalkBack and VoiceOver, email delivery, the Expo package update decision, the presentation, the recording and the Digitap submission. No feature work is outstanding in PLAN sections 4–12.
7. Stages 10–12 need genuine [review](docs/REVIEW.md), accessibility, offline, large text, performance and platform QA, a real phone rehearsal, final exports, Android preview where available, nine-minute presentation, backup recording, README and a clean source ZIP tested after extraction. Follow PLAN 18 for the exact demo. Keep review fields empty until real participants respond.
8. For each working increment, inspect the diff, run relevant checks, test on the emulator, update the PLAN ledger and this file, commit and push. Record the commit, database changes, tests, phone steps, deviations and unknowns. Keep app UI, business logic and data access separate. Use only approved real data in the application.

## Verification notes

- The checkpoint was extracted with `git archive` into an ignored directory. No environment file, dependencies or generated SQL batches were included. On the `5de32b8` extract, `npm ci`, TypeScript, lint, all 16 Jest tests, catalogue validation and PGlite migration, seed replay and isolation checks passed. The [local check sequence](README.md#verify-locally) recreates the seed before running the in-memory database tests. This is a development check, separate from the final source ZIP and phone rehearsal.
- On 12 December `npm audit` reported 22 moderate package findings through `glob` and `minimatch`, zero high or critical. Review transitive updates against SDK 58 and Jest, then rerun the full checks after any lockfile change. No forced update was applied.

## Backend and device notes

- Verified 12 December via scoped tools. All 16 public-schema tables use RLS, no unprotected public tables, 335 published designs, 335 source records and 335 media. Issues Attention, Construction and Information each have positions 0, 1, 2. Hosted migrations match `supabase/migrations`. Edge Function `import-cleveland` v1 active, JWT verification on. Rejected unauthenticated, malformed and unrelated submissions and returned the same ID on repeat. [Catalogue replay and rights](catalogue/README.md) and [coverage](catalogue/coverage.md) describe all sources and 141 candidate matches kept distinct. Do not reseed or reset the hosted project on resume.
- Hosted tests used two temporary identities and a second client. Verified catalogue write denial, settings, favourites, encounters, collection isolation and deletion, progress and private pairings. Two disposable QA users remain for device work. After QA sign out and remove only those exact identities with matching IDs and purpose, as described locally. Never clear a real account. The hosted QA script resets its test account. Use the local PGlite tests for routine checks.
- The public cache retains every loaded catalogue page after successful fetches. A simulated second-page failure preserved the earlier snapshot through an offline restart. Test on-device pagination and returning to a previously selected object offline. The Explore grid should use the smallest available museum derivative. Cleveland provides a web image, with no separate thumbnail in the reviewed response. Keep full-resolution print images out of grids.
- Public SQLite cache and Expo Image support offline reading. Private query state remains account-scoped in memory. Clear on logout. Never enqueue failed writes. Report freshness and allow retry per source. Keep AES-GCM encrypted auth storage backed by SecureStore.
- Windows PC, Node 24.13.0 and npm 11.6.2. Android AVD `Medium_Phone_API_37.0` with Expo Go 58.0.6 worked on port 8081 via reverse forwarding. Check `adb devices`, Metro status and the current screen before launch. The previous Metro used CI mode, so restart that specific server for new routes if necessary. Local state can change between sessions.
- Android Expo Go generated a standalone scheme initially. The fallback in `src/features/auth/actions.ts` produced `exp://127.0.0.1:8081/--/auth` and the matching recovery route. On the iPhone use the exact runtime LAN or tunnel returns shown in development Settings. Verify Supabase allowlisting separately from Google’s HTTPS callback. The emulator loopback address is specific to reverse forwarding. Standalone app uses `forme://auth` and `forme://recovery`. Avoid broad wildcards. Email auto-confirm was enabled, leaked-password protection disabled. Recheck provider, SMTP and region before external use.

## External decisions still open

Teacher API and late-start approval, freeze exception, actual Digitap deadline and format, tester status if Google remains in Testing, consent on Tiebo’s iPhone, genuine design-review feedback and the final demonstration are unverified. Course PDFs 06–10 are under `../../../School/02 React-Native App` from this repository. Do not infer completion from elapsed dates, screenshots or emulator results. Work on independent implementation can continue. Never upload, message a teacher or submit without express authorisation.

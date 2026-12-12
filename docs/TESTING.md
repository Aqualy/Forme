# TESTING.md — Verification strategy

## Current evidence

The [handoff](../HANDOFF.md) lists the last verified commit for each increment. Record emulator, client, database and real-phone observations separately. A passing database test does not verify a native screen.

### Repeat the passing checks

From the repository root, install the lockfile with `npm ci` on a new checkout. Run `npm run typecheck`, `npm run lint` and `npm test -- --runInBand`. Then run `npm run catalogue` before `npm run test:db -- --catalogue`. The latter replays migrations and generated batches in a local in-memory PostgreSQL instance, verifies anonymous and private permissions, and checks catalogue search and related records. No hosted database changes are made. `npm run test:db` alone omits the seeded catalogue.

### Phone walkthrough for the current baseline

1. Open a compatible Expo Go using [setup](SETUP.md). Confirm the changing catalogue image, its credit, introduction and authentication options at regular and enlarged font sizes. Enable reduced motion and verify that the welcome artwork stays still. Restore the original motion preference. Try email login, close and reopen, then sign out in Archive → Settings. Check that the earlier user's data disappears.
2. Open Explore and search for `poster`. Open the Lembrée Gallery object, inspect its complete image, zoom and reset, follow its museum and rights links, then go back. Verify the query and scroll position survive.
3. With the object loaded, disconnect, read cached content and check the timestamp. Reconnect and refresh. Check both forced dark mode and follow-system colours where available.
4. To verify the Stage 7 reader, start Attention with an unused test identity. Open each side separately, save one, expand the connection, advance, restart and verify the same next pair on a second device. Complete and revisit all three issues. Verify account isolation by switching accounts. Record actual phone model, OS, SDK, commit, test date, elapsed time and observed failures. No account identifiers or session tokens belong in the record.
5. To verify Explore, clear the search and scroll to Load more designs. Search `stoel` and `lembree`, then open Filters, choose Furniture with 1900 as the first year and apply. Open a design, follow its creator, go back twice and confirm the filter and position are unchanged. Switch between the image grid and the compact index.
6. To verify the diary, open any design and choose Log. Tap the fourth star twice for 3.5, write an observation, choose up to three qualities, name a new collection and save. The object page should list the entry under Your encounters with its rating. Log the same design again without a rating and confirm the earlier rating stays. Edit one entry and delete the other from Archive → Diary.
7. In Archive check Saved and change its order, then open Lists, open the collection, choose Edit, add a saved design, move it up and save. Reopen the collection and confirm the order. Sign in on a second device and confirm the same favourites, entry, rating and order.
8. In Archive → Settings choose Dark, close the app completely and reopen it. The Archive tab and dark appearance should return. Choose Delete saved activity and cancel, then confirm nothing changed. Only confirm the deletion with a disposable account.
9. Turn on airplane mode. Saved, Diary and Lists keep what was loaded and show the offline notice, and Log, Edit, Delete and New collection are unavailable. Reconnect and pull to refresh.
10. With two saved designs open Archive → Saved → Create a pairing. Choose both, write the connection and save. Choose Share pairing and read the preview: it should hold both titles and source links without your writing. Go back, choose Include my observation and share again to see the text added. Cancel the share sheet each time unless you mean to send it.
11. Open Archive → Taste with fewer than five entries and confirm the progress explanation. After the fifth entry, pull to refresh and compare every count with the diary. Check that each suggestion under From what you saved names the saved design and a reason, and that saved designs are never suggested.

## Automated checks

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test -- --runInBand
npm run catalogue
npm run test:db -- --catalogue
npx expo-doctor
npx expo export --platform android
npx expo export --platform ios
```

These checks validate implementation quality and JavaScript bundling. Native build and physical-device tests remain separate requirements.

## Unit testing

Cover:

- Every cultural source adapter.
- Incomplete records.
- Missing creators and images.
- Date ranges and approximate dates.
- Rights decisions.
- Duplicate candidate generation.
- Search ranking.
- Personal rating calculations.
- Recommendation reasons.
- Issue completion.
- Taste statistics.

## Database testing

Use an anonymous session and two authenticated test accounts.

| Scenario | Expected result |
|---|---|
| Read published catalogue | Allowed |
| Update catalogue through mobile credentials | Denied |
| Read another user's diary | Denied |
| Favourite a design twice | No duplicate |
| Add an object to another user's collection | Denied |
| Change a row's owner | Denied |
| Delete another user's pairing | Denied |
| Retrieve personal progress on a second device | Correct data |
| Delete a collection | Membership removed, design and diary preserved |

## Physical-device testing

Test on at least one real smartphone and obtain coverage of both operating systems through physical devices or additional emulators where available.

Required cases:

- Google authentication.
- Email registration and login.
- Authentication cancellation.
- Session restoration.
- Sign-out and account switching.
- One-handed discovery.
- Saving within 15 seconds.
- Recovering from a disconnected network.
- Writing and editing a diary entry.
- Creating and sharing a pairing.
- Returning to an unfinished issue.
- Large text and reduced motion.
- Backgrounding and reopening the application.
- Cold launch of the final installable build.

No physical test should be marked complete without observed evidence.

## Performance targets

- First useful cached screen within two seconds on the reference phone.
- Typical online discovery content visible within four seconds on a stable connection.
- Immediate pressed feedback.
- Smooth scrolling without persistent blank images.
- No indefinite loading indicators.
- No full-resolution image downloads in catalogue grids.

Measure these during implementation and record actual results.

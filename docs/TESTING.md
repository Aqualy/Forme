# TESTING.md — Verification strategy

## Automated checks

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test -- --runInBand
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

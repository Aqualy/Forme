# ROADMAP.md — Implementation sequence

See [the dated ledger](../PLAN.md#implementation-ledger) and [handoff](../HANDOFF.md) for verified features, commits, pending checks and the next step. This document describes the intended sequence.

Each stage produces a working increment. Complete acceptance checks before progressing to dependent functionality.

## Stage 0 — Documentation and approval

**Deliverables**

- Finalise all planning documents.
- Produce the visual moodboard and annotated wireframes.
- Prepare the teacher-facing API documentation.
- Confirm API and late-start approval.

**Acceptance**

The idea, data sources and complete user flow can be explained without opening the codebase.

## Stage 1 — Project foundation

- Initialise the SDK 58 Expo project within the existing repository.
- Preserve existing Git and agent-skill files.
- Configure strict TypeScript, linting and tests.
- Establish Expo Router and development-build configuration.
- Remove template content.
- Add environment examples and Git exclusions.

**Acceptance**

The application launches, displays the Forme identity and passes static checks.

## Stage 2 — Visual system and navigation

- Install and bundle typography.
- Implement design tokens.
- Build shared buttons, captions, image frames and state components.
- Establish the three-tab navigation.
- Implement the custom icon and splash identity.

**Acceptance**

The navigation works on small and large phone layouts, with accessible touch targets and text scaling.

## Stage 3 — Live API integration

- Implement Cleveland search and object adapters.
- Connect the first real catalogue results.
- Implement artwork details.
- Add image attribution, loading, errors, empty results and refresh.
- Validate real image delivery.

**Acceptance**

A user can retrieve the actual Lembrée Gallery poster, open the original record and recover from a failed request.

## Stage 4 — Database foundation

- Inspect the connected Supabase project.
- Apply catalogue and user-data migrations.
- Create references, constraints and indexes.
- Configure RLS and grants.
- Generate database TypeScript definitions.
- Test access using independent accounts.

**Acceptance**

Public catalogue data is readable as intended. No user can read or mutate another user's personal data.

## Stage 5 — Authentication

- Implement email registration and login.
- Configure encrypted session persistence.
- Implement Google OAuth and deep linking.
- Add protected routes and sign-out.
- Test authentication lifecycle.

**Acceptance**

Both authentication methods lead to the same application experience. Restart and logout behave correctly.

## Stage 6 — Catalogue assembly

- Implement Smithsonian streaming imports.
- Build the approved Commons record manifest.
- Import reviewed Cleveland records.
- Normalise labels, dates, contributors and classifications.
- Perform rights checks and image probes.
- Produce coverage and duplicate reports.

**Acceptance**

Meet the catalogue coverage targets or document measured shortfalls. No unapproved image is published.

## Stage 7 — Discovery and exploration

- Implement issue and pair layouts.
- Populate the three reviewed issues.
- Add issue progress.
- Implement catalogue search, filters and creator pages.
- Add related-design navigation and live results.

**Acceptance**

All three issues can be completed and resumed. Search supports actual designers, disciplines, materials and titles.

## Stage 8 — Personal archive

- Implement favourites and settings.
- Add encounter logging and rating.
- Add the diary.
- Implement collections and ordering.
- Synchronise all saved information through Supabase.

**Acceptance**

A user can save a design, log a rating, create a collection and retrieve everything after signing in on another device.

## Stage 9 — Distinctive features

- Implement personal pairing creation.
- Build native sharing.
- Add taste summaries.
- Add explainable recommendations.

**Acceptance**

All generated summaries reference actual activity. Personal pairings survive account restoration and sharing requires an explicit action.

## Stage 10 — Design review

Conduct the Lesson 8 review with three participants where possible.

Use the task:

> Find a design you would like to remember and save it to your archive.

Record seconds, taps, hesitation, mistaken presses and verbal feedback.

Follow the documented format.

- One minute to introduce the task.
- Four minutes of hands-on use.
- Eight minutes of feedback.
- Two minutes to summarise changes.

### Review feedback

#### Must

_No actual review feedback received._

#### Should

_No actual review feedback received._

#### Could

_No actual review feedback received._

Keep these sections empty until genuine feedback is collected.

Resolve Must items before proceeding to polish.

## Stage 11 — Quality and polish

- Test on iOS and Android.
- Check dark mode, screen readers and large text.
- Test airplane mode and slow connections.
- Inspect image memory and scrolling performance.
- Verify navigation restoration.
- Remove unused components and dependencies.
- Complete documentation.
- Freeze features according to the agreed academic schedule.

**Acceptance**

All core flows work consistently without crashes, inaccessible controls or misleading data.

## Stage 12 — Submission preparation

- Rehearse a fresh Expo Go launch on the iPhone. Prepare an Android preview APK when available.
- Perform the physical smartphone rehearsal.
- Produce the presentation.
- Record the demo video.
- Finish the README.
- Create the submission ZIP.
- Verify GitHub access and the final commit.

**Acceptance**

The app can be demonstrated from a fresh open on a physical phone, the backup recording works and every submission artefact is accounted for.

Progress and exceptions live in [PLAN](../PLAN.md). Use [the review sheet](REVIEW.md) with participants.

# FORME
## A personal archive of design

**Discover design. Develop your eye. Remember what you love.**

Forme is a mobile application for discovering design across disciplines, documenting personal encounters with it and gradually building an understanding of your own taste.

Its defining interaction is **the pairing**. Two seemingly unrelated objects are presented together, connected through a particular design decision. A magazine cover and a radio might share a striking use of red. A textile and a poster might organise information through repetition.

Users can explore these connections, discover individual objects, rate them, write observations, maintain collections and eventually create connections of their own.

The experience combines the personal diary of Letterboxd, the associative discovery of Are.na, the visual culture of an independent design publication and the credibility of institutional collections.

---

# 01. Project foundation

## Implementation ledger

**12 December 2026 · Stages 0–9 implemented. Stage 10 waits for real reviewers. Stage 11 checks in progress.** [Current handoff](HANDOFF.md) contains the restart procedure, verified baseline and open work. Read this entire plan and the handoff together. The original November dates, setup observations and code-free baseline below document the planning period. Use current evidence for execution. Tiebo has authorised implementation and verified milestone pushes to `main`. Submission and third-party decisions remain separate.

[Original 2,044-line specification](https://github.com/Aqualy/Forme/blob/dcfc9d8307bbdb7394414a17f48906a66a7f971b/PLAN.md) · [Evidence and next actions](HANDOFF.md)

- 11 Dec 2026 · dcfc9d8 preserved both documents byte-for-byte before edits. GitHub public and writable. Project-scoped MCP available. Empty database inspection found PostgreSQL 17.12, zero application tables, migrations, public policies and accounts. Email and Google enabled, email auto-confirm enabled. API 37 AVD and WHPX present.
- External gates remain open for approval, freeze exception, Digitap deadline and format, tester status, genuine reviews, phone and submission. No permission to submit externally.
- Stage 0 · Planning pack built. Two pages each in both PDF exports, rendered and checked. Both studies fit a 360 px browser. Teacher decisions pending.
- Stage 1 · Expo SDK 58.1.2, Router, strict TS, Jest/RNTL, development and APK profiles. Matched react-dom to React 19.3.0 to resolve npm peer drift. API 37 Expo Go 58.0.6 displayed identity. TS, lint, render test and 20/20 Doctor checks passed.
- Stage 2 · Three persistent tabs, theme, symbols, font licensing, state controls and launch identity. Verified default and reduced Android viewport, dark mode and 1.5 font scale. Image components follow with live data.
- Stage 3 · Live Cleveland search, object details, pinch and button zoom, attribution, request cancellation, backoff and public SQLite cache. Android loaded 143846 and retained it through airplane mode. Museum URL returned 200 independently. Chrome first-run interrupted the emulator browser check. Eight tests passed.
- Stage 4 · Four versioned migrations on nudveqqkxpksqtwzszos. All 16 public tables protected. Anonymous + two subjects passed rollback tests locally and on the empty hosted schema. Two real temporary Auth sessions confirmed ownership denial and second-client settings. Hosted activity checks passed after seeding in Stage 6. Event-trigger RPC grants removed. Private ingestion denies all mobile access. Leaked-password protection remains disabled. CLI signed out, scoped MCP supplied DDL and types. Region not exposed by scoped tools.
- Stage 5 · Email auth, recovery, confirmation links, implicit browser flow, protected routes, AES-GCM SQLite storage backed by SecureStore. Email login, cold restoration and logout observed on Android. Expo Go returned the standalone scheme initially, so the app falls back to the runtime Expo host. Verified exp://127.0.0.1:8081/--/auth and /--/recovery via Android reverse forwarding, and independently verified Google authorization 302 with the Supabase callback. Chrome first-run prevented consent and cancellation verification. Allowlist on the actual iPhone network, email delivery and tester status unconfirmed.
- Stage 6 · 335 published designs across ten disciplines, 84 graphic / type / poster / editorial and 107 furniture / product. Three complete issues, 18 distinct designs and 22 cross-disciplinary links. Reviewed imagery, checked all published image URLs twice, retained 141 potential duplicates for edition-level review with no automatic merges. Cleveland supplies a web derivative in place of a separate thumbnail. Verified the authenticated ID-only Edge Function for accepted, repeated, malformed and excluded records. Hosted two-account checks passed after import. Rights, coverage and replay instructions live in catalogue/. Academic approval remains separate.
- Stage 7 started · Typed public and account-scoped repositories, query hooks, a server-confirmed favourite control and zero-based progress helpers are ready for integration. Archive membership stays in memory. Stages 8–12 remain open.
- Stage 7 reader · `996c83b` adds catalogue search and pagination tests. `473fa44` connects Discover, issue navigation, paired captions, swipe and progress controls, saving, related designs and both live and catalogue detail paths. No database changes. TypeScript and lint passed and the existing 16 Jest tests ran successfully during integration. Metro timed out in watch mode. CI mode was restored and port 8081 verified. Native reader checks, the full Explore index, filters and creator pages are next.
- Fresh-session checkpoint · `fad655e` catalogue and `5de32b8` query and progress modules pushed. A clean Git archive of `5de32b8` passed npm ci, TypeScript, lint, 16 Jest tests, the catalogue build and seeded local RLS replay. The handoff, launch guide and testing instructions now describe the actual state. The development extract is separate from the final submission. Review npm audit findings for glob and minimatch during Stage 11.
- Stage 7 search · `996c83b` covers every cursor page, ranking, synonyms and combined filters. All 335 hosted IDs enumerated once. Store complete public search snapshots after successful queries and retain the prior pages after failed refreshes.
- Stage 7 Explore · `63a456d` adds the catalogue index with a 24-item cursor, discipline, collection and year filters in a modal, image grid and compact index stored in settings, creator pages and a separately retried live Cleveland section. Checked on Android API 37 in Expo Go: accent-free “lembree”, Dutch “stoel”, second page, Furniture from 1900, Carlo Bugatti creator page, filters retained after returning from an object, live “poster” matches, a live object with related reasons and airplane mode keeping loaded results. A second client confirmed all nine pairs complete and the De Stijl favourite for the device account. Contributors with several roles appear once in bylines and the tile heart sits beside its caption. TypeScript, lint and 22 Jest tests passed. No database changes. iPhone, Google consent and large-text Explore checks remain open.
- Stage 8 archive · `7b55e23` stores appearance, Explore layout, haptics and the last tab with the account and confirms before clearing activity. `f2e5503` adds the log sheet with an editable date, half-star rating, observation, three qualities, encounter type, favourite and an existing or new collection, plus previous encounters with edit and delete on every object page. `d1e134a` builds Archive with Saved in three orders, a monthly Diary and collections with manual ordering and editable membership. Checked on Android API 37 in Expo Go: dark appearance and the Archive tab returned after a cold start, a 3.5-star entry was logged, edited and kept its rating after a later unrated entry, an entry was deleted from the diary, a collection was reordered, and airplane mode kept loaded content while disabling writes. A second client read the same settings, favourites, rating 7 and collection order for the device account. The destructive branch of clear activity was cancelled on the device and is covered by the earlier hosted database test. Stars are drawn by clipping a solid glyph because the Android symbol font has no filled star. iOS date picker, star rendering and VoiceOver remain unverified. TypeScript, lint and 32 Jest tests passed. No database changes.
- Stage 9 features · `9302abe` adds private two-design pairings shown as a spread, a native share sheet that sends titles and source links and adds the observation only after an explicit choice, a Taste tab that explains progress below five encounters and then shows counted disciplines, qualities, materials, periods, ratings and revisited designers, and recommendations that alternate between the three most recent favourites with their reason. Checked on Android API 37 in Expo Go: pairing created from two favourites, both share previews read from the system sheet and dismissed without sending, Taste before and after the fifth entry, and suggestions for De Stijl and the Braun T 52. Four of the five diary entries on the disposable account were added through the same RPC from a script to reach the threshold. A second account saw no pairings from the first. TypeScript, lint and 35 Jest tests passed. No database changes. Material counts appear only when favourites carry materials.
- 12 December iPhone and restyle · `73f26df` returns Google login to the loopback address in Expo Go on iOS and Tiebo confirmed the login on his iPhone. `0625a00` restyles the interface with white pages, ink rules, typewriter metadata and yellow pills after two references he supplied. `ee4ad48` cycles the welcome artwork through the published catalogue in random order. TypeScript, lint and 39 Jest tests passed. Dark appearance and large text need a new pass after the restyle.
- Stage 11 checks so far · `39645c9` makes the log sheet wait for the favourite state so a save can never drop a favourite, and tests the rating control. Archive, diary, Taste and the log sheet were inspected in dark appearance at 1.5 font scale on Android without clipped controls, then the device was returned to 1.0 and light. `expo export` produced Hermes bundles for iOS and Android. The catalogue build and the seeded PGlite suite passed again. TypeScript, lint and 37 Jest tests passed. Expo Doctor reports one failed check: expo 58.1.3, expo-dev-client 58.0.23, expo-router 58.1.0 and expo-sqlite 58.0.19 are available. They were not installed because the router change is a minor version and the emulator runs Expo Go 58.0.6. Decide and retest before the freeze. Still open in Stage 11: iPhone, TalkBack and VoiceOver, slow network, image memory, reduced motion and the npm audit review. Stage 10 has no reviewers yet and its feedback sections stay empty.
- Stage 11 account and source checks · On Android the device was signed out, signed in with the second disposable account and showed zero reading progress and empty Saved, Diary, Lists and Taste, then returned to the first account with its Archive tab and data. A `git archive` of `a3c01fe` extracted without environment files, dependencies or local work, and passed `npm ci`, TypeScript, lint and 37 Jest tests. A throttled emulator network returned Explore results before the first reading at five seconds, so slow-network behaviour is still unmeasured. No dependencies were unused. This is a development check, separate from the final submission ZIP.
- Stage 11 post-restyle checks · `efc8845` passed TypeScript, lint, 39 tests, 335-record validation, seeded PGlite checks and both native platform exports. Checked dark appearance and 150% text on Android across Welcome, email login, Discover, compact Explore, Saved, Braun T 52, Log and Settings. See HANDOFF for limits. The full phone rehearsal and genuine review remain open.
- Stage 11 and 12 checks · The Android welcome artwork changed with normal motion and stayed unchanged over 19 seconds with reduced motion after relaunch. Restored emulator settings. The local source ZIP for `9e9e55e` passed extraction, comparison of all 169 Git blobs, npm ci, typecheck, lint and all 39 tests. Repackage if the source changes after review.
- Stages 0–12 tracked below. Historical observations in the specification are retained for context.

## Planning baseline (before implementation)

| Item | Status |
|---|---|
| Project name | Forme |
| Repository | [Aqualy/Forme](https://github.com/Aqualy/Forme) |
| Repository visibility | Public, verified |
| Application code | Empty repository |
| Supabase project | `nudveqqkxpksqtwzszos` |
| Supabase MCP | Configured and authenticated previously |
| Supabase database schema | Unverified |
| Supabase agent skills | Installed locally |
| Course documentation | Lessons 6–10 inspected |
| API research | Live requests performed |
| Teacher approval | Unconfirmed |
| Google OAuth | Configured per Tiebo on 2026-12-11. Forme sign-in and tester status unverified |
| Physical smartphone testing | Outstanding |

The table above records the initial planning state. See the [implementation ledger](#implementation-ledger) and [HANDOFF.md](HANDOFF.md) for the current application, database and Git history.

## Course findings

The local course folder contains five relevant documents, including the previously missing presentation instructions.

- [Lesson 6 — How to plan an app](<C:/school/sem5/Visual Code/School/02 React-Native App/minor-visual-code-26-27-06-plan-an-app.pdf>)
- [Lesson 7 — React & React Native](<C:/school/sem5/Visual Code/School/02 React-Native App/minor-visual-code-26-27-07-react-native.pdf>)
- [Lesson 8 — Design review](<C:/school/sem5/Visual Code/School/02 React-Native App/minor-visual-code-26-27-08-design-review.pdf>)
- [Lesson 9 — Studio](<C:/school/sem5/Visual Code/School/02 React-Native App/minor-visual-code-26-27-09-studio.pdf>)
- [Lesson 10 — Studio and presentation](<C:/school/sem5/Visual Code/School/02 React-Native App/minor-visual-code-26-27-10-studio.pdf>)

The official Digitap brief overrides the earlier restriction on backends and authentication.

Additional requirements discovered in the lessons include:

- Email/password authentication alongside Google.
- Persistent user data across devices.
- A minimum touch target of 44 points.
- Body text of at least 16 points, with exceptions for secondary information.
- Pull-to-refresh, data freshness indicators and preserved navigation state.
- A custom application icon and splash screen.
- A documented design review.
- A README explaining installation and API usage.
- A maximum ten-minute presentation with a live smartphone demonstration.
- A backup recording and demonstration of an error state.
- No new features from Lesson 10 onwards.
- No commits after the submission deadline.

**Important academic dependency:** the November 23 approval date has passed. Lesson 10 also defines a feature freeze. Confirm that the teacher accepts this project direction and its implementation at the current stage. The local assignment folder suggests January 25 at 09:00, but the definitive deadline, submission formats and any late-start arrangements must be confirmed on Digitap.

## Documentation deliverables

The first implementation stage will materialise the following files before application development begins.

```text
Forme/
├── AGENTS.md
├── PLAN.md
├── TECHNICAL_SPEC.md
├── README.md
├── docs/
│   ├── API_APPROVAL.md
│   ├── RESEARCH.md
│   ├── DESIGN.md
│   ├── ROADMAP.md
│   ├── SETUP.md
│   ├── TESTING.md
│   ├── moodboard/
│   │   ├── index.html
│   │   └── references.md
│   └── wireframes/
│       ├── index.html
│       └── user-flow.svg
├── supabase/
│   └── migrations/
└── .agents/
    └── skills/
```

The moodboard and wireframes will be self-contained HTML documents with responsive layouts, actual interface references, source credits, typography specimens, colour studies and annotated mobile compositions. Produce printable PDF exports for the teacher.

---

# 02. PLAN.md — Product direction

## The opportunity

Films have a relatively clear consumption event. You watch a film, form an opinion and record it.

Design has a different relationship with time. You might encounter a chair in a museum, recognise it in a photograph years later or gradually learn why its construction interests you. You can appreciate a book cover without reading the book. You might admire the typography of a poster while disliking its composition.

Forme should accommodate these different relationships.

The most meaningful unit of activity is an **encounter**.

An encounter records a moment when somebody paid attention to a design. The user can remember where they encountered it, what interested them and how their opinion changed over time.

This gives Forme three complementary purposes.

1. **Discovery** — finding objects and ideas outside familiar disciplines.
2. **Documentation** — remembering encounters, observations and opinions.
3. **Curation** — building a personal archive that reveals relationships between designs.

## Audience

### Primary audience

Design students, emerging designers, creative professionals and visually curious people aged approximately 18–35.

They already collect references through screenshots, Pinterest boards, saved Instagram posts, museum photographs and browser bookmarks.

They frequently lose the creator, date, original source or reason they saved something.

### Secondary audience

Design enthusiasts, collectors, educators and people interested in material culture who want an approachable way into design history.

## Usage contexts

- During a short train journey.
- While researching a school assignment.
- After encountering something at an exhibition.
- While looking for inspiration outside one's own discipline.
- Revisiting references during a creative project.
- Sharing a connection with a friend or classmate.

## Core task

> Discover an interesting design, understand who made it and save it to your personal archive within 15 seconds.

The user should be able to complete this task in three deliberate actions after authentication.

The secondary task is to revisit that object and record a personal observation.

## Positioning

Forme occupies the space between an independent design magazine, a cultural archive and a personal design diary.

It should feel intelligent without requiring specialist knowledge. It should encourage curiosity without turning appreciation into a competition.

## Name and identity

Keep **Forme**.

The name is short, appropriate for a mobile icon, connected to the existing repository and evocative of form, composition and materiality.

Use the lowercase wordmark `forme` throughout the visual identity.

The name is a creative decision. Trademark and App Store name availability have not been established for a commercial release.

---

# 03. Product research and differentiation

## Reference landscape

| Reference | What Forme should learn |
|---|---|
| [Letterboxd](https://apps.apple.com/us/app/letterboxd/id1054271011) | Personal history, ratings, reviews and collecting create a reason to return. |
| [Are.na](https://help.are.na/docs/getting-started/channels) | Connections between references can be as valuable as individual references. |
| [Cosmos](https://apps.apple.com/us/app/cosmos-search-discover/id1577975475) | Visual browsing should feel immediate, generous and pleasurable. |
| [Letterform Archive](https://letterformarchive.org/online-archive/) | Visual filtering can make specialist material approachable. |
| [Fonts In Use](https://fontsinuse.com/) | Seeing a design in context creates a richer understanding of its use. |
| [Design Reviewed](https://designreviewed.com/) | An independent editorial perspective creates cultural value around archival material. |
| [People's Graphic Design Archive](https://peoplesgdarchive.org/) | Design history extends beyond famous designers and canonical objects. |
| [Poster House](https://collection.posterhouse.org/) | Discipline-specific browsing benefits from clear creator, country and time-period filters. |
| [Rijksmuseum](https://www.rijksmuseum.nl/en/tours) | Curated routes and personal selections make large collections manageable. |
| [Design Museum Gent](https://designmuseumgent.be/en/programme/studio-digitaal) | Alternative relationships between objects enable discovery beyond keyword searches. |
| [Eye on Design](https://eyeondesign.aiga.org/about/) | Editorial voice and strong typography can connect visual culture with contemporary questions. |

## Differentiation

Forme will prioritise four opportunities.

- Collect references with their cultural and institutional context intact.
- Record why something interested you.
- Discover relationships across design disciplines.
- Understand how your taste changes through your own activity.

Popularity rankings, follower counts and endless feeds are deliberately excluded from the initial experience. They would make an empty community particularly visible and encourage imitation before the product has developed its own culture.

The social experience begins through sharing genuine personal curation.

---

# 04. Core functionality

## 4.1 Discover — The Issue

The opening screen functions as a small digital publication.

Each issue contains three curated pairs, six objects and one overarching theme.

The first issue will be titled **Attention**.

### Pair 01 — A signal

*What happens when one colour tells you where to look?*

| De Stijl, 1922 | Braun T 52 radio |
|---|---|
| ![De Stijl cover](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Stijl_vol_05_nr_08_front_cover.jpg/500px-Stijl_vol_05_nr_08_front_cover.jpg) | ![Braun radio](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Braun_T_52_radio.jpg/500px-Braun_T_52_radio.jpg) |

The red typographic elements on the cover and the coloured control on the receiver establish a visual hierarchy through a small departure from the surrounding composition.

Sources: [De Stijl cover, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stijl_vol_05_nr_08_front_cover.jpg) and [Braun T 52 photograph by Kaldari, CC0](https://commons.wikimedia.org/wiki/File:Braun_T_52_radio.jpg).

### Pair 02 — Repetition

*When does repeating something make it easier to understand?*

| Fruit Store, WPA poster | Textile, 1800–1830 |
|---|---|
| ![Fruit Store poster](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Fruit_store%2C_WPA_poster%2C_ca._1938.jpg/500px-Fruit_store%2C_WPA_poster%2C_ca._1938.jpg) | ![Cooper Hewitt textile](https://ids.si.edu/ids/deliveryService?id=CHSDM-CA4F08E409E02-000001&max=600) |

The poster organises fruit into recognisable groups. The textile builds continuity through repeated decorative elements.

Sources: [WPA poster](https://commons.wikimedia.org/wiki/File:Fruit_store,_WPA_poster,_ca._1938.jpg) and [Cooper Hewitt collection](https://collection.cooperhewitt.org/view/objects/asitem/id/127616).

### Pair 03 — The frame

*How does a border change what feels important?*

| Poster for the Lembrée Gallery, 1897 | Design for a Book Cover, c. 1887–1903 |
|---|---|
| ![Lembrée Gallery poster](https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg) | ![Book cover drawing](https://ids.si.edu/ids/deliveryService?id=CHSDM-1943-33-1-32MattFlynn&max=600) |

One composition uses the frame to organise lettering and imagery. The other turns the frame itself into the subject.

Sources: [Cleveland Museum of Art](https://www.clevelandart.org/art/1968.257) and [Cooper Hewitt](https://collection.cooperhewitt.org/view/objects/asitem/id/78215).

These six images were retrieved and visually inspected during research. The relationships and questions are original editorial interpretations. Preserve that distinction in the application.

### Issue behaviour

- Open directly into the first unfinished pair.
- Present both designs, their shared question and compact captions.
- Allow users to open either object independently.
- Offer an expandable editorial observation.
- Provide a visible next-pair control and optional swipe navigation.
- Persist completed pairs and the last position in Supabase.
- Allow completed issues to be revisited.
- Offer new discoveries based on the objects a user saved.

Prepare three launch issues containing a total of 18 independently verified objects.

| Issue | Theme | Pairing subjects |
|---|---|---|
| 01 | Attention | Colour, repetition, framing |
| 02 | Construction | Joining, folding, structure |
| 03 | Information | Grids, symbols, instructions |

Issues 02 and 03 require actual object selection and editorial review during catalogue preparation. Do not populate them with fictional records or publish empty issue cards.

## 4.2 Explore — The collection

A searchable index of design objects.

Supported disciplines:

- Graphic design
- Typography
- Posters
- Editorial design
- Furniture
- Industrial and product design
- Packaging
- Architecture
- Textiles
- Decorative and material design

Only surface categories that contain approved, accessible records.

Users can:

- Search by title, creator, institution, material and keyword.
- Browse disciplines.
- Filter by date range and collection.
- Switch between an image grid and a compact index.
- Open a creator and discover related objects.
- Discover connections across disciplines.
- Refresh results and see their last update.

Search should support partial names, accents and common English/Dutch discipline synonyms.

## 4.3 Object — The individual design

Every object detail page presents:

1. Full, uncropped primary image.
2. Title, creator and date.
3. Save and log controls.
4. Material, technique, type and dimensions when available.
5. Short source-backed contextual information.
6. Personal rating and previous encounters.
7. Related objects and editorial pairings.
8. Museum source, accession number, image rights and attribution.
9. Link to the original institutional record.

Unknown values remain unknown. Omit unused metadata rows.

Keep the detail page useful even if the museum provides little descriptive information.

## 4.4 Log — The design diary

The logging interaction is a bottom sheet accessible from any object.

| Field | Behaviour |
|---|---|
| Encounter date | Defaults to today, editable |
| Rating | Optional, half-star increments from 0.5 to 5 |
| Observation | Optional personal writing, maximum 2,000 characters |
| Encounter type | Online, in person, exhibition, publication, other |
| What stood out | Up to three selectable qualities |
| Favourite | Independent toggle |
| Collection | Optional existing or newly created collection |

Suggested qualities include colour, typography, proportion, structure, material, function, detail, rhythm, composition and originality.

Users can log the same design multiple times. Earlier encounters remain available.

The most recent rated encounter supplies the user's current rating. Unrated encounters do not erase earlier ratings.

A favourite does not require a rating or diary entry.

## 4.5 Archive — Your personal collection

A dedicated area containing four views.

**Saved**

All favourites, sortable by recently saved, title and date of creation.

**Diary**

Chronological encounters grouped by month, including ratings and observations.

**Collections**

User-created named collections with optional descriptions, manual ordering and editable membership.

**Taste**

A visual summary calculated from actual user behaviour.

- Most collected disciplines.
- Most frequently selected design qualities.
- Common materials and periods.
- Rating distribution.
- Recently revisited designers.
- Connections between saved objects.

Reveal taste statistics progressively after five logged encounters. Before then, explain how observations build the profile.

Never invent percentages, historical activity or recommendations.

## 4.6 Personal pairings

Users can select two objects from their archive, write a short connection and save the pair.

The resulting composition resembles an editorial spread.

Users can invoke the native share sheet to share a text description, object titles and original source URLs. Include the user's observation only after explicit selection.

This provides a meaningful social interaction without requiring public profiles, comment moderation or an established user population.

## 4.7 Recommendations

Implement explainable, deterministic recommendations using catalogue relationships.

Prioritise shared qualities, materials, makers and disciplines. Introduce a controlled amount of cross-disciplinary discovery.

Show reasons such as:

- “Also designed by …”
- “More objects in bent wood”
- “Another use of repetition”
- “From the same period”

Calculate recommendations from actual data, with transparent reasons.

No external AI service, paid recommendation infrastructure or fabricated popularity data is needed.

---

# 05. Complete user experience

## Navigation

Three persistent bottom tabs.

| Tab | Purpose |
|---|---|
| Discover | Editorial issues and pairings |
| Explore | Search and catalogue |
| Archive | Saved objects, diary, collections and taste |

The account and settings screen is accessed through the archive header.

Object details, creator pages, collection details and issue details use native stack navigation. Logging, filtering and collection selection use modal presentations.

## User flow

```text
Launch
  │
  ├─ Restore session
  │    ├─ Valid → Discover / previous tab
  │    └─ Invalid → Welcome
  │
  └─ Welcome
       ├─ Continue with Google
       ├─ Email login
       └─ Create account
               │
               ▼
            Discover
               │
      ┌────────┼───────────┐
      │        │           │
    Issue    Explore     Archive
      │        │           │
     Pair    Search      Saved
      │      Filters     Diary
      │      Results     Collections
      │        │         Taste
      └────┬───┘           │
           ▼               │
     Object detail ◄───────┘
           │
     ┌─────┼──────────┐
     │     │          │
    Save   Log     Related
     │     │          │
     │   Rate       Creator
     │   Review     Pairing
     │     │          │
     └─────┴──────────┘
           │
        Archive
           │
      Create pairing
           │
       Save / Share
```

## First experience

The welcome screen uses one rights-cleared design image and the Forme wordmark.

Short introduction:

> A place to discover design and remember what caught your eye.

Google is the primary entry action. Email login and account creation remain visible.

Avoid onboarding questionnaires. The first editorial pairing teaches the product through direct interaction.

## Interface states

| Screen | Empty or first-use state | Failure behaviour |
|---|---|---|
| Authentication | Welcome and clear entry options | Preserve entered email, explain failure, allow retry |
| Discover | First published issue | Retain previously retrieved content and indicate freshness |
| Explore | Curated disciplines and suggestions | Preserve search and filters |
| Search | Useful alternatives and clear filters | Retry failed source without discarding successful results |
| Object | Available catalogue metadata | Image placeholder, source link and retry |
| Saved | Invitation to save a design | Preserve last confirmed data |
| Diary | Explanation of encounters | Retain unsent writing in memory |
| Collection | Add an existing saved object | Explain unsuccessful changes |
| Taste | Five-entry progress explanation | Hide unavailable metrics |
| Settings | Current preference defaults | Revert unsuccessful changes with feedback |

All fetchable screens also require loading, refresh, success and offline states.

Network failures must never resemble successful saves.

---

# 06. DESIGN.md — Creative direction

## Concept

**A pocket-sized design publication with the precision of a collection index.**

The visual system should let radically different objects coexist. A delicate nineteenth-century textile, an industrial radio and a typographic manifesto should each feel intentional within the same interface.

The application should reward looking closely.

## Moodboard — Interface references

These are actual mobile interface screenshots retrieved from the applications' App Store listings during research.

| Letterboxd | Are.na | Cosmos | Rijksmuseum |
|---|---|---|---|
| ![Letterboxd screen](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/85/1b/35/851b35c0-43c8-c9b3-1d6f-f7e634d6b85d/Store_1c.png/220x410bb.jpg) | ![Are.na screen](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/16/90/af16903b-a4a2-6cdc-03ef-f8249c669bbd/Frame_866.png/220x410bb.jpg) | ![Cosmos screen](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/81/3e/52813e53-161d-2822-14d3-a44223fd8e4b/02.png/220x410bb.jpg) | ![Rijksmuseum screen](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/0a/48/450a4845-c350-be3e-93d3-2ebe730659b8/b6f6ec41-87c5-43e3-b13d-80bcaa3cee48_iPhone_EN_6.png/220x410bb.jpg) |
| Object hierarchy | Personal organisation | Image rhythm | Selection and curation |

Reference sources: [Letterboxd](https://apps.apple.com/us/app/letterboxd/id1054271011), [Are.na](https://apps.apple.com/us/app/are-na/id1299153149), [Cosmos](https://apps.apple.com/us/app/cosmos-search-discover/id1577975475), [Rijksmuseum](https://apps.apple.com/us/app/rijksmuseum/id621307961).

These screenshots are research references. They are excluded from shipped application assets.

## Graphic identity

The wordmark is a custom lowercase `forme`, built from Space Grotesk with optically adjusted spacing.

The symbol consists of two offset rectangular planes that create an `f` through negative space. It refers to both the pairing interaction and the relationship between figure and ground.

Use the symbol independently for the application icon, loading identity and splash screen.

## Colour system

| Token | Colour | Application |
|---|---|---|
| Paper | `#F7F5EE` | Main background |
| Ink | `#171714` | Primary text and controls |
| Secondary ink | `#575650` | Supporting information |
| Signal | `#FF502B` | Favourite marks, selected areas, identity |
| Signal text | `#B42A10` | Accessible accent text |
| Rule | `#D6D3CA` | Decorative dividers |
| White | `#FFFFFF` | Image presentation where appropriate |

Calculated contrast ratios:

- Ink on paper — 16.47:1.
- Secondary ink on paper — 6.75:1.
- Signal text on paper — 5.87:1.
- Ink on signal — 5.50:1.

The bright orange has insufficient contrast for normal text on paper. Use the darker signal colour for text.

Dark mode uses ink as the background, paper for primary typography and the bright signal colour for emphasis. Preserve original image colours.

## Typography

| Role | Typeface | Size / line height |
|---|---|---|
| Issue title | Source Serif 4 Regular | 44 / 46 |
| Editorial question | Source Serif 4 Italic | 30 / 35 |
| Screen title | Space Grotesk Medium | 32 / 36 |
| Object title | Space Grotesk Medium | 26 / 30 |
| Body | Space Grotesk Regular | 17 / 25 |
| Observation | Source Serif 4 Regular | 19 / 28 |
| Navigation | Space Grotesk Medium | 14 / 18 |
| Metadata | Space Grotesk Regular | 14 / 20 |
| Index numbers | Space Grotesk Medium | 13 / 16 |

Bundle font files locally through the verified Expo Google Fonts packages. Include their licence files.

Support system text scaling throughout. Use system fallback fonts for unsupported scripts.

## Layout

- Design reference viewport of 390 × 844 points.
- Four-column mobile grid.
- Twenty-point outer margins.
- Twelve-point gutters.
- Four-point spacing increments.
- Forty-eight-point interactive targets.
- Square image edges.
- Thin rules and deliberate whitespace.
- Generous, asymmetric editorial compositions.
- Stable image frames that preserve original aspect ratios.

Avoid decorative gradients, excessive shadows, generic floating cards, arbitrary pill-shaped containers and translucent controls placed over important artwork.

## Wireframes

### Discover

```text
┌──────────────────────────────┐
│ forme                   01/03│
│──────────────────────────────│
│ ISSUE 01                     │
│ Attention                    │
│                              │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ │     DE STIJL COVER       │ │
│ │                          │ │
│ └──────────────────────────┘ │
│ 01  De Stijl, 1922        ♡ │
│                              │
│         ┌──────────────────┐ │
│         │   BRAUN RADIO    │ │
│         └──────────────────┘ │
│          02  Braun T 52   ♡ │
│                              │
│ Where does your eye          │
│ go first?                    │
│                              │
│ Read the connection      →  │
│──────────────────────────────│
│ Discover   Explore   Archive │
└──────────────────────────────┘
```

### Explore

```text
┌──────────────────────────────┐
│ Explore                  ▦   │
│                              │
│ Search design, people…   ⌕  │
│──────────────────────────────│
│ All disciplines     Filter  │
│                              │
│ ┌────────────┐ ┌───────────┐ │
│ │            │ │           │ │
│ │   IMAGE    │ │   IMAGE   │ │
│ │            │ │           │ │
│ └────────────┘ └───────────┘ │
│ Title        ♡ Title       ♡ │
│ Maker · Year   Maker · Year  │
│                              │
│ ┌────────────┐ ┌───────────┐ │
│ │   IMAGE    │ │   IMAGE   │ │
│ └────────────┘ └───────────┘ │
│──────────────────────────────│
│ Discover   Explore   Archive │
└──────────────────────────────┘
```

### Object detail

```text
┌──────────────────────────────┐
│ ←                        ↗   │
│                              │
│                              │
│       ORIGINAL IMAGE         │
│                              │
│                              │
│                   View 1/3  │
│──────────────────────────────│
│ Poster for the               │
│ Lembrée Gallery              │
│ Theo van Rysselberghe        │
│ 1897                         │
│                              │
│ [ ♡ Save ]   [ + Log ]      │
│──────────────────────────────│
│ Material    Colour lithograph│
│ Collection  Cleveland        │
│                              │
│ Your encounters              │
│ Related designs              │
│ Source & image rights        │
└──────────────────────────────┘
```

### Log encounter

```text
┌──────────────────────────────┐
│ Cancel       Log       Save  │
│──────────────────────────────│
│ Poster for the Lembrée…      │
│ Today                    ▾   │
│                              │
│     ☆   ☆   ☆   ☆   ☆        │
│                              │
│ What caught your eye?        │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ │ Write an observation…    │ │
│ │                          │ │
│ └──────────────────────────┘ │
│                              │
│ Colour   Rhythm   Material   │
│ Structure   Type   Detail    │
│                              │
│ Encountered online       ▾   │
│ Add to collection         +  │
└──────────────────────────────┘
```

### Archive

```text
┌──────────────────────────────┐
│ Archive                  ⚙   │
│                              │
│ Saved  Diary  Lists  Taste   │
│ ━━━━━                        │
│                              │
│ Recently saved           ↕   │
│                              │
│ ┌────────────┐ ┌───────────┐ │
│ │            │ │           │ │
│ │   IMAGE    │ │   IMAGE   │ │
│ │            │ │           │ │
│ └────────────┘ └───────────┘ │
│                              │
│ [ Create a pairing ]         │
│                              │
│──────────────────────────────│
│ Discover   Explore   Archive │
└──────────────────────────────┘
```

## Interaction and accessibility

- Use short 140–240 ms transitions.
- Provide immediate pressed states.
- Add a subtle haptic after successful saves and ratings.
- Preserve native back gestures.
- Support pinch-to-zoom on detail images with accessible alternatives.
- Respect reduced-motion preferences.
- Announce successful and failed actions to screen readers.
- Make rating controls operable without dragging.
- Never communicate state through colour alone.
- Preserve tab position and scroll location.
- Test long titles, missing metadata and large system text.

---

# 07. API research and selection

## Verified findings

The API investigation included real requests from the development environment, inspection of returned JSON and image downloads.

The following results are snapshots from this planning session. Availability and counts can change.

| Source | Observed result | Decision |
|---|---|---|
| Cleveland Museum of Art | Working JSON API, CC0 filters and image delivery | Primary live API |
| Smithsonian / Cooper Hewitt | Public compressed-independent NDJSON files and accessible CC0 images | Primary design dataset |
| Wikimedia Commons | Working search, metadata and thumbnails | Curated supplementary source |
| Design Museum Gent | Working v2 JSON-LD API and IIIF manifests | Regional expansion with rights verification |
| Metropolitan Museum | New v1.1 search works, older tested search returned 410 | Secondary research fallback |
| V&A | Working API, extensive design collection | Deferred due to usage restrictions |
| Rijksmuseum | Working JSON-LD discovery API | Future integration |
| Art Institute of Chicago | Tested requests returned 403 | Exclude until environment issue is resolved |
| Minneapolis Institute of Art | Search worked, tested image host failed TLS | Exclude from initial release |
| Cooper Hewitt legacy API | Tested REST endpoint returned 404 | Use Smithsonian distribution |
| MoMA | Git LFS pointer returned for raw CSV, images excluded from dataset licence | Metadata research |
| Europeana | Tested search returned 401 | Defer |
| Library of Congress | Tested endpoints returned 403 | Defer |
| Finna | Tested search returned 403 | Defer |
| Collectie Gent | Tested endpoint returned 503 | Defer |
| Smithsonian live search | Unauthenticated request returned 403 | Use public dataset |
| DigitaltMuseum | Tested endpoint returned HTML | Defer |
| MK&G Hamburg | Tested guessed API hostname failed DNS | No verified integration |

An unsuccessful request represents the tested endpoint and environment. It does not establish that the institution's entire infrastructure is unavailable.

Additional research identified Letterform Archive, Design Reviewed, Poster House, Fonts In Use and the People's Graphic Design Archive as valuable references for editorial selection. No unrestricted production data integration has been confirmed for these sources. Do not scrape them.

## 7.1 Cleveland Museum of Art

**Role:** live museum search, object details, discovery and artwork images.

[Official API documentation](https://openaccess-api.clevelandart.org/) · [Open access terms](https://www.clevelandart.org/open-access)

No API key is required. The API supports field selection, keyword search, pagination, classifications and CC0 image filtering.

### Tested endpoints

[Search for posters](https://openaccess-api.clevelandart.org/api/artworks/?cc0&has_image=1&limit=5&fields=id,title,creation_date,share_license_status,images&q=poster)

[Retrieve artwork 143846](https://openaccess-api.clevelandart.org/api/artworks/143846)

[Search furniture and woodwork](https://openaccess-api.clevelandart.org/api/artworks/?cc0&has_image=1&type=Furniture%20and%20woodwork&limit=1)

### Actual response excerpt

```json
{
  "data": {
    "id": 143846,
    "title": "Poster for the Lembrée Gallery",
    "creation_date": "1897",
    "creation_date_earliest": 1897,
    "creation_date_latest": 1897,
    "share_license_status": "CC0",
    "technique": "color lithograph",
    "accession_number": "1968.257",
    "images": {
      "web": {
        "url": "https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg",
        "width": "669",
        "height": "900"
      }
    }
  }
}
```

The poster returned HTTP 200 and a usable image.

Additional findings:

- The tested poster query returned 19 results.
- The furniture classification returned 474 results.
- A nonexistent search returned an empty data array.
- A nonexistent artwork returned HTTP 404.
- One actual furniture record had an empty creators array.
- One tested chair image timed out despite valid image metadata.
- Dimensions can arrive as strings and should be parsed safely.
- General search can return off-topic records, requiring discipline filtering.

The documented maximum response size is 1,000 records. A numerical request-rate limit was not confirmed. Apply conservative client throttling and respect HTTP 429 responses.

## 7.2 Smithsonian Open Access — Cooper Hewitt

**Role:** design-specific collection data across textiles, decorative arts, products, graphic communication and historical objects.

[Official metadata repository](https://github.com/Smithsonian/OpenAccess) · [Open access FAQ](https://www.si.edu/openaccess/faq)

The Smithsonian provides public collection metadata through AWS.

### Tested endpoints

[Cooper Hewitt dataset index](https://smithsonian-open-access.s3-us-west-2.amazonaws.com/metadata/edan/chndm/index.txt)

[First metadata partition](https://smithsonian-open-access.s3-us-west-2.amazonaws.com/metadata/edan/chndm/00.txt)

[Example image](https://ids.si.edu/ids/deliveryService?id=CHSDM-1943-33-1-32MattFlynn&max=600)

The index returned 256 partition URLs.

Six sampled partitions contained 1,430 records, of which 1,349 contained at least one image marked CC0 in the sampled media metadata. This is a sample, not a guarantee of collection-wide coverage.

### Relevant response structure

```json
{
  "record_ID": "chndm_1943-33-1-32",
  "metadata_usage": {
    "access": "CC0"
  },
  "title": {
    "content": "Design for a Book Cover"
  },
  "online_media": {
    "media": [
      {
        "type": "Images",
        "idsId": "CHSDM-1943-33-1-32MattFlynn",
        "usage": {
          "access": "CC0"
        }
      }
    ]
  }
}
```

These fields occur within `content.descriptiveNonRepeating`. Dates, creators, classifications, descriptions and materials are found across `content.freetext` and `content.indexedStructured`.

Use a local Node.js import script to stream the partitions. Do not download the full collection onto users' phones.

## 7.3 Wikimedia Commons

**Role:** carefully selected graphic design, typography, twentieth-century product design, posters and editorial material.

[Imageinfo API](https://www.mediawiki.org/wiki/API:Imageinfo/en) · [Reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/licenses/en) · [Rate limits](https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits)

[Tested metadata request](https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=960&pageids=37846437%7C16260330%7C11163784)

Verified examples:

| Page ID | Record | Image rights returned |
|---|---|---|
| `37846437` | De Stijl cover | Public domain |
| `16260330` | Braun T 52 photograph | CC0 |
| `11163784` | Fruit Store WPA poster | Public domain |
| `3077257` | Olivetti Valentine photograph | CC BY-SA 3.0 |

The initial import will accept reviewed CC0 and public-domain assets. Other licence families remain excluded until their particular attribution and reuse conditions are supported.

Use a descriptive user agent, batch metadata requests and limit the importer to 30 requests per minute. Wikimedia documents different limits according to client identification, including 200 requests per minute for compliant unauthenticated bot requests.

Important findings:

- Photograph creation dates can differ substantially from design dates.
- HTML occurs inside metadata fields.
- Search results can include unrelated architectural photographs and portraits.
- File metadata can contain conflicting descriptions.
- A photograph's licence does not automatically resolve all rights associated with the depicted design.

Commons requires editorial verification before records enter the catalogue.

## 7.4 Design Museum Gent

**Role:** regional design research and a controlled extension of the catalogue.

[Official documentation](https://api.designmuseumgent.be/) · [Object search](https://api.designmuseumgent.be/v2/objects.html) · [Object structure](https://api.designmuseumgent.be/v2/object.html)

Tested endpoints:

- [Collection search](https://data.designmuseumgent.be/v2/id/objects?hasImages=true&fullRecord=true&itemsPerPage=10&q=chair)
- [Individual record](https://data.designmuseumgent.be/v2/id/object/1987-1105)
- [Visual similarity](https://data.designmuseumgent.be/v2/id/object/1987-1105/similar)
- [IIIF rights manifest](https://beeldbank.stad.gent/iiif/dmg:0003_3-3)

The v2 API returned 10,456 published records in the tested collection response.

The chair query returned 866 records and the radio query returned 37.

The API distinguishes intellectual creation from physical production through separate CRM events. Preserve this distinction in the adapter.

The tested historic chair manifest declared CC0. The [Beomaster 1200 manifest](https://beeldbank.stad.gent/iiif/dmg:2005-0143) declared in-copyright status.

An equivalent image field was present in both records. Image availability therefore cannot serve as the rights check.

The linked usage-policy pages returned inconsistent documentation during testing. Verify the current bulk-use conditions before enabling automated ingestion. Until then, Gent remains a reviewed supplementary source.

## 7.5 Reasons for excluding other sources

The [V&A's API terms](https://www.vam.ac.uk/info/va-websites-terms-conditions/) include non-commercial conditions, a four-week storage limit and guidelines of 3,000 requests per day at one request per second.

The [MoMA collection dataset](https://github.com/MuseumofModernArt/collection) excludes image rights.

The [Art Institute of Chicago](https://api.artic.edu/docs/) documents 60 anonymous requests per minute, but actual access failed from the current environment.

The [Metropolitan Museum](https://metmuseum.github.io/) has introduced paginated v1.1 search. Several returned object records lacked usable public-domain images despite the tested search filters.

The [Rijksmuseum](https://data.rijksmuseum.nl/docs/search/) provides a promising keyless search interface, although its linked-data resolution adds complexity to the initial mobile catalogue.

---

# 08. TECHNICAL_SPEC.md — Architecture

## Architecture decision

Use a **hybrid catalogue** with a curated Supabase index, live public API requests and direct institutional image delivery.

```text
                    React Native / Expo
                            │
              ┌─────────────┴─────────────┐
              │                           │
       Supabase client             Public API client
              │                           │
       ┌──────┴──────┐             Cleveland API
       │             │                    │
      Auth        Postgres          Live results
                     │
           ┌─────────┴──────────┐
           │                    │
    Curated catalogue     Private user data
           ▲
           │
    Node import scripts
           │
    Smithsonian / Commons /
    Cleveland / approved Gent
```

This design gives the app reliable cross-source searching, editorial control and stable identifiers. Live API requests satisfy the assignment's live-data requirement and keep the experience connected to institutional resources.

The mobile client never downloads an entire external dataset.

## Technical stack

The following baseline was checked against the current npm metadata and Expo SDK dependency manifest.

| Technology | Selection |
|---|---|
| Expo | SDK 58, tested registry version `58.1.2` |
| React Native | `0.88.2` |
| React | `19.3.0` |
| Expo Router | `~58.0.35` |
| Language | TypeScript, strict mode |
| Supabase | `@supabase/supabase-js` 2.120.x |
| Server state | TanStack Query 5 |
| Styling | React Native StyleSheet and design tokens |
| Images | `expo-image` |
| Motion | Reanimated 4 and Gesture Handler |
| Authentication | Supabase Auth, AuthSession and WebBrowser |
| Session security | SecureStore and Expo Crypto |
| Public catalogue cache | Expo SQLite |
| Testing | Jest Expo, React Native Testing Library, Maestro |
| Builds | Expo Go first, optional EAS development and preview builds |
| Package manager | npm with committed lockfile |

The current environment has Node.js 24.13.0, compatible with the inspected package requirements.

[Expo SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/) documents Android 7+, iOS 16.4+ and React Native 0.88 support.

Use Expo's installation tooling for native package compatibility. Run Expo Doctor after dependency installation.

Version compatibility has been checked at documentation and package-manifest level. Actual builds remain untested.

## Application structure

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (auth)/
│   ├── (tabs)/
│   ├── object/[id].tsx
│   ├── creator/[id].tsx
│   ├── issue/[id].tsx
│   ├── collection/[id].tsx
│   ├── pairing/[id].tsx
│   ├── log/
│   └── settings/
├── components/
│   ├── ui/
│   ├── catalogue/
│   └── editorial/
├── features/
│   ├── auth/
│   ├── discover/
│   ├── explore/
│   ├── archive/
│   └── encounters/
├── data/
│   ├── adapters/
│   ├── repositories/
│   └── queries/
├── lib/
├── theme/
├── types/
└── utils/
```

Use thin route components, feature-specific hooks and source-independent repositories.

Network requests and database access must remain outside presentational components.

## Main reusable components

- `ObjectImage`
- `ObjectTile`
- `ObjectIndexRow`
- `ObjectCaption`
- `PairSpread`
- `IssueProgress`
- `FavouriteButton`
- `RatingInput`
- `EncounterEditor`
- `CollectionPicker`
- `CreditLine`
- `FilterSheet`
- `EmptyState`
- `ErrorState`
- `OfflineNotice`
- `LoadingSkeleton`

Each component must support relevant accessibility, missing-data and loading behaviour.

---

# 09. Cultural data model

## Design identity

A single design can correspond to several institutional records.

Forme will use three distinct levels.

| Level | Meaning |
|---|---|
| Design | The intellectual or creative object users recognise |
| Source record | A specific institutional description of a specimen, edition or variant |
| Media | An individual photograph or digital reproduction with its own rights |

Example:

```text
Design
└── Chair model
    ├── Museum A record
    │   ├── First production example
    │   └── Museum photograph
    └── Museum B record
        ├── Later production example
        └── Different photograph
```

A design receives a stable internal UUID.

Source records retain the original institutional identifier, URL, date, title, contributor roles and accession number.

Default to one design per source record. Merge only following explicit reconciliation.

## Duplicate handling

Automatic matching produces candidates rather than permanent merges.

Compare:

- Creator authority identifiers.
- Normalised creator and manufacturer names.
- Model numbers.
- Titles.
- Production and design date overlap.
- Materials.
- Institutional cross-references.

Never merge based on title alone.

A verified edition of the same model can share a design identity. Substantial variants remain separate and gain a related-design connection.

Store merge aliases so existing favourites and diary entries remain resolvable.

## Normalised TypeScript contract

```ts
type Source =
  | 'cleveland'
  | 'cooper_hewitt'
  | 'commons'
  | 'design_museum_gent';

interface Design {
  id: string;
  title: string;
  originalTitle: string | null;
  discipline: string;
  dateLabel: string | null;
  yearFrom: number | null;
  yearTo: number | null;
  creators: Contributor[];
  materials: string[];
  qualities: string[];
  sources: SourceRecord[];
  media: DesignMedia[];
}

interface Contributor {
  id: string;
  name: string;
  role: string;
}

interface SourceRecord {
  source: Source;
  externalId: string;
  sourceUrl: string;
  accessionNumber: string | null;
  retrievedAt: string;
}

interface DesignMedia {
  id: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  width: number | null;
  height: number | null;
  credit: string;
  rights: string;
  rightsUrl: string;
  sourceUrl: string;
  altText: string;
}
```

Adapters validate incoming data using runtime schemas. Keep unknown fields optional and reject malformed media.

## Catalogue preparation

Initial target:

- At least 300 verified, image-bearing records.
- At least 50 graphic design, poster, typographic or editorial records.
- At least 50 furniture or product design records.
- Three complete editorial issues.
- Twenty verified cross-disciplinary connections.
- Representation across multiple periods and geographical regions.

Treat these as acceptance targets. Report actual achieved coverage and any gaps.

Avoid importing thousands of low-relevance records simply to inflate catalogue size.

---

# 10. Supabase database

## Public catalogue tables

| Table | Responsibility |
|---|---|
| `designs` | Canonical design identity and display metadata |
| `source_records` | Institutional identifiers and provenance |
| `design_media` | Images, credits, rights and dimensions |
| `creators` | Designers, studios, organisations and manufacturers |
| `design_creators` | Contributors and their roles |
| `design_relations` | Related designs, variants and curated connections |
| `issues` | Published editorial issues |
| `issue_pairs` | Ordered pairs, questions and original commentary |
| `design_aliases` | Redirects following verified reconciliation |

Use UUID primary keys and timestamp columns.

Enforce a unique constraint on `(source, external_id)`.

All catalogue tables have RLS enabled. Reading is restricted to published records. Mobile users cannot insert, update or delete catalogue data.

Unpublished metadata and ingestion diagnostics remain in a private schema.

## Private user tables

| Table | Important fields |
|---|---|
| `user_settings` | `user_id`, theme, grid preference, last tab, haptics |
| `favourites` | `user_id`, `design_id`, creation time |
| `encounters` | User, design, date, rating, observation, qualities, encounter type |
| `collections` | Owner, title, description, timestamps |
| `collection_items` | Owner, collection, design, position |
| `issue_progress` | User, issue, current position, completion |
| `user_pairings` | User, two design IDs, connection text |

Use authenticated user UUIDs referencing `auth.users`.

Favourites have a unique user/design combination. Ratings are stored as integers from 1–10 to represent half stars. Encounter dates cannot be in the future.

Deleting an encounter leaves favourites intact. Deleting a collection removes only its membership records.

## Row Level Security

For every private table:

- Enable RLS.
- Revoke unnecessary anonymous and public privileges.
- Grant only required operations to authenticated users.
- Restrict reading, updating and deleting to the row owner.
- Enforce ownership during inserts and updates.
- Prevent users from assigning data to another account.
- Validate parent ownership for collection membership.
- Apply foreign keys and database constraints independently of the UI.

The core ownership expression is:

```sql
(select auth.uid()) = user_id
```

`collection_items` uses a composite foreign key to an owner-qualified collection identifier to protect cross-account relationships.

Use explicit database grants alongside policies. Supabase has changed default public-schema exposure behaviour, making migrations responsible for required access.

[Supabase RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security) · [Database grants changes](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically)

No private data is publicly readable.

## User-generated content and privacy

All diary entries, ratings, favourites, settings, collections and pairings are private by default.

No public profile directory, public review feed, direct messaging or follow system is included in the initial version.

Native sharing requires an explicit user action.

Provide settings for sign-out and deletion of saved activity. Account deletion must use a verified server-side authenticated operation if implemented. Never expose administrative credentials to perform it from the phone.

## Supabase functions

Use narrowly scoped database functions for:

- Ranked catalogue searching and filtering.
- Retrieving related designs.
- Transactional encounter and collection updates.
- Aggregating personal taste statistics.

Use invoker permissions wherever possible.

Use a server-side Edge Function only for importing an uncatalogued live Cleveland record after validating its identity, relevance and rights. The function accepts a Cleveland object ID and retrieves authoritative data itself. The client cannot submit arbitrary catalogue metadata.

---

# 11. Data retrieval, search and performance

## Search

Use PostgreSQL full-text search with indexed searchable fields and accent-insensitive matching.

Maintain a searchable representation of:

- Title and alternate titles.
- Creator names.
- Discipline.
- Materials.
- Keywords.
- Source institution.
- Relevant date labels.

Rank exact title and creator matches above broader keyword matches.

Use:

- 300 ms search debounce.
- Minimum two characters for remote text search.
- Twenty-four records per page.
- Stable cursor pagination.
- Cancellation of superseded searches.
- Preserved search text and filters after navigating back.

Display a dedicated live Cleveland results section when relevant. Clearly identify records retrieved directly from the live museum API.

## Image delivery

Use [Expo Image](https://docs.expo.dev/versions/latest/sdk/image/) with institutional image URLs.

- Request thumbnail-sized images for grids.
- Load larger images when opening an object.
- Preserve artwork aspect ratios.
- Prefetch only the next editorial pair.
- Use memory and disk caching for permitted public images.
- Include image identity in recycled list elements.
- Validate media URLs against approved HTTPS hosts.
- Avoid full-resolution museum downloads during browsing.

If an image fails, show a restrained placeholder with its title and a retry action.

## Caching

| Content | Behaviour |
|---|---|
| Public search results | Five-minute query freshness |
| Object metadata | Twenty-four-hour freshness |
| Editorial issues | Stored public cache with refresh |
| Images | Expo Image cache for permitted assets |
| User settings | Supabase source of truth |
| Favourites and diary | Supabase source of truth |
| Authentication | Encrypted local session persistence |

The database is authoritative for user-created and user-saved information.

Local caching supports reading and authentication. It must not replace required Supabase persistence.

## Offline behaviour

- Allow previously retrieved public content to remain readable.
- Show a clear offline indicator.
- Show the last successful refresh time.
- Retain currently loaded private content in the authenticated session.
- Disable new cloud-dependent operations when offline.
- Preserve an unsent observation in memory until retry or cancellation.
- Restore fresh data when connectivity returns.
- Clear account-specific state on logout.

Do not introduce a complex offline write queue for the assignment.

## Failure handling

- Eight-second network timeout.
- One automatic retry for transient server errors.
- Respect `Retry-After` on rate limiting.
- No automatic retries for invalid credentials or missing records.
- Retry individual failed sources independently.
- Provide visible feedback for optimistic UI rollback.
- Preserve draft input during failures.

---

# 12. Authentication and manual setup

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

---

# 13. API_APPROVAL.md — Teacher presentation

## Forme — A personal design archive

Forme is a React Native application that helps people discover design across different disciplines and build a personal collection of objects they appreciate.

The target audience consists primarily of design students and creative professionals who currently save references across several disconnected applications.

The application presents curated pairs of design objects, allows users to search real museum collections and enables them to save designs, rate them and write personal observations.

### Primary API

**Cleveland Museum of Art Open Access API**

[Official documentation](https://openaccess-api.clevelandart.org/)

[Working example request](https://openaccess-api.clevelandart.org/api/artworks/143846)

The example returns a Belgian gallery poster made by Theo van Rysselberghe in 1897.

The application uses:

- `id` for identification.
- `title` for display.
- `creators` for attribution.
- `creation_date` for chronology.
- `technique` for material information.
- `images.web.url` for image presentation.
- `share_license_status` for rights validation.

The API is accessible through HTTPS without an API key.

### Additional data sources

The [Smithsonian Open Access dataset](https://github.com/Smithsonian/OpenAccess) supplies design-specific records from Cooper Hewitt.

The [Wikimedia Commons API](https://www.mediawiki.org/wiki/API:Imageinfo/en) provides selected historical graphic-design and product-design imagery with individually verified rights.

### Personal data

Supabase stores authenticated user settings, favourites, issue progress, ratings, diary entries and collections.

Google and email login are supported. Row Level Security keeps user information private.

### Main technical challenge

Different museums describe similar objects in different ways. Forme normalises the information while preserving the original institutional descriptions, identifiers and image credits.

### Approval status

Pending teacher confirmation.

Bring this document, a working endpoint, the moodboard, `PLAN.md`, an Expo starter and a charged smartphone to the approval discussion.

---

# 14. AGENTS.md — Autonomous development rules

The repository instructions will establish the following mandatory working agreement.

## Before every task

1. Read `PLAN.md` in full.
2. Read the relevant sections of `TECHNICAL_SPEC.md` and `docs/DESIGN.md`.
3. Inspect the current Git status and existing implementation.
4. Review relevant installed Supabase skills.
5. Confirm current technical documentation for version-sensitive changes.
6. Identify the acceptance criteria for the task.

## Development conventions

- Use strict TypeScript.
- Use functional React Native components and hooks.
- Use Expo Router for navigation.
- Keep route files small.
- Centralise typography, colour, spacing and motion tokens.
- Separate UI, business logic and data access.
- Preserve source attribution and licence information.
- Use stable identifiers for lists and database references.
- Use real approved catalogue data.
- Keep mocks inside automated tests.
- Remove Expo starter assets and unused example routes.
- Avoid unnecessary dependencies.

## Security

- Store local environment values in ignored environment files.
- Never commit credentials.
- Never expose Supabase service-role credentials.
- Never expose OAuth client secrets.
- Enable RLS on every application table.
- Test policies with at least two independent identities.
- Keep all database changes in versioned migrations.
- Avoid destructive changes to existing Supabase data.
- Validate third-party responses before rendering.
- Avoid logging tokens, email addresses and personal observations.

## Quality requirements

Every feature must include:

- Loading, empty, success and error behaviour.
- Accessible interaction labels and touch targets.
- Appropriate offline behaviour.
- iOS and Android consideration.
- Relevant automated tests.
- Clear physical-phone testing instructions.
- Updated documentation when behaviour changes.

Do not introduce placeholder buttons, fictional activity, fabricated reviews or unverified production claims.

## Git workflow

Create a meaningful commit after every independently working feature or component.

Examples:

```text
docs: define Forme product direction and API approval
feat: establish Expo Router navigation and visual tokens
feat: load live Cleveland Museum design records
feat: add Google login through the Supabase browser flow
feat: persist account favourites with RLS
feat: introduce editorial design pairings
feat: record personal design encounters
fix: preserve observations after network failures
test: verify cross-account collection isolation
```

Before committing, inspect the diff and run relevant checks.

Do not commit credentials, dependency directories, generated native build artefacts or unrelated changes.

Push verified milestones to the existing GitHub repository during authorised implementation. Never rewrite shared history or backdate commits.

## Completion reporting

For each completed stage, report:

- What was implemented.
- What changed in Supabase.
- What automated checks passed.
- How to test the feature on a phone.
- What still requires human verification.
- The associated commit.

---

# 15. ROADMAP.md — Implementation sequence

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

---

# 16. TESTING.md — Verification strategy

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

---

# 17. Builds and manual dependencies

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
| Google Cloud | Setup reported complete. Verify login in Forme |
| Google testers | Register the teacher when using Testing mode |
| Expo | Authenticate the build account if necessary |
| Apple | Provide membership and device registration if required |
| Smartphone | Install, authenticate and physically test the app |
| Classmates | Provide genuine design review feedback |
| Presentation | Perform the live demonstration and personal reflection |

Project-scoped Supabase MCP was verified during implementation. Google account consent and physical-device interaction remain separate checks.

---

# 18. Presentation and submission

## Lesson 10 presentation

Maximum duration: **10 minutes**.

Plan an approximately nine-minute presentation, leaving time for transitions and questions.

| Time | Content |
|---|---|
| 00:00–00:45 | Introduce Forme and its audience |
| 00:45–01:30 | Explain the scattered-reference problem |
| 01:30–04:30 | Live smartphone demonstration |
| 04:30–05:45 | Moodboard, visual identity and design decisions |
| 05:45–07:15 | Public APIs, normalisation and application architecture |
| 07:15–08:15 | Supabase, authentication and private data |
| 08:15–09:00 | Technical challenge, lessons learned and future direction |

The final reflection and technical challenge must describe actual implementation experiences.

## Live demonstration

1. Open the installed application from a fresh launch.
2. Show the first editorial pairing.
3. Open the De Stijl cover.
4. Save the design.
5. Search for a poster using the live museum integration.
6. Open an institutional record and show its attribution.
7. Log an observation and rating.
8. Open the personal archive.
9. Demonstrate a saved collection or pairing.
10. Show the network failure state.
11. Restore connectivity and refresh.

Mirror the smartphone or present it directly so that the teacher can see every interaction.

Record a complete backup demonstration before the examination.

## Submission checklist

- [x] New GitHub repository exists.
- [x] Repository is currently public.
- [ ] Teacher API approval confirmed.
- [x] Complete planning documentation committed.
- [x] Actual moodboard and wireframes exported.
- [x] Meaningful implementation commits pushed.
- [ ] Add `wimva` if repository visibility changes to private.
- [ ] Google tester registered when required.
- [x] Supabase settings, favourites, progress, diary and collections verified through independent clients. Native cross-device rehearsal remains open.
- [x] Cross-account RLS tests passed.
- [x] README contains installation and API instructions.
- [ ] Application tested on a physical smartphone.
- [x] Full codebase ZIP produced without `node_modules`, secrets or build artefacts.
- [x] ZIP extracted and installation verified.
- [ ] Presentation uploaded.
- [ ] Demo video uploaded.
- [ ] GitHub link submitted through Digitap.
- [ ] Exact deadline and upload restrictions verified.
- [ ] Final commit completed before the deadline.

---

# 19. Definition of done

Forme is complete when a real person can:

- Sign in with Google or email.
- Discover a meaningful relationship between two real designs.
- Explore independently sourced cultural objects.
- Search by designer, discipline or material.
- Understand where an object comes from.
- Save it to a private archive.
- Rate it and write a personal observation.
- Organise it into a collection.
- Create and share a personal pairing.
- Revisit their history and understand emerging preferences.
- Resume their progress on another device.
- Encounter a network failure without losing confirmed work.

The application must demonstrate this experience through functioning native screens, legitimate cultural data, enforceable privacy controls and a coherent graphic identity.

The strongest measure of Forme's success is whether somebody opens it to look at one object and leaves having noticed something about design they had never considered before.

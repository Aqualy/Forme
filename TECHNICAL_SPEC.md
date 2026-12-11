# TECHNICAL_SPEC.md — Architecture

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

# Cultural data model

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

# Supabase database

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

# Data retrieval, search and performance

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

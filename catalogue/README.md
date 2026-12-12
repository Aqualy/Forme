# Catalogue release

The [coverage and duplicate report](coverage.md) describes the reviewed snapshot in `launch.ndjson`. Read it as newline-delimited JSON, one record per design. The phone never imports this file. It reads a page or a small set of IDs from Supabase.

## Provenance and review

- Cleveland Open Access. Require CC0, a design-relevant classification and a web JPEG or PNG from the museum CDN. The web derivative is the smallest exposed by this API. Never fetch the print or full variant in the client. A true thumbnail is available from the other two sources.
- [Cooper Hewitt](https://smithsonian-open-access.s3-us-west-2.amazonaws.com/metadata/edan/chndm/index.txt). Stream selected partitions 00–0f on the development machine. Selection pins the accession, discipline index in the shared adapter and precise media ID. Accept only CC0 metadata and media without a conflicting object restriction.
- [Commons](../src/data/adapters/cultural.ts). One identified batch, with at least 2.1 seconds between Wikimedia requests. Require the exact reviewed page, file, author and licence. Kaldari’s radio photograph is CC0. The portable receiver dates from 1961 and the photo from 2011. The rights line covers the photograph. No separate commercial clearance of the depicted product or marks is asserted. The scan of De Stijl shows an 8 but the page description mentions 4. We omit the issue number. The WPA object has an approximate date and a separate source interval.
- Gent has a research-only manifest check. No Gent records were ingested. The other institutions in the research report are excluded.
- Review used contact sheets, individual issue images, institutional fields and download checks. Unavailable media, repeated views, detached components and weak matches were omitted. The reviewed selection contains 335 candidate rows before final validation. Three Cleveland rows were excluded at runtime, and three Commons objects added. Date labels remain verbatim. Year ranges are for filtering. Editorial questions, relationships and qualities in [editorial.ts](editorial.ts) are Forme interpretations.
- A UUIDv8 is derived from the source and record ID. Separate specimen and edition records keep separate identities. Inspect the candidate report before any reconciliation. Aliases require a reviewed database change.

## Replay

1. Run `npm run catalogue` to validate the pinned release and emit ordered, idempotent SQL batches in `.work/seed`. Run `npm run test:db -- --catalogue` for two local replays, policies and search checks.
2. On a new Supabase instance apply the versioned migrations first. Apply the numbered batches in order as database owner, then `issues.sql`. No privileged key goes in the app. Existing IDs are preserved. Changes to previously published content require a reviewed migration.
3. Deploy the [ID-only Edge Function](../supabase/functions/import-cleveland/index.ts) with its deno.json and the shared Cleveland adapter, preserving repository-relative paths. Keep JWT checks enabled. The function checks the signed-in user and fetches the record independently.
4. For a new source review use `npm run catalogue -- --refresh`. This contacts the institutions, probes all image URLs and writes a candidate snapshot to `.work/launch.ndjson`. Review changes to sources, rights, duplicates and pair membership before replacing the pinned release or applying candidate batches. To probe the existing snapshot only, run `npm run catalogue -- --probe`. The process stops on the first invalid download.

# AGENTS.md — Autonomous development rules

These instructions establish the following mandatory working agreement.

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

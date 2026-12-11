# API_APPROVAL.md — Teacher presentation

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

The project enables both Google and email. End-to-end consent still needs a phone test. Row Level Security keeps user information private.

### Main technical challenge

Different museums describe similar objects in different ways. Forme normalises the information while preserving the original institutional descriptions, identifiers and image credits.

### Approval status

Pending teacher confirmation.

Bring this document, a working endpoint, the moodboard, `PLAN.md`, an Expo starter and a charged smartphone to the approval discussion.

## Decisions requested

Can Forme use Option 2 with Cleveland live search and an indexed public-domain collection? Can work proceed under a late-start exception to the November 23 review and Lesson 10 freeze? Please confirm the final date, upload formats and size limits. No exception is assumed.

[Visual direction](moodboard/index.html) · [Task flows](wireframes/index.html) · [Implementation plan](../PLAN.md)

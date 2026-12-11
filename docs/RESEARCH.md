# PLAN.md — Product direction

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

# Product research and differentiation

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

# API research and selection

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

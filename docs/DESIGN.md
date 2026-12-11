# DESIGN.md — Creative direction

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

See the [printable moodboard](moodboard/moodboard.pdf) and [interaction studies](wireframes/wireframes.pdf).

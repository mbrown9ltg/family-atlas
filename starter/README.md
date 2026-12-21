# Family atlas starter kit

A globe that shows where a family's ancestors were born and how each line moved, year by year, down to the people alive today. You supply your family tree and Claude does the building.

Live example with a made-up family: https://mbrown9ltg.github.io/family-atlas/starter/

## What you need

- A Claude account.
- A family tree on FamilySearch (free). The more birthplaces and dates it has, the better the atlas.
- An hour or two, mostly spent answering Claude's questions and checking its work.

## How to use it

1. Download `family-atlas-starter.zip` from this folder.
2. Start a new chat with Claude and attach the zip.
3. Paste the prompt from `PROMPT.md` and fill in the four blanks at the top.

Claude will ask you to sign in to FamilySearch in a browser it can see. Type your password yourself. Claude should never ask for it or enter it.

If Claude cannot reach FamilySearch from your chat, export a GEDCOM file from your tree and attach that. You get the same atlas without the record counts.

## What is in the kit

| File | What it is | Edit it? |
|---|---|---|
| `index.html` | The page: globe, slider, search, stories, events | No |
| `w1100.json` to `w2010.json` | Country borders for 15 points in history | No |
| `family.js` | Names, grandparents, branches, heritage, stories, events | Yes, all of it |
| `data.json` | One row per ancestor | Yes, all of it |
| `PROMPT.md` | The prompt to give Claude | Fill in the blanks |

The kit ships with a made-up family of 35 people so you can see it work before you change anything. Browsers block the page from reading its data when you open `index.html` straight from a folder, so ask Claude to show it to you, or put the folder on a web host.

## data.json

```
{ "places": [...], "countries": [...], "deep": null, "rows": [...] }
```

Each row is one ancestor: 17 fields separated by `|`.

| # | Field | Notes |
|---|---|---|
| 0 | Name | |
| 1 | Birth year | |
| 2 | Death year | `L` for a living person, empty if unknown |
| 3 | Latitude of birthplace | Empty if unknown; the person then has no dot |
| 4 | Longitude of birthplace | |
| 5 | Birthplace | Position in the `places` list, counting from 0 |
| 6 | Side | `M` for the first parent's side, `L` for the second parent's |
| 7 | Depth | 0 parent, 1 grandparent, 2 great-grandparent, and so on |
| 8 | Child | Row number of this person's child, counting from 0; `-1` for the two parents |
| 9 | Birth country | Position in the `countries` list |
| 10 | Branch | 0 to 7 (see `family.js`); `-1` for parents and grandparents |
| 11 | FamilySearch ID | Optional; adds an "Open on FamilySearch" link |
| 12 | Flag | `a` the dot sits mid-country because the town is unknown; `e` the place is estimated from relatives |
| 13 | Records attached | A number. 0 draws a hollow dot. Leave empty for living people |
| 14 | Path | Where they lived: `year,lat,lon;year,lat,lon`, starting with the birth |
| 15 | Death place | Text |
| 16 | Photo | Leave empty |

`deep` is optional. It counts far-back ancestors by country when there are too many to draw as dots. Leave it as `null` unless the tree goes back past about 16 generations.

## family.js

Every setting has a comment above it in the file. The ones that trip people up:

- **Grandparents** come in a fixed order, and each one's name and birth year must match a row in `data.json` exactly.
- **Branches**: there are exactly eight, two for each grandparent.
- **Heritage** needs a `kids` entry and one entry per grandparent.
- **Events** point at people by FamilySearch ID or row number, and each event's `h` must match a history label word for word.

## Check the tree before you trust it

A shared tree is edited by many people. These problems all turned up while the first atlas was being built:

- **Places matched to the wrong country.** FamilySearch stores the place as typed and a "standardized" version. "St Dunstans in the West, London" was standardized to São Tomé. Compare the two for every person.
- **Impossible moves.** People placed in Kansas in 1700, because a vague "United States" lands in the middle of the country. Check each stop against the date.
- **Parents who cannot be the parents.** A mother who died before the child was born, a father aged 79. Check the ages at every link.
- **Lines that outside research has disproved.** Famous ancestors are the usual suspects. Look for a second source before you write the story.
- **Claims of military service or rank.** Check them against the Sons and Daughters of the American Revolution indexes, pension files or regimental rosters, and mark what you could not confirm.

## Living people

Decide this before you publish. The first atlas shows living people by name and birth year only: no day or month, no photos, and they are never listed under events. A page on a public host can be read by anyone who has the link.

## Sharing it

- **In Claude:** ask Claude to publish the atlas as an artifact and share the link with people who have Claude.
- **On the web:** put the files in a GitHub repository and turn on Pages, or ask Claude to walk you through it.
- **As one file:** ask Claude to pack everything into a single HTML file you can email.

## Credits

Globe drawn with D3 and TopoJSON. The border maps are simplified from the historical-basemaps project by André Ourednik (github.com/aourednik/historical-basemaps), which is published under the GNU GPL version 3; keep this credit if you pass the maps on. Built with Claude.

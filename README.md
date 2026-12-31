# GMOnitor

Static website. No server, database or API key is needed.

## Run it
Open `dist/index.html` in a browser, or upload that one file to any static host (GitHub Pages, Netlify).

## Edit and rebuild
| To change | Edit |
|---|---|
| Sources | `data/sources.json` |
| GMO events and approvals | `data/events.json` |
| Locations, products, companies, hectares | `src/data.js` |
| Education and About text | `src/content.js` |
| Logo and fonts | `assets/` |
| Town search list | `data/places.json` (from `build_places.py`) |
| Colours and layout | `src/styles.css` |
| Behaviour | `src/app.js` |

Then run `python3 build.py`.

## Rules for new records
- Every record needs at least one source key.
- Keep planting approvals separate from food/feed/processing approvals.
- Do not mark a product as GM only because it contains corn or soy.

## Map data
Boundaries from github.com/faeldon/philippines-json-maps (NAMRIA and PSA via OCHA, CC BY-IGO), simplified by `build_map.py`.

## Not included
Admin dashboard (marked undecided in the planning document), live database, and current store-level vendor records.

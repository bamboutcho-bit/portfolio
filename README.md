# Portfolio

Static site: no build step. Open it with `python3 -m http.server` and go to http://localhost:8000.

- `js/data.js`: every text, in English and French. Copy a project block to add a project.
- `js/tiles.js`: draws the zellige stars.
- `js/app.js`: pages, filters, language switch.
- `demos/`: one working demo per project, in plain JavaScript with no runtime dependency.
  - `core.js` holds the rules. It never touches the page, so it is easy to test.
  - `ui.js` draws the page with the helpers in `demos/kit.js`. Text is never inserted as HTML.
  - The demos use invented sample data and are not the original products.
- `tests/`: `npm test` checks the rules, `npm run test:browser` uses every demo in Chrome. GitHub Actions runs both on each push.
- `data/builds.json`: results of the full versions, loaded by the page. `node scripts/sync.js <folder> <slug>...` fills it from each project's `REPORT.json` and screenshots.
- Dates and links to full code come live from the public GitHub API, cached for an hour. Without network the page still works.
- The search is kept in the address, for example `#work?tech=Kafka`, so a filtered list can be shared.
- `cv/`: the PDFs behind the "Download CV" button.

It works on any static host (GitHub Pages, Cloudflare Pages, Netlify).

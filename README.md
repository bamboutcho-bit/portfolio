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
- `cv/`: the PDFs behind the "Download CV" button.

It works on any static host (GitHub Pages, Cloudflare Pages, Netlify).

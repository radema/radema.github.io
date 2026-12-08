# Raul de Maio

Personal website exploring AI, agents and data, connecting hands-on work with strategy and organisational adoption.

Static HTML, CSS and JavaScript with local Source Serif 4 and Source Sans 3 fonts. No build step or backend.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory, then open http://127.0.0.1:8000/.

## Structure

- `index.html`: homepage and shared navigation.
- `app.js` / `style.css`: shared animated field, translucent reading pages and chronological experience.
- `cv-data.js`: professional roles, education and certifications.
- `data.js`: selected personal projects and writing.
- `assets/`: local fonts with licenses and an optional illustration study.

Routes include `#experience`, `#experience/openeconomics`, `#projects` and `#contact`. Legacy `#work`, `#journey` and `#writing` remain supported.

The watercolor is an optional prototype study, not project evidence; its inclusion in the accepted site remains to be decided.

## Publication

GitHub Pages currently publishes the root of `main`. Review feature branches before merging. A local preview or technical review is not publication approval.

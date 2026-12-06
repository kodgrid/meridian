# Meridian

A portfolio template for an architecture or landscape studio. Eight pages, drawings instead of photographs, no build step and no dependencies beyond one CSS file and one small script.

**Live demo:** https://meridian-21a.pages.dev

## What it is

Most architecture templates are a hero photograph with a grid of project cards underneath. Meridian is the opposite: the work is shown as drawings. Site plans with contours, boundaries and scale bars; floor plans with poché walls, door swings, room areas and dimension strings; long sections with earth hatching and level markers; elevations with window grids and sills.

That is deliberate. An architect's portfolio is judged on its drawings, and a template that ships with them lets a studio go live before a photographer has been booked.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Hero with a plan plate, selected work index with hover previews, practice note, figures, recognition |
| `work.html` | Full index with filter by type and a live count, plus four drawing plates |
| `casa-da-ria.html` | Project page: facts table, plan, two-column body, pull quote, section and elevation, site plan, next project |
| `pavilhao-lima.html` | Same structure, different drawings |
| `atelier-norte.html` | Same structure, different drawings |
| `casa-do-vale.html` | Same structure, different drawings |
| `studio.html` | Studio statement, people list, four-stage process, recognition |
| `contact.html` | Validating enquiry form, address block, location plate |

## Features

- Sixteen original drawings, four per project, each generated as a standalone SVG in `assets/plans/`
- Project index with a drawing preview that follows the cursor
- Filter by project type, with a live result count
- Scroll reveals with a reduced-motion fallback
- Sticky masthead, hairline rules, wide editorial margins
- Enquiry form with inline validation and a success state
- Self-hosted Newsreader and Archivo (no Google Fonts request, no external CDN)
- Responsive from 360px up, no framework, no JavaScript dependencies

## Using it

1. Copy the folder to any static host. It is plain HTML, CSS and SVG; there is nothing to compile.
2. Replace the drawings in `assets/plans/` with your own SVGs or photographs. Each plate is referenced by filename, so keeping the names is enough.
3. Rewrite the project pages. The facts table, body copy and pull quote are plain markup.
4. Point the form at your own endpoint. It currently validates and shows a success message without sending anything; wire it to Formspree, your own handler, or a mailto.

The plan drawings are generated, so they are easy to vary: change room sizes, wall thickness, labels and dimension strings and you get a different building. Nothing in the drawings is traced from a real project.

## Assets and licensing

Every drawing, mark and piece of type in this template was made for it. There is no stock photography, no icon set and no third-party illustration, so there is nothing to credit and nothing that carries someone else's licence into your site. Fonts are Newsreader and Archivo under the SIL Open Font License, which allows commercial use and self-hosting.

## Sample content

The studio, its people, projects, awards, addresses and email are invented for the template, and marked as sample content in the footer. Replace them before you publish. The projects are not real buildings.

## Structure

```
index.html            work.html            studio.html        contact.html
casa-da-ria.html      pavilhao-lima.html   atelier-norte.html casa-do-vale.html
assets/css/site.css   assets/js/site.js    assets/fonts/      assets/plans/
```

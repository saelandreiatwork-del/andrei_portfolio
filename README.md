# Andrei Sael — Portfolio v2

Static site, no build step. Open with any static server:

```bash
cd andrei-sael-v2 && python3 -m http.server 5178
```

Then visit http://localhost:5178

## Pages
- `index.html`: homepage (hero, featured projects, disciplines, services, process, about, plans, FAQ, contact form)
- `work.html`: all projects, filterable by discipline and searchable (`work.html?cat=video`, `work.html?q=puma`)
- `project.html?id=<project-id>`: one project with its facts, sections and gallery (e.g. `project.html?id=visual-perspectives-brand`)

## Edit content
- **Projects and disciplines:** `assets/js/data.js`
  - `CATEGORIES`: the discipline tabs (Graphics, Photography, Motion, Video, Personal)
  - `PROJECTS`: one entry per client/project, split into `sections`, each with its own `items`
  - `featured: 1–5` puts a project in the homepage bento grid, in that order
  - Section `layout`: `grid2`, `grid3`, `grid4`, `wide` or `masonry`
  - Images: `img`, `w`, `h`. Videos: also `video` and `dur` (`img` is the poster)
- **Homepage text, services, plans, FAQ:** `index.html`
- **Header and footer:** repeated in `index.html`, `work.html` and `project.html`, so change all three
- **Colours and fonts:** CSS variables at the top of `assets/css/style.css`
- **Behaviour (all pages):** `assets/js/main.js`

## Deploy
Upload the whole folder to Vercel, Netlify or GitHub Pages. The contact form opens the visitor's email app (mailto), so it needs no backend.

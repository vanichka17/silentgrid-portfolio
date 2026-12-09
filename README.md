# silentgrid-portfolio

Personal portfolio of Vano Tvauri. Built with [Astro](https://astro.build), hosted on Vercel.

## Structure
- `src/pages/index.astro` · Home (Hero, Selected work, What I do, How I work, Contact)
- `src/pages/work.astro` · All work (13 projects), served as `/work.html`
- `src/partials/*.html` · page markup (ported 1:1 from the v6 prototype)
- `src/styles/site.css` · styles + Cream / Orange palette
- `public/js/site.js` · interactions (rulers, dock, modal, scroll scenes, theme, language)

## Run locally
```
npm install
npm run dev
```

## Next
- Move project data (`P` array in site.js) to `src/content/projects/*.json` (GE / EN fields)
- Fix dead ends: Next project at the end of the modal, contact form service, service detail pages

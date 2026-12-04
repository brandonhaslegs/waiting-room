# Waiting Room Website

Website for [Waiting Room](https://www.instagram.com/waitingroom_project/),
a project about waiting for a therapy spot in Berlin.

Plain HTML and CSS, with no build step. Open `index.html` in a browser to view it, or serve the folder:

```
python3 -m http.server
```

## Files

- `index.html`: home page (German and English, switched with the DE/EN toggle)
- `projekt.html` (with Mitmachen / Take part), `interviews.html`, `hilfe.html`: one page per menu item
- `jonah.html`, `jenni.html`: the interviews (Jenni is German only for now)
- `styles.css`: all styles
- `site.js`: the language switch
- `scrawl.js`: writes the interviewees' names as handwriting
- `lightbox.js`: opens the interview photos full size
- `fontswitch.js`, `fonts/try/`: a temporary menu for trying other text fonts (remove once one is picked)
- `concepts/`, `concepts.js`: earlier design concepts, kept for reference (not linked from the site)
- `impressum.html`, `datenschutz.html`: legal pages (drafts, fill in before going live)
- `images/`: images used on the site (see `images/README.md`)
- `brand/`: full-size logo files (see `brand/README.md`)
- `fonts/`: Archivo, self-hosted (SIL Open Font License, see `fonts/OFL.txt`)

## Before launch

Search for `TODO`, `DRAFT` and `[` placeholders in the HTML files:

- real email address in the "Schreib mir" button on the Projekt page
- the photographer's full-size interview photos (the current ones were saved from Instagram)
- Impressum and Datenschutz details
- once there's a domain: full URL for the share image (`og:image`)

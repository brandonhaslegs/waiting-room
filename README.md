# Waiting Room Website

Website for [Waiting Room](https://www.instagram.com/waitingroom_project/),
a project about waiting for a therapy spot in Berlin.

Plain HTML and CSS, with no build step. Open `index.html` in a browser to view it, or serve the folder:

```
python3 -m http.server
```

## Files

- `index.html`: home page (German and English, switched with the DE/EN toggle)
- `jonah.html`, `jenni.html`: the interviews (Jenni is German only for now)
- `styles.css`: all styles
- `site.js`: the language switch
- `impressum.html`, `datenschutz.html`: legal pages (drafts, fill in before going live)
- `images/`: images used on the site (see `images/README.md`)
- `brand/`: full-size logo files (see `brand/README.md`)
- `fonts/`: Archivo, self-hosted (SIL Open Font License, see `fonts/OFL.txt`)

## Before launch

Search for `TODO`, `DRAFT` and `[` placeholders in the HTML files:

- real email address in the "Mitmachen" button
- portraits for Jonah and Jenni, and a photo for "Über mich"
- "Über mich" text
- Impressum and Datenschutz details
- once there's a domain: full URL for the share image (`og:image`)

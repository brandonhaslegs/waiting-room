# Waiting Room Website

Website for [Waiting Room](https://www.instagram.com/waitingroom_project/), a Berlin project about
waiting for a therapy spot. People talk about that wait in long interviews, with photos.

Live preview: https://brandonhaslegs.github.io/waiting-room/ (kept out of search engines until launch)

![The home page: the WAITING ROOM wordmark, as big as the screen allows, with a white plastic chair standing over both words](screenshots/home.jpg)

## What it looks like

The home page opens with the wordmark filling the screen. Below it, each interview gets a
collage of three of its photos, with the person’s name written over it by hand.

![Two collages of interview photos side by side, “jenni” handwritten across the first](screenshots/collages.jpg)

Each interview opens with a portrait and the name written across it. The text runs in one
column, the same on every page, with photos in mixed sizes that hang into both margins.

![The start of Jonah’s interview: portrait with “jonah” handwritten across its top edge, the content note on the right](screenshots/interview.jpg)

![A large photo of Jonah’s drawings in a drawer, reaching from the text into the left column](screenshots/wide-photo.jpg)

On phones the layout stacks: the home page, the start of an interview, and the end of one with a
preview of the next interview.

![Three phone screens: the home page, the start of Jonah’s interview, and the end of Jenni’s](screenshots/phone.jpg)

## How it’s built

Plain HTML, CSS and a little JavaScript, with no build step and nothing loaded from other
servers. To view it, serve the folder and open http://localhost:8000:

```
python3 -m http.server
```

- **Bilingual:** German first, English second. Every text exists in both languages, and the
  DE/EN toggle switches between them. Jenni’s interview is German only for now.
- **Handwritten names:** `scrawl.js` draws each interviewee’s name from pen strokes, so it looks
  written by hand and the same on every visit.
- **Photos:** black and white via CSS; every interview photo opens full size on click.
- **Fonts:** the text is set in [Server Mono](https://github.com/internet-development/www-server-mono),
  the wordmark in Archivo, both self-hosted.

## Files

- `index.html`: home page
- `interviews.html`, `projekt.html` (with Mitmachen / Take part), `hilfe.html`: one page per menu item
- `jonah.html`, `jenni.html`: the interviews
- `styles.css`: all styles
- `site.js`: the language switch
- `scrawl.js`: writes the interviewees’ names as handwriting
- `lightbox.js`: opens the interview photos full size
- `concepts/`, `concepts.js`: earlier design concepts, kept for reference (not linked from the site)
- `impressum.html`, `datenschutz.html`: legal pages (drafts, fill in before going live)
- `images/`: images used on the site (see `images/README.md`)
- `brand/`: full-size logo files (see `brand/README.md`)
- `fonts/`: Server Mono (the text) and Archivo (the wordmark), self-hosted, both under the SIL Open
  Font License (`fonts/ServerMono-OFL.md`, `fonts/OFL.txt`)
- `screenshots/`: the pictures in this README

## Before launch

Search for `TODO`, `DRAFT` and `[` placeholders in the HTML files:

- real email address in the “Schreib mir” button on the Projekt page
- the photographer’s full-size interview photos (the current ones were saved from Instagram)
- Impressum and Datenschutz details (the site is hosted on GitHub Pages for now)
- then remove the `noindex` tag from every page, so search engines can list the site
- once there’s a domain: full URL for the share image (`og:image`)

# Waiting Room website

Website for Waiting Room (instagram.com/waitingroom_project), a Berlin project about waiting for a
therapy spot: interviews with people about that wait. Plain HTML/CSS, no build step. Preview with
`python3 -m http.server` in this folder.

## How it's built

- Pages: `index.html` (home), `jonah.html`, `jenni.html` (interviews), `impressum.html`, `datenschutz.html`.
- Bilingual: German first, English second. Every piece of text exists twice, as `<span lang="de">` and
  `<span lang="en">` (or `<p lang=…>`); `site.js` sets `<html lang>` and CSS hides the other language.
  Add `data-keep` to German content that has no English version so it stays visible in English mode
  (Jenni's interview is German only).
- Look (version 2; version 1 is the git tag `version-1`): the site is the waiting room. Black,
  logo yellow `#ffd220` and paper `#f3f1ea`. Times for all reading text; Archivo, self-hosted in
  `fonts/` and narrowed to 62–85 %, for the big words and small labels (never load Google Fonts
  from Google: German GDPR rulings). Photos render black and white via CSS.
- Layout: from 900 px a split screen (`.split`): a sticky black half (`.side`) and a scrolling half
  (`.main-col`); one column on phones. Navigation is a pill docked at the bottom (`.dock`), with
  the language switch and a small clock.
- Home: the black half has the wordmark, the project text, the empty chair (`images/chair.png`, a
  copy of `brand/chair.png`) and a yellow ticket whose clock counts how long you've been on the
  site (`data-clock`, kept in sessionStorage across pages). The yellow half lists the episodes as
  ticket numbers; on wide screens with a mouse the portrait follows the cursor.
  `images/logo.webp` is not shown on the site; full-size masters are in `brand/` (see
  `brand/README.md`). The chair is the project owner's new chair photo.
- Interview pages: the black half (`.ep-side`) has the number, name and portrait (`.ep-frame`).
  From 900 px `site.js` copies the inline photos into that panel, hides them in the text and
  leaves a "← Abb. 2 · alt text" line in their place; the panel shows the photo whose line you
  last scrolled past. On phones the photos run edge to edge in the text. Questions are yellow
  labels. `site.js` also shows the files' non-breaking spaces as normal spaces on screen (except
  between digits) so the text wraps; the files keep them.
- Interviews were converted from the owner's .docx files: intro paragraphs, then questions
  (`<p class="q">`, yellow) and answers. Keep the interviewees' words exactly as supplied.
  The text still has non-breaking spaces from the .docx files (so a search with normal spaces can
  miss); leave them. Photos between paragraphs are `<img class="photo" … loading="lazy">`; on
  Jonah's page each one goes in both the German and the English block.
  Jonah's page has a content note (depression, suicidal thoughts, psychiatric stay, addiction).
- Every page ends with the crisis-help box (TelefonSeelsorge, 112, 116 117). Keep it.

## Open items

- Interview photos (`images/01-jonah*.jpg`, `images/02-jenni*.jpg`) are in, but they were saved from
  Instagram, so only 1086 px on the long side (soft on retina screens). Swap in the photographer's
  originals if available: max 1600 px, JPEG ~85, metadata stripped.
- "Über mich" photo (`images/me.jpg`) and text, the contact email in the "Mitmachen" button,
  Impressum and Datenschutz details, and the full domain URL for `og:image` once there is one.
- Two sentences in Jonah's interview look garbled; ask before changing them:
  German "Freunde sind morgens zu mir in die Wohnung gekommen sind, … vorbeigebracht haben";
  English "I kept going through 116 117, the or therapy referrals".
- Jenni is numbered Waiting Room 02 on the site; not yet confirmed.

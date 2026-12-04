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
- Look: minimal and indie. Black background, yellow `#ffd220` (taken from the logo). All text is
  small, lowercase-leaning, in the system monospace font (`--mono`). Archivo, self-hosted in
  `fonts/`, is only for the big words: the split wordmark on the home page, episode names, page
  titles (never load Google Fonts from Google: German GDPR rulings). Numbered section labels,
  dashed rules, `[ bracket ]` links. Photos render black and white via CSS.
- Home hero: "WAITING" pinned top left, "ROOM" bottom right, and the empty chair
  (`images/chair.png`, a copy of `brand/chair.png`) in the middle. `images/logo.webp` is no longer
  shown on the site; full-size masters are in `brand/` (see `brand/README.md`). The chair is the
  project owner's new chair photo; the lettering was traced from the original logo.
- Interview pages: a sticky left column (`.ep-head`: number, name, portrait, notice) and the text
  in `.ep-body`. Inline photos never float inside the text (the non-breaking spaces would leave
  holes): small blocks that swap sides, and in the right margin from 1200 px up.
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
  originals if available: max 1600 px, JPEG ~85, metadata stripped. CSS crops them to 4:5.
- "Über mich" photo (`images/me.jpg`) and text, the contact email in the "Mitmachen" button,
  Impressum and Datenschutz details, and the full domain URL for `og:image` once there is one.
- Two sentences in Jonah's interview look garbled; ask before changing them:
  German "Freunde sind morgens zu mir in die Wohnung gekommen sind, … vorbeigebracht haben";
  English "I kept going through 116 117, the or therapy referrals".
- Jenni is numbered Waiting Room 02 on the site; not yet confirmed.

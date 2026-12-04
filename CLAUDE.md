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
- Look (version 3; earlier designs are the git tags `version-1` and `version-2`): a stack of loud
  rounded cards on a red-orange ground (`#d8432b`): pink hero, white episodes, cyan "Über mich",
  dark green with yellow "Mitmachen", yellow help box. One font, Archivo, self-hosted in `fonts/`
  (never load Google Fonts from Google: German GDPR rulings), in three widths: 125 % for the
  wordmark and help title, 100 % for text, 62 % for interview names. Photos render black and white
  via CSS.
- Layout: one column of cards (`main.stack`); two cards side by side from 900 px (`.duo`). Every
  page has the same top bar (chair logo, section links, DE/EN, black "Mitmachen" pill).
- Home: the wordmark is an annotated poster: thin boxes round some letters, with labels from the
  interviews' waiting words (Warteliste, Erstgespräch, 116 117, Ablehnung, Monate) and the chair
  (`images/chair.png`, a copy of `brand/chair.png`) standing in front of ROOM. The episodes are a
  giant word with a photo card and a track list (number, name, quote, reading time); "Mitmachen"
  has a hand-drawn yellow circle round the email button. `images/logo.webp` is not shown on the
  site; full-size masters are in `brand/` (see `brand/README.md`). The chair is the project
  owner's new chair photo.
- Interview pages: each has its own colours, set by the body class (`ep-jonah` blue and red,
  `ep-jenni` green and yellow). The top card is the giant name over the portrait, printed as a dot
  screen with a CSS mask, then a strip with the content note (Jenni: her quote, or in English the
  German-only note). The text card has a sticky label on the left from 900 px; questions are in the
  page colour; photos alternate widths, and `site.js` adds a small caption from each alt text.
  `site.js` also shows the files' non-breaking spaces as normal spaces on screen (except between
  digits) so the text wraps; the files keep them.
- Interviews were converted from the owner's .docx files: intro paragraphs, then questions
  (`<p class="q">`) and answers. Keep the interviewees' words exactly as supplied.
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

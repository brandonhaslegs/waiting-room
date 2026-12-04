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
- Look: black background, yellow `#ffd220` (taken from the logo), Archivo self-hosted in `fonts/`
  (never load Google Fonts from Google: German GDPR rulings). Photos render black and white via CSS.
- Logo: `images/logo.webp` on the site; full-size masters in `brand/` (see `brand/README.md`). The
  chair is the project owner's new chair photo; the lettering was traced from the original logo.
- Interviews were converted from the owner's .docx files: intro paragraphs, then questions
  (`<p class="q">`, bold yellow) and answers. Keep the interviewees' words exactly as supplied.
  Jonah's page has a content note (depression, suicidal thoughts, psychiatric stay, addiction).
- Every page ends with the crisis-help box (TelefonSeelsorge, 112, 116 117). Keep it.

## Open items

- Interview photos: put them in `images/` as `01-jonah.jpg` and `02-jenni.jpg` (portrait, 4:5 is ideal),
  then replace the placeholders. Each spot has an HTML comment with the exact `<img>` line: two episode
  cards in `index.html`, and the top of `jonah.html` and `jenni.html`.
- "Über mich" photo (`images/me.jpg`) and text, the contact email in the "Mitmachen" button,
  Impressum and Datenschutz details, and the full domain URL for `og:image` once there is one.
- Two sentences in Jonah's interview look garbled; ask before changing them:
  German "Freunde sind morgens zu mir in die Wohnung gekommen sind, … vorbeigebracht haben";
  English "I kept going through 116 117, the or therapy referrals".
- Jenni is numbered Waiting Room 02 on the site; not yet confirmed.

# Waiting Room website

Website for Waiting Room (instagram.com/waitingroom_project), a Berlin project about waiting for a
therapy spot: interviews with people about that wait. Plain HTML/CSS, no build step. Preview with
`python3 -m http.server` in this folder.

The repo is public on Radicle as `waiting-room` (`rad:z2n2NWXRqs44WmgrkDJ2p4Yc3nxUp`, remote `rad`);
`git push` publishes commits there. It is also on GitHub (`brandonhaslegs/waiting-room`, remote
`origin`), served by GitHub Pages from `main` at https://brandonhaslegs.github.io/waiting-room/
(`.nojekyll` makes Pages serve the files as they are); pushing `main` to `origin` updates the live
site. Until the Impressum and Datenschutz are filled in, every page carries
`<meta name="robots" content="noindex">` so search engines leave the live site alone (the owner
asked); remove it at launch. Commit every finished change and push it to both remotes, every
time: `git push rad main` (Radicle; `rad` lives in `~/.radicle/bin`) and `git push origin main`
(GitHub, which updates the live site). The owner asked for this. `.claude/` stays out of git. The README's pictures are in `screenshots/`: retake them when the look changes.

## How it's built

- Pages: `index.html` (home: the cover), `projekt.html` (the project, then "Mitmachen / Take
  part" below it: the owner moved it there and dropped it from the nav), `interviews.html` (the
  list), `hilfe.html`, `jonah.html`, `jenni.html` (the interviews),
  `impressum.html`, `datenschutz.html`. There is no "Über mich" page any more: the Projekt page
  says it is a project by Pia Legewie (the owner asked). Call them interviews in both languages, never episodes or
  Folgen (the owner asked). The nav reads Interviews, Projekt, Hilfe, in that order (the owner
  asked). Every nav item is its own page. Never build a long page whose nav
  links scroll you down to a section (`#anchor` jump links): the owner hates it. Skip links for
  screen readers are fine.
- Bilingual: German first, English second. Every piece of text exists twice, as `<span lang="de">` and
  `<span lang="en">` (or `<p lang=…>`); `site.js` sets `<html lang>` and CSS hides the other language.
  Add `data-keep` to German content that has no English version so it stays visible in English mode
  (Jenni's interview is German only). Never label it "in German" (the owner asked).
- Look: the owner picked concept 1 ("Minimal") and asked for the handwritten names from concept 4
  on it. Dark page `#0b0b0b`, text `#e8e6e1`, muted `#8e8c87`, thin solid rules (never dashed: the owner asked), logo yellow `#ffd220`
  for the names, the wordmark, the page labels and active states. The interview text is white and
  grey only, no yellow (the owner asked): the interviewer's voice (intro and questions) is grey,
  the interviewee's words are white. All text is in Server Mono (the owner picked it from a
  font tester; regular weight only, self-hosted in `fonts/` with its license, preloaded on every
  page) at one size, 14px (`--fs`; the owner asked for a single size), the only exception being
  the big pull quotes (the owner chose to keep them big). Archivo (self-hosted in `fonts/`; never
  load fonts from Google: German GDPR rulings) only sets the split WAITING ROOM wordmark on the home page and the legal page
  titles. No yellow on hover (the owner hates it). Photos are never cropped, anywhere, thumbnails
  included (the owner asked): each shows whole in its own shape, and every `<img class="photo">`
  carries the photo's real `width` and `height` so its box has the right shape before it loads
  (add them for every new photo). Photos render black and white via CSS, and so does the chair, which also gets fine grain (an SVG noise layer masked to the chair's outline).
  Paragraphs use `text-wrap: pretty` (no lone word on a last line), short blocks `balance`.
  The footer always sits at the bottom of the screen (body is a flex column, `main` grows).
- Handwriting: `scrawl.js` draws `<span class="scrawl" data-scrawl="jonah">` as SVG from pen strokes
  defined in the file (lowercase j o n a h e i and "?"; add a letter there before using it in a new
  name). The owner's rules: lowercase, one line per stroke (never doubled), and a plain 2px line
  on screen at any size, with no wiggle and no thick-to-thin. The letters still look scrawled:
  different sizes, tilts and leans, off a shared baseline (the word drifts and bows), all seeded
  from the word so a name looks the same on every visit. It writes each name stroke by stroke when
  it comes into view, then holds still. The "boil" (12 times a second each stroke and letter jumps
  a little) is switched off for now at the owner's request: `BOIL = false` in scrawl.js.
  The names take up no room in the layout: each one is absolutely positioned and scrawled over
  the page, crooked and a little off, as if written across it (the owner asked for this). Where
  it lands is seeded from the name (`--tx`, `--ty`, `--rot`, set by scrawl.js; the CSS turns them
  into an offset and an angle per context), so it is the same on every visit. Clicks go through.
  Every name is drawn in `mix-blend-mode: difference` (the owner asked; set on `.scrawl`), so it
  shows on any background: yellow over the dark page (the stroke is #ffdd2b so the result lands
  on the logo yellow), the inverse where it crosses text or the light parts of a photo.
  On the Interviews page a name shows only while you point at its row (or tab to it), and writes
  itself again each time, starting from where the pointer came into the row (kept on screen; the
  owner asked for both); clicking a row you already point at does not start it over. Touch
  screens, which cannot hover, show no names on the list at all (the owner asked); the name stays
  in the row as hidden text for screen readers.
  Following a link right after its name was written (a row, or the home callout) opens the
  interview with that name already written (sessionStorage `scrawl-written`), not written twice
  (the owner asked). Reduced motion gets the finished name at once.
  `data-scribble="ring|box|under"` puts a scribble round a word (not used on the site at the
  moment). The "stillhalten / hold still" header button went with the boil; bring both back
  together. Without JavaScript the names are set in type.
- Layout: one quiet header line (a small chair, `images/chair-mark.png`, as the home link, then
  the pages and de/en; the home page hides the chair link because it shows the big chair). Home:
  header, wordmark and footer fit on one screen with no scrolling (the owner asked): the wordmark
  split across the screen around the chair, and a small callout for the latest interview with its
  name handwritten over it (bottom left on wide screens, under the chair on phones; update it in
  `index.html` when a new interview goes up). The callout is the `.teaser` (photo, label, name, a
  quote), which also ends every interview page as a preview of the next or previous interview
  (the owner asked). Its name is written partly over the text: the letters cross the label and
  the j's tail dips into the quote (the owner asked); where it crosses the text the overlap
  inverts. No "Lesen / Read" call to action in teasers or the list: the owner found it weird. The home callout's label reads "Neuestes Interview / Latest interview", not "Neues /
  New" (the owner asked). The tagline ends "in berlin", not "| berlin" (the owner asked), and
  "in berlin" stays together (a lone "berlin" on a line read as a widow). Nav and footer links
  are separated by a faint bullet "•" (the owner did not like the earlier circles "◦"); on
  phones the header nav uses plain spacing instead. Interviews: a tidy list (number, reading
  time, thumbnail, quote) with each name scrawled over its row, every second one on
  the right so they do not pile up. Only published interviews are listed: no "coming soon"
  teasers (the owner asked). The other pages: a label on the left (no page numbers: the owner
  removed them), the text on the right from 900 px.
- Interview pages: the photos are large and very present (the owner asked, 5 Dec). Each opens
  with the portrait big across the page (back link and number above it; on wide screens as large
  as the screen allows, the content note beside it at the bottom), then the text in its column
  with a column on the left. Nothing is pinned: the owner did not want that. The name
  is written big across the top edge of the portrait, half above it (not over the photo's middle),
  blue where it crosses the light parts of the photo. Every photo opens full size on click
  (`lightbox.js`, a `<dialog>`; arrow keys step through, Esc closes), always whole inside the
  screen (the owner asked). Until a photo loads, its box is a very subtle grey (a plain skeleton:
  the owner asked for one without a shimmer; `.photo` background in styles.css, which the black
  and white filter darkens, hence the lighter value). The text on the right is
  laid out like a magazine: pull quotes (`<blockquote class="pull">`, big, across the text;
  each is an exact line from the answers, in both languages on Jonah's page,
  and `aria-hidden` because the line is in the text; it goes ahead of its line, never right after
  it and never at the end, where it echoes the closing words: the owner found that weird, so
  Jenni's last line is not a pull quote; the small quotes in the side margin are gone too: the
  owner found them weird); photos, all of them large (the owner asked twice). Most stand on
  their own line, as big as fits the screen whole (`--ar` is 2:3, 3:2 for the landscape ones):
  plain ones start where the text starts and reach out into the right margin from 1200 px
  (`--rm`; pushed to the far right they looked lost on a big screen), class `l` on the left,
  reaching across the left column from 900 px, so it is not empty for the whole interview. On
  big screens the photos grow with the screen (the owner asked): they set `max-width: none`
  against the global `img` rule, which would hold them to the text column. At most 300px of a
  wrapped photo sits in the text. Only a few, class `wrap` (two per interview), break into the text with the text
  running round them like in a newspaper: the owner asked for it, then said doing it on every
  photo was overdone (5 Dec). From 640 px they float, about three fifths inside the text and
  the rest out in the margin or the left column; phones get no wrap. `fig-pair` (two together
  on one bottom line, the first larger: the owner asked; on Jenni's page the pair comes after
  her first answer, as she did not want the portrait and the pair right after one another) and `fig-xl` (extra large) break the text fully (`fig-xl` is full-bleed on
  phones; on wide screens it reaches into the margin, and since its photos are upright 2:3 it is
  capped so the whole photo fits the screen height; `fig-xl fig-left` reaches left across the
  left column). Vary the layout and alternate sides from section to section. `site.js` shows the files' non-breaking spaces as normal spaces on screen (except
  between digits) so the text wraps; the files keep them. All 17 photos from the owner's set are
  used (the owner asked); two of Jenni's are upside-down reflections, kept as supplied.
- Interviews were converted from the owner's .docx files: intro paragraphs, then questions
  (`<p class="q">`, bold in the .docx) and answers. Jonah's sources are `Jonah_DE.docx` and
  `Jonah_ENG.docx` in the owner's Dropbox `Downloads` folder (26 Nov 2026). The site's English
  first came from a different, earlier version; on 4 Dec the owner chose the Word file, so the
  English now matches `Jonah_ENG.docx` paragraph for paragraph (its italics as `<em>`), except three lines where its literal "therapy place(s)" read badly: “I’d lost my therapist” (twice, the pull quote too) and “applying to therapists” (Brandon chose these on 5 Dec, after “therapy spot” and “place in therapy” both sounded odd). The German
  matches `Jonah_DE.docx` except two words the .docx hyphenates ("zusammen-gebrochen",
  "zusammen-gezogen"), joined on the site. Jenni's source is `Interview Jenni_gekürzt.docx` (the
  shortened version, sent by WhatsApp on 4 Dec); her page matches it word for word (checked 4
  Dec), apart from one apostrophe turned the right way ("seh’"). The
  interview photos come from 17 Photos exports in `~/Downloads` (9 Jonah, 8 Jenni), all used. Keep the interviewees' words exactly as supplied: layout may
  move photos and add pull quotes around the paragraphs, never change a paragraph. The one
  exception is typography: quotes and apostrophes are curly (the owner asked).
  The text still has non-breaking spaces from the .docx files (so a search with normal spaces can
  miss); leave them. Photos between paragraphs are `<img class="photo" … loading="lazy">`; on
  Jonah's page each one goes in both the German and the English block.
  Jonah's page has a content note (depression, suicidal thoughts, psychiatric stay, addiction),
  without a "Content note" label (the owner asked). Interviews are numbered just 01, 02, 03 on the
  site, not "Waiting Room 01" (the owner asked); the share titles in the page head keep the name.
- Crisis help (TelefonSeelsorge, 112, 116 117) lives on `hilfe.html`, linked from the nav and from
  the content notes. The owner asked for the help box at the end of every page to go; keep the
  Hilfe page and those links.
- Copy marked `DRAFT COPY` is placeholder text for the owner to rewrite. Write draft copy without
  dashes (the owner asked about one).
- Quotes and apostrophes are always curly in the site text and the README, never straight (the
  owner asked): the apostrophe is ’ in both languages; German quotes „…“ and ‚…‘, English “…”
  and ‘…’. HTML attributes, code and comments keep straight quotes.
- Design archive: `concepts/1/` to `concepts/4/` are the earlier design concepts as multi-page
  sites (the git tags `version-1` to `version-3` are the one-page originals of 1 to 3). They share
  `images/`, `fonts/` and `favicon.svg` via `../../`, and `concepts.js` gives them a menu in the
  bottom-left corner to switch between them. The site does not link to them. Delete the folder
  and `concepts.js` once they are no longer needed.

## Open items

- Interview photos (`images/01-jonah*.jpg`, `images/02-jenni*.jpg`) are in, but they were saved from
  Instagram, so only 1086 px on the long side (soft on retina screens). Swap in the photographer's
  originals if available: max 1600 px, JPEG ~85, metadata stripped.
- The contact email in the "Schreib mir" button on the Projekt page, Pia's address and email in
  the Impressum and Datenschutz (marked `todo-inline` there), and the full domain URL for
  `og:image` once there is one. The Datenschutz page is otherwise filled in (5 Dec) for GitHub
  Pages; update its hosting section if the host changes. Its "Interviews" section says every
  interviewee gave explicit consent: confirm with Pia.
- Both legal pages are needed (looked into on 5 Dec): the site is public, not purely private, and
  publishes interviews, so § 18 MStV asks for a name and a postal address where she can be
  reached, and GitHub logs visitors' IP addresses, so the GDPR asks for the Datenschutz page.
  To keep her home address off the site (asked 5 Dec), a c/o address from an Impressum service (not a
  P.O. box) is the usual way round it, and a project email instead of her own.
- One sentence in Jonah's German text looks garbled (it is like that in `Jonah_DE.docx` too); ask
  before changing it: "Freunde sind morgens zu mir in die Wohnung gekommen sind, …
  vorbeigebracht haben".
- Jenni is numbered 02 on the site; not yet confirmed.

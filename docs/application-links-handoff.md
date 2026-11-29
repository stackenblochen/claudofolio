# Handoff: application links, open setup steps (2026-11-16)

Set up in a Claude chat session; the code is in place but was not built or committed there (the sandbox cannot run the macOS node_modules). Do these once, then delete this file and its mention in AGENTS.md.

## What changed (uncommitted)

- `tools/build-links.mjs` (new): writes the redirect pages `release/<slug>/` (plus the legacy `release/<slug>/cv/`, forwarding like `/<slug>`) and `release/public/`. Tested on its own.
- `tools/application-links.example.json` (new), `tools/application-links.json` added to `.gitignore`.
- `package.json`: `npm run links`; `build:release` runs it at the end.
- `src/layouts/Base.astro`: inline script before the Umami tag (live build only) that turns `utm_campaign=application` into `umami.identify(<slug>, { via })` and sends it for that visit only (nothing stored in the browser). Tested on its own in Node.
- `SiteFooter.astro`, `ContactBlock.astro`: `data-umami-event` (`CV download`, `Email click`, `LinkedIn click`) with `data-umami-event-where`.
- `Protected.astro`: `umami.track('Case study unlocked', { page })` after a successful password entry.
- Docs: `docs/application-links.md`, pointers in `AGENTS.md` and `docs/README.md`.

## Open steps

1. Run the dev server and the release build (see AGENTS.md, "Release it"); check that it builds without errors and that `release/public/index.html` exists.
2. Check in `release/portfolio/index.html` that the identify script sits before the Umami script tag (needs `UMAMI_WEBSITE_ID` in `.env`).
3. Ask Wolfgang whether to commit and push (do not push unasked).
4. Tell him to upload the release including the new `release/public/` folder.
5. After upload: he opens `hallo-wl.de/public` once to check the redirect. For the identify part, a throwaway slug (`npm run links` with a test entry, upload, open in a private window, then check Umami Sessions for the slug; remove the test entry afterwards).
6. Remind him: the public CV PDF (`public/cv/wolfgang-lattermann-cv.pdf`) still links to `https://hallo-wl.de/`; its source must be changed to `https://hallo-wl.de/public` and exported again, then the PDF replaced in `public/cv/`.
7. The privacy page exists at `/privacy/` (German, linked in the footer). Wolfgang must check the placeholders marked in `src/pages/privacy.astro` (hosting provider, Umami data location) before going live.

## Server-side redirects (added 2026-11-24)

Why: `curl -sL https://hallo-wl.de/public` showed that tools without a browser (ATS link checkers, link previews, AI readers) stopped at the redirect page ("Continue to the portfolio", no description, no preview image), because it forwarded only by meta refresh and JavaScript. `tools/build-links.mjs` now also writes `release/<slug>/.htaccess` and `release/public/.htaccess` (`RedirectMatch 302`, absolute https target), and the fallback `index.html` has title, description and Open Graph tags. Tested on its own; not built or uploaded yet.

1. Run `npm run links` (or the full release), check that every `release/<slug>/` and `release/public/` contains `.htaccess` and `index.html`.
2. Tell Wolfgang to upload `release/public/` and every slug folder again, including the hidden `.htaccess` (in Finder: Cmd+Shift+. shows hidden files).
3. After upload, let him run and paste the result (you cannot reach hallo-wl.de from the sandbox):
   ```
   curl -sIL https://hallo-wl.de/public | grep -iE '^(HTTP|location)'
   ```
   Expected: one `HTTP/1.1 302 Found`, `Location: https://hallo-wl.de/portfolio/?utm_source=public…`, then `HTTP/1.1 200 OK`. A `500` means the host does not allow `RedirectMatch` in `.htaccess`: delete the `.htaccess` in `public/` on the server at once (the `index.html` fallback then works as before) and look for another way. A `301` to `/public/` followed by `200` means the `.htaccess` was not uploaded.
4. Also check one application slug the same way, and the preview in LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/).
5. The bare domain has the same problem: `hallo-wl.de/` is `release/index.html`, a meta refresh and JavaScript forwarder to `/portfolio/`. Fix it with a server-side redirect in the `.htaccess` of the web root, but only after Wolfgang has checked whether one already exists there (the old WordPress site may use it; never overwrite it, add a line). The line: `RedirectMatch 302 ^/$ https://hallo-wl.de/portfolio/`. Keep `release/index.html` as the fallback and give it the same title, description and Open Graph tags as the slug pages (`tools/release-index.html`).

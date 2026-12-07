# Lietuvos Botai

Static marketing site for Lietuvos Botai, a small Lithuanian digital agency. The pages are plain HTML, CSS, and vanilla JavaScript. There is no build step and no backend.

The public site is in Lithuanian. Demo businesses under `demos/` are fictional and labelled **Pavyzdys / demo**.

## Preview locally

From this folder:

```bash
python3 -m http.server 4173
```

Open http://localhost:4173

You can also open `index.html` directly. Directory links are written as `index.html`, so they work without a server.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch `main` (or the branch you publish) and folder **`/ (root)`**.
5. Save.

`index.html` is at the repository root, so leave the build command empty. The file `.nojekyll` tells GitHub Pages not to run Jekyll.

The site will be available at `https://<user>.github.io/<repository>/`.

If the site is served from a project subpath, keep using the relative links already in the pages. After you have a public URL, set absolute `og:image` and `twitter:image` values in `index.html` (they are currently relative: `assets/og.png`).

## Deploy on Netlify

**Git:**

1. Add a new site and import the repository.
2. Build command: leave empty.
3. Publish directory: `.` (the repository root).
4. Deploy.

**Drag and drop:** zip is unnecessary. On [Netlify Drop](https://app.netlify.com/drop), drop this folder. Netlify publishes the root, including `index.html`.

## Contact form

The form does not send mail by itself. Submit opens the visitor’s email app with a prefilled message to `benaslietuvosbotai@gmail.com`. The same address is used by the “Gauti pasiūlymą” links.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Agency site: services, prices, examples, process, FAQ, contact |
| `/demos/kavine-rytas/` | Fictional café in Kaunas |
| `/demos/grozio-studija-lineja/` | Fictional beauty studio in Vilnius |
| `/demos/blizgesys-plovykla/` | Fictional car wash in Klaipėda |

Demo pages send `noindex`. Do not replace the fictional names with a real business without rewriting the copy.

## Fonts

The published site uses system font stacks (Georgia / Times for headings, system-ui / Segoe UI / Arial for body) so it does not depend on self-hosted woff2 files. CSS still lists the original family names (Fraunces, Manrope, Nunito Sans, Cormorant Garamond, Sora) first, in case a visitor already has them installed.

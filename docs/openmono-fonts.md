# OpenMono Guide

How to install and use the **OpenMono** font families on macOS, in the terminal and editor, and on the web
(plain CSS, Vite, Tailwind, Solid, Next.js, Astro), plus how to serve them from your own Cloudflare CDN.

- Website: <https://openmono.com/>
- Source / releases: <https://github.com/anomalyco/openmono>
- License: SIL Open Font License 1.1. Free for personal and commercial use; you may bundle and self-host it.
  The only thing you can't do is sell the fonts on their own. Ship `OFL.txt` alongside the files.

---

## Contents

1. [The three families: which one where](#1-the-three-families-which-one-where)
2. [Install on macOS](#2-install-on-macos)
3. [Terminal and editor](#3-terminal-and-editor)
4. [Web basics](#4-web-basics)
5. [Using OpenMono and OpenMono Kinky together](#5-using-openmono-and-openmono-kinky-together)
6. [Framework recipes](#6-framework-recipes)
   - [Plain CSS / Vite (Solid, React, Vue…)](#61-plain-css--vite-solid-react-vue)
   - [Tailwind CSS v4](#62-tailwind-css-v4)
   - [Next.js](#63-nextjs)
   - [Astro](#64-astro)
7. [Optional extras: widths, ligatures, alternates](#7-optional-extras-widths-ligatures-alternates)
8. [Serve the fonts from your own Cloudflare CDN](#8-serve-the-fonts-from-your-own-cloudflare-cdn)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. The three families: which one where

All three share the same design. They differ in letter shapes and in how wide each character is.

| Family             | What it is                                                                                                                                                                                                                           | Use it for                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| **OpenMono**       | The standard family: 90 styles (9 weights × 5 widths × upright/italic) and 55 code ligatures. Some arrows and symbols take up two character cells.                                                                                   | **Editor and web apps.** The default choice.                                             |
| **OpenMono Kinky** | OpenMono with 11 letters swapped for curvier alternates: single-storey `a`, tailed `f`, double-storey `g`, cursive `k`, slashed zero, curly-tailed `Q`, serifed `i` and `l`, and a few others. Same widths, ligatures and 90 styles. | **Personality.** Headings, a branded "code look", or your editor if you like the curves. |
| **OpenMono Nerd**  | Every character is exactly one cell wide, plus 10,876 Nerd Font icons. Only 4 styles: Regular, Bold, Italic, Bold Italic.                                                                                                            | **Terminals only.** Prompts and status bars need its one-cell grid and icons.            |

The project's own advice is "OpenMono in your editor and OpenMono Nerd in your terminal".

**On the web**, use **OpenMono**, plus **Kinky** for character. Leave **Nerd** off the web unless you're building a
terminal in the browser (for example with xterm.js), because each Nerd `.woff2` is about 1.2 MB of mostly icons.

**Family names** (exactly as you type them in settings and CSS):

- `OpenMono`
- `OpenMono Kinky`
- `OpenMono Nerd`

Width variants get their own names in desktop apps: `OpenMono Condensed`, `OpenMono Kinky SemiCondensed`, and so on.
On the web you use `font-stretch` instead (see [section 7](#7-optional-extras-widths-ligatures-alternates)).

---

## 2. Install on macOS

The download (`OpenMonoAll.zip`) holds a folder per family, each with a `ttf/` and a `woff2/` subfolder.

- **`ttf/`**: install these on your computer.
- **`woff2/`**: use these on the web. Don't install them.

On macOS, installing a font just means copying it into `~/Library/Fonts`:

```bash
cp ~/Downloads/OpenMonoAll/*/ttf/*.ttf ~/Library/Fonts/
```

Or select the `.ttf` files in Finder, double-click them, and click **Install** in Font Book.

Check that macOS can see them:

```bash
fc-list : family | grep -i openmono | sort -u
```

Apps that were already open need a restart before they show the new fonts.

**Uninstall:** `rm ~/Library/Fonts/OpenMono*.ttf`

**Other systems:**

- Linux: copy the files to `~/.local/share/fonts/OpenMono/`, then run `fc-cache -f`.
- Windows: select the `.ttf` files, right-click, and choose **Install**.

---

## 3. Terminal and editor

### Terminal: use `OpenMono Nerd`

| Terminal         | Setting                                             |
| ---------------- | --------------------------------------------------- |
| Rex              | Settings (⌘,) → terminal font → **OpenMono Nerd**   |
| Ghostty          | `font-family = OpenMono Nerd`                       |
| kitty            | `font_family OpenMono Nerd`                         |
| WezTerm          | `config.font = wezterm.font("OpenMono Nerd")`       |
| Alacritty        | `[font.normal] family = "OpenMono Nerd"`            |
| iTerm2           | Settings → Profiles → Text → Font → OpenMono Nerd   |
| VS Code terminal | `"terminal.integrated.fontFamily": "OpenMono Nerd"` |

### Editor: use `OpenMono` (or `OpenMono Kinky`)

**Zed** (`~/.config/zed/settings.json`):

```jsonc
{
  "buffer_font_family": "OpenMono", // or "OpenMono Kinky"
  "ui_font_family": "OpenMono",
  "buffer_font_features": {
    "calt": false, // OpenMono's ligatures live in "calt": false = off, true = on
    // "cv01": true,                        // slashed zero
    // "cv04": true                         // double-storey g
  },
  "terminal": { "font_family": "OpenMono Nerd" },
}
```

**VS Code** (`settings.json`):

```jsonc
{
  "editor.fontFamily": "OpenMono",
  "editor.fontLigatures": true, // VS Code turns ligatures off by default
  // "editor.fontLigatures": "'calt', 'cv01', 'cv04'",
  "terminal.integrated.fontFamily": "OpenMono Nerd",
}
```

---

## 4. Web basics

There's **no CDN and no npm package**. You serve the `.woff2` files yourself, either from your app
(`public/fonts/`) or from your own CDN ([section 8](#8-serve-the-fonts-from-your-own-cloudflare-cdn)).

### 4.1 Copy only the styles you use

Each `.woff2` is about 210 KB, and all 90 styles add up to 19 MB. **There's no variable font**: each style is its
own file. Most apps need three or four:

```
public/fonts/
  OpenMono-Regular.woff2
  OpenMono-Italic.woff2
  OpenMono-Bold.woff2
  OpenMono-BoldItalic.woff2     (optional)
  OFL.txt                       (the license)
```

Weights: `Thin 100`, `ExtraLight 200`, `Light 300`, `Regular 400`, `Medium 500`, `SemiBold 600`, `Bold 700`,
`ExtraBold 800`, `Black 900`.
File names follow `OpenMono-[Width][Weight][Italic].woff2`, for example `OpenMono-CondensedSemiBoldItalic.woff2`.

### 4.2 Declare each file with `@font-face`

Every style shares one `font-family` name. The browser picks the right file from `font-weight`, `font-style`
and `font-stretch`.

```css
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-stretch: 100%;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-stretch: 100%;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-stretch: 100%;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-BoldItalic.woff2") format("woff2");
  font-weight: 700;
  font-style: italic;
  font-stretch: 100%;
  font-display: swap;
}
```

### 4.3 Use it

```css
code,
pre,
kbd {
  font-family: "OpenMono", ui-monospace, monospace;
}

/* or the whole UI */
body {
  font-family: "OpenMono", ui-monospace, monospace;
}
```

### 4.4 Preload the most important file (optional)

This removes the flash of fallback text on first load. Preload only one or two files, the ones visible above the
fold. **`crossorigin` is required for font preloads, even on the same origin**, or the browser downloads the file twice.

```html
<link rel="preload" href="/fonts/OpenMono-Regular.woff2" as="font" type="font/woff2" crossorigin />
```

---

## 5. Using OpenMono and OpenMono Kinky together

**Yes, this works.** They have **different family names**, so they never clash. Declare both, then choose a family
per element.

```css
/* ── OpenMono: body, UI, code ── */
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

/* ── OpenMono Kinky: headings ── */
@font-face {
  font-family: "OpenMono Kinky";
  src: url("/fonts/OpenMonoKinky-Medium.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono Kinky";
  src: url("/fonts/OpenMonoKinky-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-body: "OpenMono", ui-monospace, monospace;
  --font-heading: "OpenMono Kinky", "OpenMono", ui-monospace, monospace;
}
body {
  font-family: var(--font-body);
}
h1,
h2,
h3,
h4 {
  font-family: var(--font-heading);
}
```

Tips:

- **Only load the Kinky weights your headings use.** If headings are `font-weight: 700`, `OpenMonoKinky-Bold.woff2`
  is enough. Ask for a weight you didn't declare and the browser substitutes the nearest one, or fakes bold.
- Putting `"OpenMono"` second in the heading stack means headings still look right if the Kinky file fails to load.
- Alternatively, get _some_ of the Kinky shapes inside regular OpenMono with alternates such as
  `font-feature-settings: "cv02" 1` for a single-storey a (see [section 7](#7-optional-extras-widths-ligatures-alternates)).

---

## 6. Framework recipes

### 6.1 Plain CSS / Vite (Solid, React, Vue…)

_Example project: `nother-solid` (Vite+, Solid 2, plain CSS)._

1. Put the files in **`public/fonts/`**. Vite serves `public/` at the site root and copies it as-is into `dist/`.
2. Create **`src/fonts.css`** with the `@font-face` rules from [section 5](#5-using-openmono-and-openmono-kinky-together).
3. Import it **at the top** of your main stylesheet. `@import` must come before any other rule:

   ```css
   /* src/index.css */
   @import "./fonts.css";

   :root {
     --sans: "OpenMono", ui-monospace, monospace;
     --heading: "OpenMono Kinky", "OpenMono", ui-monospace, monospace;
     --mono: "OpenMono", ui-monospace, monospace;
   }
   ```

4. Preload in **`index.html`**:

   ```html
   <link
     rel="preload"
     href="/fonts/OpenMono-Regular.woff2"
     as="font"
     type="font/woff2"
     crossorigin
   />
   ```

Vite leaves absolute `/fonts/...` URLs alone, because they point into `public/`. If you'd rather Vite fingerprint the
files, move them to `src/assets/fonts/` and use relative URLs (`url("./assets/fonts/OpenMono-Regular.woff2")`).
You can't preload those from `index.html`, though, because their names get hashed.

### 6.2 Tailwind CSS v4

_Example project: `testing-solid2` (Solid 2 + Tailwind v4 + filesystem routing)._

Tailwind v4 is configured in CSS with `@theme`. Overriding `--font-sans` and `--font-mono` changes `font-sans` and
`font-mono`. Adding `--font-heading` **creates** a new `font-heading` utility.

```css
/* src/App.css */
@import "tailwindcss";
@import "./fonts.css"; /* the @font-face rules */

@theme {
  --font-sans: "OpenMono", ui-monospace, monospace;
  --font-mono: "OpenMono", ui-monospace, monospace;
  --font-heading: "OpenMono Kinky", "OpenMono", ui-monospace, monospace;
}

/* Make every heading Kinky by default */
@layer base {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--font-heading);
  }
}
```

Usage:

```html
<h1 class="text-4xl font-bold">Kinky heading (automatic)</h1>
<p class="font-heading">Kinky on any element</p>
<h2 class="font-sans">Plain OpenMono heading</h2>
```

In Solid Start, or any setup without an `index.html` such as `src/Document.tsx`, put the preload in the document `<head>`:

```tsx
<link
  rel="preload"
  href="/fonts/OpenMono-Regular.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
/>
```

**Tailwind v3** (older projects), in `tailwind.config.js`:

```js
theme: { extend: { fontFamily: {
  sans:    ['OpenMono', 'ui-monospace', 'monospace'],
  mono:    ['OpenMono', 'ui-monospace', 'monospace'],
  heading: ['"OpenMono Kinky"', 'OpenMono', 'ui-monospace', 'monospace'],
} } }
```

### 6.3 Next.js

Use `next/font/local`. It self-hosts the files, preloads them, and generates fallback metrics to avoid layout shift.

```ts
// app/fonts.ts
import localFont from "next/font/local";

export const openMono = localFont({
  src: [
    { path: "./fonts/OpenMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/OpenMono-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/OpenMono-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const openMonoKinky = localFont({
  src: [{ path: "./fonts/OpenMonoKinky-Bold.woff2", weight: "700", style: "normal" }],
  variable: "--font-heading",
  display: "swap",
});
```

```tsx
// app/layout.tsx
import { openMono, openMonoKinky } from "./fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openMono.variable} ${openMonoKinky.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

With Tailwind v4, map the variables: `@theme inline { --font-mono: var(--font-mono); --font-heading: var(--font-heading); }`.

### 6.4 Astro

_Example project: `effective-blog` (Astro 6, AstroPaper theme, Tailwind v4)._

There are two good ways. **Option A** matches how that blog loads its fonts today. **Option B** uses Astro's built-in
Fonts API.

#### Option A: plain `@font-face` (what effective-blog already does)

The blog already declares IBM Plex and iA Writer Quattro in `src/styles/fonts.css`, with the files in `public/`, and maps
them in `src/styles/theme.css`. Adding OpenMono follows the same pattern:

1. Copy the files into `public/OpenMono/`, for example `OpenMono-Regular.woff2`, `-Italic`, `-Bold`, `-BoldItalic`
   and `OpenMonoKinky-Bold.woff2`, plus `OFL.txt`.

2. Append `@font-face` rules to **`src/styles/fonts.css`**:

   ```css
   /* OpenMono — OFL (public/OpenMono/OFL.txt) */
   @font-face {
     font-family: "OpenMono";
     src: url("/OpenMono/OpenMono-Regular.woff2") format("woff2");
     font-weight: 400;
     font-style: normal;
     font-display: swap;
   }
   @font-face {
     font-family: "OpenMono";
     src: url("/OpenMono/OpenMono-Italic.woff2") format("woff2");
     font-weight: 400;
     font-style: italic;
     font-display: swap;
   }
   @font-face {
     font-family: "OpenMono";
     src: url("/OpenMono/OpenMono-Bold.woff2") format("woff2");
     font-weight: 700;
     font-style: normal;
     font-display: swap;
   }
   @font-face {
     font-family: "OpenMono";
     src: url("/OpenMono/OpenMono-BoldItalic.woff2") format("woff2");
     font-weight: 700;
     font-style: italic;
     font-display: swap;
   }
   @font-face {
     font-family: "OpenMono Kinky";
     src: url("/OpenMono/OpenMonoKinky-Bold.woff2") format("woff2");
     font-weight: 700;
     font-style: normal;
     font-display: swap;
   }
   ```

3. Point the theme tokens at it in **`src/styles/theme.css`**:

   ```css
   --font-mono: "OpenMono", "IBM Plex Mono", monospace; /* code blocks */
   --font-heading: "OpenMono Kinky", "OpenMono", monospace; /* new: font-heading utility */
   ```

   Then use `font-heading` on heading elements, or add a base rule:
   `@layer base { h1, h2, h3 { font-family: var(--font-heading); } }`.

   For the blog, a nice split is to keep iA Writer Quattro for long-form body text (easier to read than a mono font),
   use OpenMono for code, and Kinky for headings.

4. **`src/layouts/Layout.astro`** already has a `<link rel="preload" … as="font">`. Point it at the font that's
   visible first, for example `/OpenMono/OpenMonoKinky-Bold.woff2` if the title uses it.

#### Option B: Astro Fonts API (built in since Astro 6)

Astro generates the `@font-face` rules, optimised fallbacks and preload tags for you. Keep the files **outside**
`public/`, for example in `src/assets/fonts/`, or they get copied twice.

```ts
// astro.config.ts
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: "OpenMono",
      cssVariable: "--font-openmono",
      fallbacks: ["ui-monospace", "monospace"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/OpenMono-Regular.woff2"], weight: 400, style: "normal" },
          { src: ["./src/assets/fonts/OpenMono-Italic.woff2"], weight: 400, style: "italic" },
          { src: ["./src/assets/fonts/OpenMono-Bold.woff2"], weight: 700, style: "normal" },
          { src: ["./src/assets/fonts/OpenMono-BoldItalic.woff2"], weight: 700, style: "italic" },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "OpenMono Kinky",
      cssVariable: "--font-openmono-kinky",
      fallbacks: ["monospace"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/OpenMonoKinky-Bold.woff2"], weight: 700, style: "normal" },
        ],
      },
    },
  ],
});
```

```astro
---
// src/layouts/Layout.astro
import { Font } from "astro:assets";
---
<head>
  <Font cssVariable="--font-openmono" preload />
  <Font cssVariable="--font-openmono-kinky" preload />
</head>
```

```css
/* src/styles/theme.css (Tailwind v4) */
@theme inline {
  --font-mono: var(--font-openmono);
  --font-heading: var(--font-openmono-kinky);
}
```

**Option A or B?** Option A is the smallest change for effective-blog and keeps all its fonts in one place.
Option B is nicer for new Astro projects, mainly for the automatic fallback metrics, which reduce layout shift.

---

## 7. Optional extras: widths, ligatures, alternates

### Widths (`font-stretch`)

Each width is its own file. Declare it under the **same family name** with a different `font-stretch`:

| Width          | `font-stretch` | File prefix                |
| -------------- | -------------- | -------------------------- |
| Normal         | `100%`         | `OpenMono-Regular…`        |
| SemiCondensed  | `87.5%`        | `OpenMono-SemiCondensed…`  |
| Condensed      | `75%`          | `OpenMono-Condensed…`      |
| ExtraCondensed | `62.5%`        | `OpenMono-ExtraCondensed…` |
| UltraCondensed | `50%`          | `OpenMono-UltraCondensed…` |

```css
@font-face {
  font-family: "OpenMono";
  src: url("/fonts/OpenMono-Condensed.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-stretch: 75%;
  font-display: swap;
}
.data-table {
  font-stretch: 75%;
} /* or Tailwind: font-stretch-condensed */
```

Narrow widths are handy for dense tables, dashboards and sidebars.

### Ligatures

The 55 code ligatures live in the `calt` feature and are **on by default**:

```css
code {
  font-feature-settings: "calt" 0;
} /* turn off */
/* or */
code {
  font-variant-ligatures: none;
}
```

### Stylistic alternates (OpenMono and Nerd only; Kinky has these built in)

| Feature | Changes                |
| ------- | ---------------------- |
| `cv01`  | zero with a tall slash |
| `cv02`  | single-storey `a`      |
| `cv03`  | tailed `f`             |
| `cv04`  | double-storey `g`      |

```css
code {
  font-feature-settings:
    "calt" 1,
    "cv01" 1,
    "cv04" 1;
}
```

> `font-feature-settings` replaces the whole list every time it's set. Put all the features you want in one declaration.

---

## 8. Serve the fonts from your own Cloudflare CDN

**Why bother?** You copy the files once, every app you host (on the VPS, Cloudflare, anywhere) uses the same URLs,
and visitors' browsers cache them once for all your sites on that domain. It's also a good small project for
learning Cloudflare.

The end result looks like this:

```
https://fonts.yourdomain.com/openmono/1.001/OpenMono-Regular.woff2
https://fonts.yourdomain.com/openmono/1.001/openmono.css      ← one stylesheet your apps link to
```

**Prerequisite:** your domain uses Cloudflare as its DNS (nameservers pointed at Cloudflare). This is likely already
true if your VPS apps sit behind Cloudflare.

### The two things everyone gets wrong

1. **CORS.** Browsers only load fonts from another origin if the response includes `Access-Control-Allow-Origin`.
   Without it, the font silently fails and you see the fallback. This applies even across subdomains
   (`fonts.example.com` → `blog.example.com`).
2. **Caching.** Font files never change, so serve them with
   `Cache-Control: public, max-age=31536000, immutable` and put the **version in the path** (`/openmono/1.001/`).
   When a new release comes out, upload it to `/openmono/1.002/` instead of overwriting the old files.

### Option A (recommended): Cloudflare R2 bucket + custom domain

R2 is Cloudflare's object storage, similar to S3, with **no bandwidth (egress) fees**. The free tier covers 10 GB of
storage and millions of reads a month, which is far more than a font CDN needs. Files served through a custom
domain are cached by Cloudflare's CDN automatically.

#### Step 1: Create the bucket

Dashboard: **R2 Object Storage → Create bucket** → name it `fonts`. Or use the CLI:

```bash
npm i -g wrangler          # or use: npx wrangler …
wrangler login
wrangler r2 bucket create fonts
```

#### Step 2: Write the shared stylesheet

Make an upload folder somewhere outside your projects, for example `~/cdn/fonts/openmono/1.001/`, and put the
`.woff2` files you want to serve in it, along with `OFL.txt`. Then add `openmono.css`. **Relative URLs in a CSS file
resolve against the CSS file's own URL**, so this file works from any domain:

```css
/* openmono.css */
@font-face {
  font-family: "OpenMono";
  src: url("OpenMono-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("OpenMono-Italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("OpenMono-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono";
  src: url("OpenMono-BoldItalic.woff2") format("woff2");
  font-weight: 700;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono Kinky";
  src: url("OpenMonoKinky-Medium.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "OpenMono Kinky";
  src: url("OpenMonoKinky-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

You _can_ upload all 90 styles. Browsers only download the files a page actually uses, and storage is tiny.

#### Step 3: Upload with the right headers

The dashboard upload (**bucket → Upload**) works, but it doesn't let you set `Cache-Control` per file. The CLI does:

```bash
cd ~/cdn/fonts
for f in openmono/1.001/*.woff2; do
  wrangler r2 object put "fonts/$f" --file "$f" --remote \
    --content-type "font/woff2" \
    --cache-control "public, max-age=31536000, immutable"
done

wrangler r2 object put "fonts/openmono/1.001/openmono.css" --file openmono/1.001/openmono.css --remote \
  --content-type "text/css; charset=utf-8" \
  --cache-control "public, max-age=31536000, immutable"

wrangler r2 object put "fonts/openmono/1.001/OFL.txt" --file openmono/1.001/OFL.txt --remote \
  --content-type "text/plain; charset=utf-8"
```

`--remote` matters. Without it, recent wrangler versions write to a _local_ simulated bucket.
Run `wrangler r2 object put --help` to confirm the flags on your version.

For bulk uploads or syncing, `rclone` also works with R2 through its S3-compatible API. Create an R2 API token under
**R2 → Manage API tokens**.

#### Step 4: Connect a custom domain

Dashboard: **bucket → Settings → Custom Domains → Connect Domain** → `fonts.yourdomain.com`.
Cloudflare creates the DNS record and TLS certificate for you. Or use the CLI:

```bash
wrangler r2 bucket domain add fonts --domain fonts.yourdomain.com --zone-id <your-zone-id>
```

(The zone ID is on your domain's **Overview** page in the dashboard.)

> Don't use the `*.r2.dev` public URL in production. It's rate-limited and doesn't go through the CDN cache. It's only
> for testing.

#### Step 5: Add a CORS policy

Dashboard: **bucket → Settings → CORS Policy → Add CORS policy**:

```json
[
  {
    "AllowedOrigins": [
      "https://yourdomain.com",
      "https://blog.yourdomain.com",
      "https://app.yourdomain.com",
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:4321"
    ],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 86400
  }
]
```

Fonts are public anyway, so `"AllowedOrigins": ["*"]` is fine if you don't want to keep the list up to date. Listing
origins stops other sites from hotlinking your bandwidth, though with R2 that bandwidth is free anyway.

There's also a CLI route: `wrangler r2 bucket cors set fonts --file cors.json`. It expects a slightly different JSON
shape, so check `wrangler r2 bucket cors set --help`.

#### Step 6: Check it

```bash
curl -sI https://fonts.yourdomain.com/openmono/1.001/OpenMono-Regular.woff2 \
  -H "Origin: https://blog.yourdomain.com" | grep -iE "http/|content-type|cache-control|access-control|cf-cache-status"
```

You want to see:

- `HTTP/2 200`
- `content-type: font/woff2`
- `cache-control: public, max-age=31536000, immutable`
- `access-control-allow-origin: …`
- `cf-cache-status: HIT` (run the command twice: the first request is a `MISS`)

#### Step 7: Use it in any app

```html
<link rel="preconnect" href="https://fonts.yourdomain.com" crossorigin />
<link
  rel="preload"
  href="https://fonts.yourdomain.com/openmono/1.001/OpenMono-Regular.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
<link rel="stylesheet" href="https://fonts.yourdomain.com/openmono/1.001/openmono.css" />
```

```css
body {
  font-family: "OpenMono", ui-monospace, monospace;
}
h1,
h2,
h3 {
  font-family: "OpenMono Kinky", "OpenMono", ui-monospace, monospace;
}
```

In a Vite or Tailwind project, add the `<link>` tags to `index.html` or your Document component and delete the local
`public/fonts/` and `fonts.css`. In Astro (Option A), the `<link>` goes in `Layout.astro`.

#### Optional: make sure Cloudflare caches the CSS

Cloudflare caches `.woff2` by default, but the default caching rules don't always cover `.css` on custom R2 domains.
To make it explicit: **your domain → Caching → Cache Rules → Create rule**:

- When: _Hostname equals_ `fonts.yourdomain.com`
- Then: _Eligible for cache_; Edge TTL: _Use cache-control header if present_

### Option B: Serve from your VPS behind Cloudflare's proxy

This works if you'd rather keep everything on the VPS. Point `fonts.yourdomain.com` at the VPS with the
**orange-cloud (proxied)** DNS record. Cloudflare then caches the files at the edge, so the VPS rarely gets hit.

nginx:

```nginx
server {
    listen 443 ssl;
    server_name fonts.yourdomain.com;
    # ssl_certificate … (e.g. a Cloudflare Origin Certificate)

    root /var/www/fonts;

    location ~* \.(woff2|css)$ {
        add_header Access-Control-Allow-Origin "*" always;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
        types { font/woff2 woff2; text/css css; }
        try_files $uri =404;
    }
}
```

Caddy:

```caddy
fonts.yourdomain.com {
    root * /var/www/fonts
    header Access-Control-Allow-Origin "*"
    header Cache-Control "public, max-age=31536000, immutable"
    file_server
}
```

Then `rsync -av ~/cdn/fonts/ vps:/var/www/fonts/` to upload. R2 (Option A) is still the better pick: it doesn't depend
on your VPS being up, and there's no server to maintain.

### Option C: Cloudflare Pages / Workers static assets

Put the folder in a tiny repo with a `_headers` file:

```
/openmono/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable
```

and run `wrangler pages deploy ./fonts --project-name fonts`. It's also free and also easy. The catch is that each
update is a redeploy, which is fine for fonts.

---

## 9. Troubleshooting

Open DevTools → **Network**, filter by **Font**, and reload with the cache disabled.

| Symptom                                  | Likely cause                                                                                                                                  |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| No font request at all                   | No element uses the family, or the `font-family` name is misspelled. It must match `@font-face` exactly (`"OpenMono Kinky"`, with the space). |
| Request returns 404                      | Wrong path. Files in `public/fonts/` are served at `/fonts/...`, not `/public/fonts/...`.                                                     |
| Request blocked or shows a CORS error    | The CDN is missing `Access-Control-Allow-Origin` ([section 8](#8-serve-the-fonts-from-your-own-cloudflare-cdn)).                              |
| File downloads twice                     | The preload is missing `crossorigin`.                                                                                                         |
| Bold looks smeared or fake               | That weight isn't declared, so the browser is faking it. Add the matching `@font-face`, or set `font-synthesis: none` to spot it.             |
| Console warning "preloaded but not used" | You preloaded a file the page doesn't render in the first few seconds. Preload less.                                                          |
| Icons show as boxes                      | You need **OpenMono Nerd** for Nerd Font icons. Regular OpenMono doesn't have them.                                                           |

Check which font is actually being used: DevTools → **Elements** → select the text → **Computed** → scroll to
**Rendered Fonts**.

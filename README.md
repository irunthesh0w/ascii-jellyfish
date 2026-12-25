<div align="center">

# ASCII Jellyfish

**A giant jellyfish that swims down your homepage.**<br>
Drawn live in `0`, `1`, `+`, `-` and a few hidden letters.

[![Live site](https://img.shields.io/badge/live-site-1f5aa3)](https://irunthesh0w.github.io/ascii-jellyfish/)
[![Palettes: 9](https://img.shields.io/badge/palettes-9-9a3854)](PALETTES.md)
[![Build step: none](https://img.shields.io/badge/build_step-none-126070)](#quick-start)
[![Licence: CC BY-NC 4.0](https://img.shields.io/badge/licence-CC_BY--NC_4.0-38246e)](LICENSE)

<a href="https://irunthesh0w.github.io/ascii-jellyfish/"><img src="media/nine-colours.webp" width="460" alt="The whole page in a browser window: a jellyfish made of text characters swims down it while the page changes through nine colours"></a>

**[See it live](https://irunthesh0w.github.io/ascii-jellyfish/)** and try every colour with the dots on the right.<br>
Full videos: [light](media/jellyfish-light.mp4) · [dark](media/jellyfish-dark.mp4)

</div>

---

## Contents

- [Features](#features)
- [The page](#the-page)
- [Jellyfish guide](#jellyfish-guide)
- [Quick start](#quick-start)
- [Make it yours](#make-it-yours)
- [Palettes](#palettes)
- [Troubleshooting](#troubleshooting)
- [Privacy](#privacy)
- [Project structure](#project-structure)
- [Licence](#licence)

## Features

- **One long jellyfish.** The bell opens and closes at the top, and its tentacles hang all the way down the page.
- **Light and dark.** One button switches between them, and every character changes over at its own moment.
- **Nine palettes.** Visitors can try them all with the small dots, or you can pick one and hide the dots.
- **Hidden words.** Letters you choose stand in for a `1` or a `0` here and there.
- **One file to edit.** Your words, links and colours are all in [`config.js`](config.js).
- **Plain web page.** No framework, nothing to install, nothing to build.

## The page

Four screens, from top to end: the bell, your name, your projects and your contact details.

<p align="center">
  <img src="media/screens.jpg" width="640" alt="The page's four screens stacked from top to end: light mode on the left, dark mode on the right">
</p>

## Jellyfish guide

Seven real kinds of jellyfish, one page each: what it is, where it lives, how it eats and whether it stings. In English and Chinese.

<p align="center">
  <a href="https://irunthesh0w.github.io/ascii-jellyfish/guide/"><img src="media/guide.webp" width="100%" alt="Seven moving jellyfish made of text characters: moon jelly, spotted jelly and umbrella jelly above; Amakusa jelly, sea nettle, elegant jelly and Atlantic sea nettle below"></a>
</p>

<p align="center"><b><a href="https://irunthesh0w.github.io/ascii-jellyfish/guide/">Open the guide</a></b></p>

- **Each swims in its own way**, always upward, and has three or four colours of its own.
- **The dice** picks a random jellyfish in one of its colours.
- **To leave it out of your copy**, delete the `guide/` folder and the `Jellyfish` line of `menu` in [`config.js`](config.js).

More in the [guide's own README](guide/README.md).

## Quick start

**1. Get the files**

```bash
git clone https://github.com/irunthesh0w/ascii-jellyfish.git
cd ascii-jellyfish
```

**2. Start a local web server.** Python has one built in:

```bash
python3 -m http.server 8000
```

**3. Open <http://localhost:8000>**

> [!NOTE]
> Opening `index.html` directly does not work. The page needs a web server.

**To publish it**, copy the folder to any static host, such as GitHub Pages.

## Make it yours

Open [`config.js`](config.js), change what you like, save it and reload the page.

| To change | Edit |
| --- | --- |
| **Words** | |
| The big name, tagline and browser title | `name`, `tagline`, `title` |
| Menu, projects and contact links | `menu`, `projects`, `contact` |
| The word on the left and the last line | `handle`, `notice` |
| The letters hidden in the jellyfish | `hiddenWords` |
| **Colours** | |
| The mode a first visit shows | `startWith` |
| All the colours at once | `palette` |
| The dots that let visitors try every palette | `paletteDots` |
| Single colours of each mode | `colors.light`, `colors.dark` |

<details>
<summary><b>Change single colours</b></summary>

<br>

With `palette: 'blue'`, the page uses the colours in `config.js`. For example, a red jellyfish in dark mode:

```js
dark: {
  jellyfish: ['#5a1220', '#c02040', '#f06a70', '#ffb8a8', '#fff2ea'],  // faint parts to the brightest
  // ...the rest stays as it is
```

- **`water`** is a list of colours from the top of the page (`0`) to its end (`1`). Let it get steadily darker in light mode and steadily lighter in dark mode: the jellyfish and the text are coloured to stand out against that.
- **`glow`** and **`ring`** are the light in and around the bell. If you change the hue of the jellyfish, change them with it.

</details>

## Palettes

<p align="center">
  <a href="PALETTES.md"><img src="media/six-colours.webp" width="100%" alt="Six moving screens of the page in wine, light blue, deep blue, plum, rose and teal"></a>
</p>

Write a name in `config.js`:

```js
palette: 'wine',
```

| Name | Colours |
| --- | --- |
| `blue` | Night blue to sky blue. The one you see first. |
| `wine` | Near-black to wine red, dusty rose characters |
| `dusk` | Midnight blue through plum to peach |
| `lagoon` | Deep teal, pale sea-green characters |
| `jade` | Like lagoon, but green |
| `iris` | Ink purple to lilac |
| `ember` | Dark brown to burnt orange and apricot |
| `moss` | Forest green, champagne characters |
| `rose` | Pale pink to dark wine, at its best in light mode |

**Light mode**

<a href="PALETTES.md"><img src="media/palettes-light.jpg" width="100%" alt="Nine palettes in light mode, light at the top of the page: blue, wine, dusk, lagoon, jade, iris, ember, moss and rose"></a>

**Dark mode**

<a href="PALETTES.md"><img src="media/palettes-dark.jpg" width="100%" alt="The same nine palettes in dark mode, dark at the top of the page"></a>

<p align="center"><b><a href="PALETTES.md#the-colour-codes">See color details</a></b></p>

- **To share one palette**, add its name to the address: `?palette=wine`. This works while the dots are on.
- **To keep a single palette**, set `paletteDots: false`.

## Troubleshooting

<details>
<summary><b>There is no jellyfish, only the words and the water</b></summary>

<br>

Check that you opened the page through a web server, as in [Quick start](#quick-start). The jellyfish also needs a browser with WebGL 2.

</details>

<details>
<summary><b>The jellyfish does not move</b></summary>

<br>

It stays still when "reduce motion" is switched on in your system settings.

</details>

<details>
<summary><b>I changed <code>startWith</code> and nothing happened</b></summary>

<br>

Once you have clicked the light/dark button, the browser remembers that choice. Open the page in a private window to see what a first visit shows.

</details>

## Privacy

- No analytics, no ads and no cookies.
- The light or dark choice is kept in the visitor's own browser.
- The fonts, Archivo and IBM Plex Mono, are loaded from Google Fonts. Nothing else comes from another site.
- The guide also keeps the chosen language in the browser, and loads one more font from Google Fonts, Noto Sans SC.

## Project structure

```text
ascii-jellyfish/
├── config.js             # Your words and colours
├── palettes.js           # The other eight palettes
├── PALETTES.md           # What they look like, with every colour code
├── index.html            # The page
├── css/style.css         # Its layout
├── js/
│   ├── page.js           # Puts config.js into the page
│   └── jellyfish.min.js  # The engine that draws the jellyfish, minified
├── assets/               # The jellyfish rendered in Blender, and its tentacle paths
├── guide/                # The jellyfish guide, a page of its own
└── media/                # The pictures and videos in this README
```

You can delete `media/` from your own copy; the page does not use it. The source of the engine and the Blender model are not included.

## Licence

[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): free to use and change for non-commercial purposes, with credit to **@irunthesh0w**. See [LICENSE](LICENSE).

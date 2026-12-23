<h1 align="center">ASCII Jellyfish</h1>

<p align="center">A giant jellyfish that swims down your homepage,<br>drawn live in <code>0</code>, <code>1</code>, <code>+</code>, <code>-</code> and a few hidden letters.</p>

<p align="center">
  <a href="https://irunthesh0w.github.io/ascii-jellyfish/"><img src="media/nine-colours.webp" width="460" alt="The whole page in a browser window: a jellyfish made of text characters swims down it while the page changes through nine colours"></a>
</p>

<p align="center"><b><a href="https://irunthesh0w.github.io/ascii-jellyfish/">See it live</a></b>, and try every colour with the dots on the right.<br>Full videos: <a href="media/jellyfish-light.mp4">light</a> · <a href="media/jellyfish-dark.mp4">dark</a></p>

The page is four screens long. The bell opens and closes at the top, turning once every 30 seconds, and its tentacles hang all the way down past your name, your projects and your contact details. A button at the right edge switches between light and dark, and every character changes over at its own moment.

It is a plain web page: no framework, nothing to install, nothing to build.

<p align="center">
  <img src="media/screens.jpg" width="640" alt="The page's four screens stacked from top to end: light mode on the left, dark mode on the right">
</p>

## Run it

The page needs a local web server; opening `index.html` directly does not work. Python has one built in:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. To publish it, copy the folder to any static host.

It needs a browser with WebGL 2. Without it, the words and the water still show. With "reduce motion" switched on, the jellyfish stays still.

## Make it yours

Everything that is easy to change is in [`config.js`](config.js). Save it and reload the page.

| To change | Edit |
| --- | --- |
| The big name, tagline and browser title | `name`, `tagline`, `title` |
| Menu, projects and contact links | `menu`, `projects`, `contact` |
| The word on the left and the last line | `handle`, `notice` |
| The letters hidden in the jellyfish | `hiddenWords` |
| The mode a first visit shows | `startWith` |
| All the colours at once | `palette` |
| Single colours of each mode | `colors.light`, `colors.dark` |

### Choose a palette

<p align="center">
  <a href="PALETTES.md"><img src="media/six-colours.webp" width="100%" alt="Six moving screens of the page in wine, light blue, deep blue, plum, rose and teal"></a>
</p>

Nine palettes are built in: `blue` (the one you see first), `wine`, `dusk`, `lagoon`, `jade`, `iris`, `ember`, `moss` and `rose`. Write a name in `config.js`:

```js
palette: 'wine',
```

In light/dark mode:

<a href="PALETTES.md"><img src="media/palettes-light.jpg" width="100%" alt="Nine palettes in light mode, light at the top of the page: blue, wine, dusk, lagoon, jade, iris, ember, moss and rose"></a>


<a href="PALETTES.md"><img src="media/palettes-dark.jpg" width="100%" alt="The same nine palettes in dark mode, dark at the top of the page"></a>

The colour codes. In each one: the water from dark to light, the light characters, the dark characters.

`blue`

<img src="media/palettes/blue.svg" width="100%" alt="The colour codes of blue">

`wine`

<img src="media/palettes/wine.svg" width="100%" alt="The colour codes of wine">

`dusk`

<img src="media/palettes/dusk.svg" width="100%" alt="The colour codes of dusk">

`lagoon`

<img src="media/palettes/lagoon.svg" width="100%" alt="The colour codes of lagoon">

`jade`

<img src="media/palettes/jade.svg" width="100%" alt="The colour codes of jade">

`iris`

<img src="media/palettes/iris.svg" width="100%" alt="The colour codes of iris">

`ember`

<img src="media/palettes/ember.svg" width="100%" alt="The colour codes of ember">

`moss`

<img src="media/palettes/moss.svg" width="100%" alt="The colour codes of moss">

`rose`

<img src="media/palettes/rose.svg" width="100%" alt="The colour codes of rose">

[The same codes as text, to copy](PALETTES.md).

The small dots under the light/dark button let a visitor try every palette, and `?palette=wine` at the end of the address opens the page in that one. For a page in one palette only, set `paletteDots: false`.

### Change single colours

With `palette: 'blue'`, the page uses the colours in `config.js`. For example, a red jellyfish in dark mode:

```js
dark: {
  jellyfish: ['#5a1220', '#c02040', '#f06a70', '#ffb8a8', '#fff2ea'],  // faint parts to the brightest
  // ...the rest stays as it is
```

`water` is a list of colours from the top of the page (`0`) to its end (`1`). Let it get steadily darker in light mode and steadily lighter in dark mode: the jellyfish and the text are coloured to stand out against that. If you change the hue of the jellyfish, change `glow` and `ring` with it.

Once you have clicked the light/dark button, the browser remembers that choice and `startWith` no longer applies there. A private window shows it again.

## What is in here

| File | What it is |
| --- | --- |
| `config.js` | Words and colours |
| `palettes.js`, `PALETTES.md` | More colours, and what they look like |
| `index.html`, `css/style.css`, `js/page.js` | The page and its layout, readable |
| `js/jellyfish.min.js` | The engine that draws the jellyfish, minified and not meant to be read |
| `assets/` | The jellyfish rendered in Blender (`body.mp4` and two stills), and the paths of its tentacles |
| `media/` | The videos and pictures on this page |

The source of the engine and the Blender model are not included. The fonts, Archivo and IBM Plex Mono, are loaded from Google Fonts.

## Licence

[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): free to use and change for non-commercial purposes, with credit to **@irunthesh0w**. See [LICENSE](LICENSE).

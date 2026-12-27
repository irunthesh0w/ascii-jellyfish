# Jellyfish guide

One page for each kind of jellyfish, drawn live in text characters: what it is, where it lives, how it eats and whether it stings. In English and Chinese.

**[Open the guide](https://irunthesh0w.github.io/ascii-jellyfish/guide/)**

## On the page

- **Jellyfish**, at the top: choose another kind, or open the encyclopedia.
- **EN / CH**: switch the language.
- **Sun or moon**, on the right: light or dark water.
- **The dots**: the colours of this jellyfish. Each kind has three or four of its own.
- **The dice**: a random jellyfish in one of its own colours.

An address keeps the choice, so you can share it: `?jelly=nettle&lang=en&palette=blue&mode=light`.

## Encyclopedia

[Thirty-four more kinds](https://irunthesh0w.github.io/ascii-jellyfish/guide/encyclopedia/), on black water in their natural colours. They are drawn by one shared soft body from published descriptions, not copied from film; every page lists its sources. The exact shades and the speed of the beat are our choice.

## Run it on your computer

It needs a web server and a browser with WebGL 2. In the folder of the repository:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/guide/>. With "reduce motion" switched on in the system settings, the jellyfish stay still.

## Files

```text
guide/
├── index.html
├── js/
│   ├── combinations.js  # Every colour combination
│   ├── species.js       # What each part of a jellyfish's file means
│   ├── species/         # One file for each jellyfish: its words, colours and places on the page
│   └── sea.min.js       # The engine that draws the page, minified
├── encyclopedia/        # Thirty-four more kinds: a page, their facts and words, and the engine
└── assets/              # The jellyfish, rendered in Blender
```

The source of the engine and the Blender models are not included. The guide loads its fonts from Google Fonts. It has no analytics and no cookies; the language you choose is kept in your own browser.

© 2026 @irunthesh0w · [CC BY-NC 4.0](../LICENSE)
